# Usato da .github/workflows/immagini.yml con modo "cerca".
# Per ogni voce in cerca_immagini.json (chiave -> ricerche) cerca file su Wikimedia Commons,
# tiene fino a 6 candidate con licenza libera e ne scarica una miniatura: candidate/cerca.json e candidate/cerca/<chiave>--N.webp.
import json, time, os, io, sys, urllib.parse, urllib.request
from PIL import Image
UA = 'AtlanteDelTempo/1.0 (https://zannabianca19.github.io/atlante-del-tempo/; progetto divulgativo)'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.join(ROOT, 'sorgenti'))
LIBERE = ('cc0', 'cc by', 'cc-by', 'public domain', 'pd', 'pubblico dominio', 'attribution')

def apri(url, tent=5):
    for t in range(tent):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60).read()
        except Exception as e:
            print('riprovo', url[:90], e, file=sys.stderr); time.sleep(10 * (t + 1))
    return None

def api(params):
    b = apri('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(dict(params, format='json', formatversion=2, maxlag=5)))
    return json.loads(b) if b else {}

Q = json.load(open('cerca_immagini.json'))
os.makedirs('../candidate/cerca', exist_ok=True)
res = {}
for k, qs in Q.items():
    names = []
    for q in qs:
        d = api(dict(action='query', list='search', srsearch=q + ' filetype:bitmap', srnamespace=6, srlimit=5))
        for s in d.get('query', {}).get('search', []):
            if s['title'] not in names: names.append(s['title'])
        time.sleep(1)
    got = []
    if names:
        d = api(dict(action='query', prop='imageinfo', iiprop='url|extmetadata|mime|size', iiurlwidth=800,
                     iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl|ImageDescription', titles='|'.join(names[:12])))
        for p in d.get('query', {}).get('pages', []):
            ii = (p.get('imageinfo') or [None])[0]
            if not ii or (ii.get('width') or 0) < 400: continue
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
            im.save(f'../candidate/cerca/{k}--{i}.webp', 'WEBP', quality=78, method=6)
            g['w'], g['h'] = im.size; g['n'] = i
        except Exception as e:
            print('conversione', k, e, file=sys.stderr)
        time.sleep(0.5)
    res[k] = [g for g in got if 'n' in g]
json.dump(res, open('../candidate/cerca.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(sum(len(v) for v in res.values()), 'candidate', file=sys.stderr)
