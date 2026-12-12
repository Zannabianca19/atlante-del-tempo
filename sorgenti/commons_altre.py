# Usato da .github/workflows/immagini.yml con modo "altre".
# Per ogni voce che non ha ancora un'immagine (né in immagini.json né in immagini_commons.json)
# raccoglie fino a 6 immagini candidate dalle pagine di Wikipedia italiana e inglese (righe "W:" di voci/ e voci_en/),
# con autore e licenza, e ne scarica una miniatura. Scrive candidate/altre.json e candidate/altre/<chiave>--N.webp.
import json, time, glob, os, io, re, sys, urllib.parse, urllib.request
from PIL import Image
UA = 'AtlanteDelTempo/1.0 (https://zannabianca19.github.io/atlante-del-tempo/; progetto divulgativo)'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.join(ROOT, 'sorgenti'))
LIBERE = ('cc0', 'cc by', 'cc-by', 'public domain', 'pd', 'pubblico dominio', 'attribution')
SALTA = re.compile(r'(flag|bandiera|logo|icon|icona|commons-|wikisource|wiktionary|disambig|stub|edit-clear|question_book|portal|symbol_|nuvola|crystal_|ambox|padlock|wiki|sound|audio|\.ogg|\.oga|\.webm|\.ogv|\.mid|\.pdf|\.djvu|\.svg)', re.I)

def apri(url, tent=5):
    for t in range(tent):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60).read()
        except Exception as e:
            print('riprovo', url[:90], e, file=sys.stderr); time.sleep(10 * (t + 1))
    return None

def api(lang, params):
    url = f'https://{lang}.wikipedia.org/w/api.php?' + urllib.parse.urlencode(dict(params, format='json', formatversion=2, maxlag=5))
    b = apri(url)
    return json.loads(b) if b else {}

def leggi_w(pat):
    W = {}
    for f in glob.glob(pat):
        k = None
        for line in open(f, encoding='utf-8'):
            if line.startswith('### '): k = line[4:].strip()
            elif line.startswith('W: ') and k: W[k] = line[3:].strip()
    return W
WIT, WEN = leggi_w('voci/*.txt'), leggi_w('voci_en/*.txt')
have = set(json.load(open('immagini.json')))
if os.path.exists('immagini_commons.json'): have |= set(json.load(open('immagini_commons.json')))
todo = sorted(k for k in WIT if k not in have)
print(len(todo), 'voci senza immagine', file=sys.stderr)

def immagini_pagina(lang, title):
    d = api(lang, dict(action='query', prop='images', imlimit=60, redirects=1, titles=title))
    out = []
    for p in d.get('query', {}).get('pages', []):
        for im in p.get('images', []):
            n = im['title'].split(':', 1)[1]
            if not SALTA.search(n): out.append(n)
    return out

cand = {}
for k in todo:
    names = []
    for lang, W in (('it', WIT), ('en', WEN)):
        if k in W:
            for n in immagini_pagina(lang, W[k]):
                if n not in names: names.append(n)
        time.sleep(0.5)
    cand[k] = names[:14]

os.makedirs('../candidate/altre', exist_ok=True)
res = {}
for k, names in cand.items():
    if not names: continue
    d = api('en', dict(action='query', prop='imageinfo', iiprop='url|extmetadata|mime|size', iiurlwidth=800,
                       iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl|ImageDescription',
                       titles='|'.join('File:' + n for n in names)))
    got = []
    for p in d.get('query', {}).get('pages', []):
        ii = (p.get('imageinfo') or [None])[0]
        if not ii or ii.get('mime') not in ('image/jpeg', 'image/png', 'image/tiff', 'image/gif', 'image/webp'): continue
        if (ii.get('width') or 0) < 400: continue
        em = ii.get('extmetadata', {}); v = lambda n: em.get(n, {}).get('value', '')
        if not any(x in v('LicenseShortName').lower() for x in LIBERE): continue
        got.append(dict(file=p['title'][5:], page=ii.get('descriptionurl'), thumb=ii.get('thumburl'), artist=v('Artist'),
                        license=v('LicenseShortName'), licenseurl=v('LicenseUrl'), desc=v('ImageDescription')[:400]))
    got = got[:6]
    for i, g in enumerate(got):
        b = apri(g.pop('thumb'))
        if not b: continue
        try:
            im = Image.open(io.BytesIO(b)); im.load(); im = im.convert('RGB')
            im.save(f'../candidate/altre/{k}--{i}.webp', 'WEBP', quality=78, method=6)
            g['w'], g['h'] = im.size; g['n'] = i
        except Exception as e:
            print('conversione', k, e, file=sys.stderr)
        time.sleep(0.5)
    res[k] = [g for g in got if 'n' in g]
    time.sleep(1)
json.dump(res, open('../candidate/altre.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(sum(len(v) for v in res.values()), 'candidate per', sum(1 for v in res.values() if v), 'voci', file=sys.stderr)
