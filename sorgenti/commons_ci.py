# Usato da .github/workflows/immagini.yml (gira sui server di GitHub).
# Per ogni voce senza immagine cerca su it.wikipedia l'immagine principale della pagina indicata nella riga "W:",
# ne legge autore e licenza da Commons e scarica una miniatura larga 960 px, convertita in webp.
# Scrive candidate/commons.json e candidate/img/<chiave>.webp. Niente va nel sito senza un controllo a mano.
import json, time, glob, os, io, sys, urllib.parse, urllib.request
from PIL import Image
UA = 'AtlanteDelTempo/1.0 (https://zannabianca19.github.io/atlante-del-tempo/; progetto divulgativo)'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.join(ROOT, 'sorgenti'))
LIBERE = ('cc0', 'cc by', 'cc-by', 'public domain', 'pd', 'pubblico dominio', 'attribution')

def apri(url, tent=6):
    for t in range(tent):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60).read()
        except Exception as e:
            print('riprovo', url[:90], e, file=sys.stderr); time.sleep(15 * (t + 1))
    return None

def api(params):
    url = 'https://it.wikipedia.org/w/api.php?' + urllib.parse.urlencode(dict(params, format='json', formatversion=2, maxlag=5))
    b = apri(url)
    if b is None: raise SystemExit('API non raggiungibile')
    return json.loads(b)

W = {}
for f in glob.glob('voci/*.txt'):
    k = None
    for line in open(f, encoding='utf-8'):
        if line.startswith('### '): k = line[4:].strip()
        elif line.startswith('W: ') and k: W[k] = line[3:].strip()
have = set(json.load(open('immagini.json')))
if os.path.exists('immagini_commons.json'): have |= set(json.load(open('immagini_commons.json')))
todo = sorted(k for k in W if k not in have)
print(len(todo), 'voci senza immagine', file=sys.stderr)

page = {}
for i in range(0, len(todo), 50):
    ks = todo[i:i + 50]
    d = api(dict(action='query', prop='pageimages', piprop='name', redirects=1, titles='|'.join(W[k] for k in ks)))
    q = d['query']
    norm = {n['from']: n['to'] for n in q.get('normalized', [])}
    red = {r['from']: r['to'] for r in q.get('redirects', [])}
    pi = {p['title']: p.get('pageimage') for p in q['pages']}
    for k in ks:
        t = norm.get(W[k], W[k]); t = red.get(t, t)
        if pi.get(t): page[k] = pi[t]
    time.sleep(2)
print(len(page), 'con immagine principale su Wikipedia', file=sys.stderr)

files = sorted(set(page.values())); info = {}
for i in range(0, len(files), 50):
    d = api(dict(action='query', prop='imageinfo', iiprop='url|extmetadata|mime|size', iiurlwidth=960,
                 iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl|ImageDescription|ObjectName|DateTimeOriginal|Credit',
                 titles='|'.join('File:' + f for f in files[i:i + 50])))
    for p in d['query']['pages']:
        if p.get('imageinfo'):
            info[p['title'][5:].replace(' ', '_')] = p['imageinfo'][0]
    time.sleep(2)

os.makedirs('../candidate/img', exist_ok=True)
out = {}
for k in sorted(page):
    ii = info.get(page[k].replace(' ', '_'))
    if not ii: continue
    em = ii.get('extmetadata', {})
    v = lambda n: em.get(n, {}).get('value', '')
    lic = v('LicenseShortName')
    rec = dict(file=page[k], page=ii.get('descriptionurl'), artist=v('Artist'), credit=v('Credit'), license=lic,
               licenseurl=v('LicenseUrl'), desc=v('ImageDescription'), name=v('ObjectName'), date=v('DateTimeOriginal'),
               wtitle=W[k], mime=ii.get('mime'))
    if not any(x in lic.lower() for x in LIBERE):
        rec['scartata'] = 'licenza non libera o sconosciuta'
    elif ii.get('mime') not in ('image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/tiff', 'image/svg+xml'):
        rec['scartata'] = 'formato ' + str(ii.get('mime'))
    else:
        b = apri(ii.get('thumburl'))
        if b is None:
            rec['scartata'] = 'download fallito'
        else:
            try:
                im = Image.open(io.BytesIO(b)); im.load()
                im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
                if im.mode == 'RGBA':
                    bg = Image.new('RGB', im.size, (10, 15, 36)); bg.paste(im, mask=im.split()[3]); im = bg
                im.save('../candidate/img/%s.webp' % k, 'WEBP', quality=78, method=6)
                rec['w'], rec['h'] = im.size
            except Exception as e:
                rec['scartata'] = 'conversione: %s' % e
        time.sleep(1)
    out[k] = rec
json.dump(out, open('../candidate/commons.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(sum(1 for r in out.values() if 'scartata' not in r), 'immagini scaricate su', len(out), file=sys.stderr)
