# Genera una pagina per ogni data della linea del tempo: ../sito/voce/<slug>.html
# Testi in voci/*.txt (blocchi "### chiave", riga "W: titolo Wikipedia", poi paragrafi).
# La chiave è il nono elemento di ogni data in data.js / extra.json: non cambia mai,
# ed è anche l'indirizzo della pagina (sito/voce/<chiave>.html).
import json, re, os, glob, html, math, unicodedata, urllib.parse

H = html.escape
base = json.loads(open('data.js').read()[len('const EV='):].rstrip().rstrip(';'))
EV = sorted(base + json.load(open('extra.json')), key=lambda e: (e[0], e[1]))
LANE = {'S': 'Storia e potere', 'A': 'Arte e architettura', 'P': 'Idee, fedi e parole', 'T': 'Scienza e scoperte', 'Y': 'Simboli'}
CAP = [[-3.3e6, -3500, 'Le origini'], [-3500, -800, 'Le prime civiltà'], [-800, 30, "L'età assiale e il mondo classico"], [30, 1450, 'Il millennio delle fedi'], [1450, 1650, 'Il mondo si allarga'], [1650, 1815, 'La ragione e le rivoluzioni'], [1815, 1914, 'Il secolo delle macchine e delle nazioni'], [1914, 1991, 'Il secolo breve'], [1991, 2026, 'Ciò che siamo oggi']]
PERC = ['Religioni', 'Miti', 'Filosofia', 'Musica', 'Scienza', "Come si guarda un'opera d'arte", 'Letteratura', "L'Italia in breve", 'Geografia', 'Le donne nella storia', 'La vita quotidiana', 'La lingua italiana', 'Architettura e città', 'Fotografia e cinema', "L'arte del mondo", 'Denaro, commercio e crisi', 'La tecnica', 'Le idee politiche', 'La medicina', 'Il mondo islamico e gli Ottomani', 'Il mondo islamico e gli Ottomani']
RN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']
SUMMA = {}
try:
    s = json.load(open('summa.json'))
    for i in range(9):
        SUMMA[i + 1] = s.get('summa-%d' % (i + 1), {}).get('t', '')
except Exception:
    pass
# le pagine inglesi stanno solo sul sito pubblico (l'artifact su Claude ha un limite di 512 file)
ENURL = 'https://zannabianca19.github.io/atlante-del-tempo/sito/en/voce/'
# le immagini di Commons stanno solo sul sito pubblico (la copia su Claude ha un limite di file): indirizzo assoluto
IMGURL = 'https://zannabianca19.github.io/atlante-del-tempo/sito/'
COMP = 'https://claude.ai/artifact/JDcLJRC67oojRRnjmNW1Tu'

def slug(t):
    t = unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode()
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    return t[:70].rstrip('-')

# testi
TX = {}
FONTI = {}
MESI = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre']
def datait(d):
    y, m, g = d.split('-'); return '%d %s %s' % (int(g), MESI[int(m) - 1], y)
# vecchi indirizzi di pagine spostate: vecchio indirizzo -> chiave attuale
ALIAS = {'l-uomo-leone-prima-figura-immaginaria': 'l-uomo-leone-la-piu-antica-scultura-di-un-essere-immaginario'}
for p in sorted(glob.glob('voci/*.txt')):
    for blk in re.split(r'^### ', open(p).read(), flags=re.M)[1:]:
        lines = blk.strip().split('\n')
        n = lines[0].strip(); w = ''
        rest = lines[1:]
        if rest and rest[0].startswith('W: '):
            w = rest[0][3:].strip(); rest = rest[1:]
        fonti = [tuple(x.strip() for x in r[3:].rsplit(' | ', 1)) for r in rest if r.startswith('F: ')]
        ver = ([r[3:].strip() for r in rest if r.startswith('V: ')] or [''])[0]
        rest = [r for r in rest if not r.startswith(('F: ', 'V: '))]
        paras = [x.strip() for x in '\n'.join(rest).split('\n\n') if x.strip()]
        assert n not in TX, 'voce doppia: %s' % n
        TX[n] = (w, paras)
        FONTI[n] = (fonti, ver)

N, K = 2026, 150
f = lambda y: -math.log(N + K - y)
def capof(m):
    for i, c in enumerate(CAP):
        if m < c[1] or i == 8:
            return i
SL = [e[8] for e in EV]
assert all(SL) and len(set(SL)) == len(SL), 'chiavi mancanti o doppie in data.js / extra.json'
assert all(re.fullmatch(r'[a-z0-9-]+', k) for k in SL), 'chiave non valida'
missing = [k for k in SL if k not in TX]
assert not missing, 'mancano testi: %s' % missing
extra_tx = [k for k in TX if k not in SL]
assert not extra_tx, 'testi senza data: %s' % extra_tx
TX = [TX[k] for k in SL]; FONTI = [FONTI[k] for k in SL]

def links(d):
    out = []
    for m in re.findall(r'cap\.\s*(\d)', d):
        n = int(m); out.append(('Capitolo %d' % n, CAP[n - 1][2], '../index.html#leggi-cap-%d' % n))
    m = re.search(r'perc\.?\s*([\d\s,e]+)', d)
    if m:
        for n in re.findall(r'\d+', m.group(1)):
            n = int(n); out.append(('Percorso %d' % n, PERC[n - 1] if n <= len(PERC) else '', '../index.html#leggi-perc-%d' % n))
    m = re.search(r'summa\s+(.+)', d)
    if m:
        for r in re.split(r'[\s,e]+', m.group(1)):
            if r in RN:
                n = RN.index(r) + 1; out.append(('Summa dei simboli, volume %s' % r, SUMMA.get(n, ''), '../index.html#leggi-summa-%d' % n))
    if re.search(r'approfond', d, re.I):
        out.append(('Approfondimenti', 'nel compendio originale', COMP))
    return out

CSS = """:root{color-scheme:dark;--bg:#0a0f24;--ink:#efe8da;--mute:#a9adbf;--rule:#252d52;--band:#111938;--band2:#18214a;--S:#86a0ff;--A:#ff8d70;--P:#f0c25a;--T:#55d6bb;--Y:#c9a4ff;--dawn:#ffc77a}
*{box-sizing:border-box}html,body{margin:0}
body{background:radial-gradient(1200px 500px at 70% -10%,#1a2350 0,transparent 70%),var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;min-height:100vh}
a{color:inherit}
.top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:18px;padding:12px clamp(16px,4vw,40px);background:rgba(10,15,36,.86);backdrop-filter:blur(10px);border-bottom:1px solid var(--rule);font-size:14px}
.top .brand{font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;font-weight:700;text-decoration:none}
.top nav{margin-left:auto;display:flex;gap:16px;flex-wrap:wrap}.top nav a{color:var(--mute);text-decoration:none}.top nav a:hover{color:var(--ink)}
main{max-width:760px;margin:0 auto;padding:clamp(28px,6vw,64px) clamp(18px,4vw,32px) 40px}
.kick{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;font-size:13px;color:var(--mute);margin-bottom:14px}
.lab{color:var(--c);font-weight:600;text-transform:uppercase;letter-spacing:.08em;font-size:12px}
.lab:before{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--c);margin-right:7px;box-shadow:0 0 10px var(--c)}
.when{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(22px,3vw,28px);color:var(--dawn);margin:0 0 4px}
h1{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(36px,6vw,58px);line-height:1.02;letter-spacing:-.01em;margin:0 0 22px}
.fonti ul{margin:0;padding-left:18px;color:var(--mute);font-size:14.5px}.fonti li{margin:6px 0}.fonti a{color:var(--ink);text-decoration-color:var(--rule);text-underline-offset:3px;overflow-wrap:anywhere}.fonti a:hover{text-decoration-color:var(--dawn)}.ver{display:inline-block;margin:0 0 14px;padding:4px 12px;border:1px solid #2f6d5f;border-radius:20px;color:var(--T);font-size:13.5px;background:rgba(85,214,187,.07)}
.bar{height:3px;width:90px;background:var(--c);border-radius:2px;margin:0 0 28px;box-shadow:0 0 18px var(--c)}
.txt{font-family:Spectral,Georgia,serif;font-size:19px;line-height:1.7}
.txt p{margin:0 0 1.1em}.txt p:first-child:first-letter{font-family:"Cormorant Garamond",Georgia,serif;float:left;font-size:3.4em;line-height:.85;padding:.06em .08em 0 0;color:var(--c)}
section{margin-top:44px;padding-top:24px;border-top:1px solid var(--rule)}
h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:26px;margin:0 0 14px}
ul.ln{list-style:none;padding:0;margin:0;display:grid;gap:8px}
ul.ln a{display:flex;gap:12px;align-items:baseline;padding:12px 14px;border:1px solid var(--rule);border-radius:10px;background:var(--band);text-decoration:none;transition:.15s}
ul.ln a:hover{border-color:var(--c,var(--dawn));background:var(--band2)}
ul.ln b{font-weight:600}ul.ln small{color:var(--mute);margin-left:auto;text-align:right;font-size:13px}
ul.same a{--c:var(--x)}ul.same .d{color:var(--dawn);font-family:"Cormorant Garamond",Georgia,serif;font-size:17px;min-width:118px}
ul.same .dot{width:8px;height:8px;border-radius:50%;background:var(--x);flex:none;align-self:center}
.pn{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:44px}
.pn a{padding:14px 16px;border:1px solid var(--rule);border-radius:12px;text-decoration:none;background:var(--band)}.pn a:hover{border-color:var(--dawn)}
.pn small{display:block;color:var(--mute);font-size:12px;text-transform:uppercase;letter-spacing:.08em}.pn .r{text-align:right;grid-column:2}
.foot{margin-top:40px;display:flex;flex-wrap:wrap;gap:12px;font-size:14px;color:var(--mute)}
.vf{margin:0 0 30px}.vf img{display:block;width:100%;height:auto;max-height:70vh;object-fit:contain;background:#05081a;border-radius:6px}.vf figcaption{margin-top:9px;font-size:13px;line-height:1.5;color:var(--mute)}.vf figcaption a{color:inherit}.vf.forte .vfw{position:relative;overflow:hidden;border-radius:6px}.vf.forte img{filter:blur(26px) brightness(.45);transform:scale(1.08)}.vf.forte.on img{filter:none;transform:none}.vf .avv{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px;text-align:center;font-family:Inter,sans-serif;font-size:15px;color:#f3efe6}.vf .avv p{margin:0;max-width:30em}.vf .avv button{font:inherit;font-weight:600;padding:9px 18px;border-radius:999px;border:1px solid #ffc77a;background:rgba(10,15,36,.75);color:#ffc77a;cursor:pointer}.vf.forte.on .avv{display:none}
.lang{margin-left:auto;padding:2px 10px;border:1px solid var(--rule);border-radius:999px;text-decoration:none;font-size:12.5px}.lang:hover{border-color:var(--dawn)}.note{color:var(--mute);font-size:14.5px}
.lic{margin-top:22px;font-size:13px;color:var(--mute)}.lic a{color:inherit}
.btn{display:inline-block;padding:10px 16px;border-radius:999px;border:1px solid var(--rule);text-decoration:none;color:var(--ink);background:var(--band)}
.btn.main{background:var(--dawn);color:#1b1408;border-color:var(--dawn);font-weight:600}
@media(max-width:560px){.top{gap:10px}.top .brand{white-space:nowrap;font-size:19px}.top nav{gap:12px;flex-wrap:nowrap;font-size:13px}.top nav a.hm{display:none}ul.same .d{min-width:86px;font-size:15px}ul.ln a{flex-wrap:wrap}ul.ln small{margin-left:0;text-align:left;width:100%}.pn{grid-template-columns:1fr}.pn .r{grid-column:1}}
"""
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Spectral:ital,wght@0,400;0,500;1,400&family=Inter:wght@400;500;600&display=swap">'

def head(title, desc, url):
    return f'''<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{H(title)}</title><meta name="description" content="{H(desc)}">
<meta property="og:title" content="{H(title)}"><meta property="og:description" content="{H(desc)}"><meta property="og:type" content="article">
{FONTS}<style>{CSS}</style></head><body>
<header class="top"><a class="brand" href="../index.html">Atlante del tempo</a><nav><a href="../index.html#linea">Linea del tempo</a><a class="hm" href="../index.html#viaggio">Viaggio nel tempo</a><a href="index.html">Tutte le voci</a></nav></header>'''

os.makedirs('../sito/voce', exist_ok=True)
def fonti_html(i):
    fonti, ver = FONTI[i]
    if not fonti and not ver:
        return ''
    out = '<section class="fonti"><h2>Fonti</h2>'
    if ver:
        out += '<p class="ver">✓ Voce verificata il %s</p>' % H(datait(ver))
    if fonti:
        out += '<ul>' + ''.join('<li><a href="%s" target="_blank" rel="noopener">%s ↗</a></li>' % (H(u), H(t)) for t, u in fonti) + '</ul>'
    return out + '</section>'

for old in glob.glob('../sito/voce/*.html'):
    os.remove(old)
# immagini del compendio associate alle voci (immagini.json: chiave -> img/NNN.webp)
FIG = {}
for _src in ('read.json', 'summa.json'):
    for _v in json.load(open(_src)).values():
        _h = _v['html'] if isinstance(_v, dict) else str(_v)
        for _m in re.finditer(r'<figure class="ph">(.*?)</figure>', _h, re.S):
            _f = _m.group(1)
            _img = re.search(r'src="(img/\d+\.webp)"', _f).group(1)
            _alt = re.search(r'alt="([^"]*)"', _f).group(1)
            _wh = re.search(r'width="(\d+)" height="(\d+)"', _f)
            _cap = re.search(r'<figcaption>((?:<i>.*?</i>)+)', _f, re.S).group(1)
            FIG[_img] = (_alt, _wh.groups() if _wh else ('', ''), _cap)
IMGS = json.load(open('immagini.json'))
for _k, _v in IMGS.items():
    assert _v in FIG, (_k, _v)
    assert _k in SL, ('immagine per una voce che non esiste', _k)

# immagini prese da Wikimedia Commons (immagini_commons.json: chiave -> img, w, h, alt, artist, license, licenseurl, page),
# scelte a mano tra quelle scaricate dalla procedura .github/workflows/immagini.yml
IMGC = json.load(open('immagini_commons.json')) if os.path.exists('immagini_commons.json') else {}
for _k, _v in IMGC.items():
    assert _k in SL, ('immagine per una voce che non esiste', _k)
    assert _k not in IMGS, ('voce con due immagini', _k)
    assert os.path.exists('../sito/' + _v['img']), ('immagine mancante', _v['img'])
def fig_commons(key, en=False, up='../'):
    c = IMGC[key]
    lic = H(c['license'] if en or c['license'] != 'Public domain' else 'Pubblico dominio')
    if c.get('licenseurl'): lic = f'<a href="{H(c["licenseurl"])}" target="_blank" rel="noopener">{lic}</a>'
    parts = []
    if c.get('artist'): parts.append(('Author: ' if en else 'Autore: ') + H(c['artist']))
    parts.append(lic)
    parts.append(f'<a href="{H(c["page"])}" target="_blank" rel="noopener">Wikimedia Commons</a>')
    alt = '' if en else H(c.get('alt', ''))
    img = f'<img src="{IMGURL}{c["img"]}" alt="{alt}" width="{c["w"]}" height="{c["h"]}" loading="lazy" decoding="async" onerror="this.closest(\'figure\').remove()">'
    if c.get('forte'):
        # immagine forte: resta sfocata finché chi legge non sceglie di vederla
        why = H(c['forte_en'] if en else c['forte'])
        lab = ('Disturbing image' if en else 'Immagine forte') + f': {why}.'
        btn = 'Show image' if en else 'Mostra l\'immagine'
        return (f'<figure class="vf forte"><div class="vfw">{img}<div class="avv"><p>{lab}</p>'
                f'<button type="button" onclick="this.closest(\'figure\').classList.add(\'on\')">{btn}</button></div></div>'
                f'<figcaption>{" · ".join(parts)}</figcaption></figure>')
    return f'<figure class="vf">{img}<figcaption>{" · ".join(parts)}</figcaption></figure>'

def fig_html(key):
    if key in IMGC: return fig_commons(key)
    if key not in IMGS: return ''
    alt, (w, h), cap = FIG[IMGS[key]]
    return f'<figure class="vf"><img src="../{IMGS[key]}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async"><figcaption>{cap}</figcaption></figure>'

# versione inglese (voci_en/*.txt: "### chiave", "T: titolo", "D: data", "W: titolo Wikipedia inglese", poi paragrafi)
EN = {}
for p in sorted(glob.glob('voci_en/*.txt')):
    for blk in re.split(r'^### ', open(p).read(), flags=re.M)[1:]:
        lines = blk.strip().split('\n')
        k = lines[0].strip(); meta = {}
        rest = lines[1:]
        while rest and re.match(r'^[TDW]: ', rest[0]):
            meta[rest[0][0]] = rest[0][3:].strip(); rest = rest[1:]
        assert k in SL, 'voce inglese senza data: %s' % k
        assert k not in EN, 'voce inglese doppia: %s' % k
        assert 'T' in meta and 'D' in meta, 'voce inglese senza T o D: %s' % k
        EN[k] = (meta['T'], meta['D'], meta.get('W', meta['T']), [x.strip() for x in '\n'.join(rest).split('\n\n') if x.strip()])

idx = []
for i, e in enumerate(EV):
    s, en, q, t, l, ar, al, d, _k = e
    w, paras = TX[i]
    m = (s + en) / 2; fu = f(m); ci = capof(m)
    near = sorted([(abs(f((o[0] + o[1]) / 2) - fu), j) for j, o in enumerate(EV) if j != i and o[4] != l])
    near = sorted([j for dd, j in near if dd < 0.09][:7], key=lambda j: EV[j][0])
    lk = links(d)
    lk.append(('Capitolo %d del racconto' % (ci + 1), CAP[ci][2] + ': l\'epoca di questa voce', '../index.html#leggi-cap-%d' % (ci + 1))) if not any(x[2].endswith('cap-%d' % (ci + 1)) for x in lk) else None
    wk = 'https://it.wikipedia.org/w/index.php?search=' + urllib.parse.quote(w or t)
    desc = re.sub(r'\s+', ' ', paras[0])[:155].rsplit(' ', 1)[0] + '…'
    pg = head(f'{t} ({q}) · Atlante del tempo', desc, SL[i])
    if SL[i] in EN:
        pg = pg.replace('</title>', '</title><link rel="alternate" hreflang="en" href="%s%s.html">' % (ENURL, SL[i]), 1)
    pg += f'''<main style="--c:var(--{l})"><div class="kick"><span class="lab">{H(LANE[l])}</span><span>{H(al)}</span><span>Capitolo {ci+1}: {H(CAP[ci][2])}</span>{f'<a class="lang" href="{ENURL}{SL[i]}.html" hreflang="en" lang="en">English</a>' if SL[i] in EN else ''}</div>
<p class="when">{H(q)}</p><h1>{H(t)}</h1><div class="bar"></div>
{fig_html(SL[i])}<div class="txt">{''.join('<p>%s</p>' % H(p) for p in paras)}</div>{fonti_html(i)}
<section><h2>Per saperne di più</h2><ul class="ln">{''.join(f'<li><a href="{H(x[2])}"><b>{H(x[0])}</b><small>{H(x[1])}</small></a></li>' for x in lk)}
<li><a href="{H(wk)}" target="_blank" rel="noopener"><b>Wikipedia ↗</b><small>{H(w or t)}</small></a></li></ul></section>
<section><h2>Nello stesso tempo</h2>{'<ul class="ln same">' + ''.join(f'<li><a href="{SL[j]}.html" style="--x:var(--{EV[j][4]})"><span class="dot"></span><span class="d">{H(EV[j][2])}</span><b>{H(EV[j][3])}</b></a></li>' for j in near) + '</ul>' if near else '<p style="color:var(--mute)">Nella cronologia non ci sono altre date vicine.</p>'}</section>
<nav class="pn">{f'<a href="{SL[i-1]}.html"><small>← Prima</small>{H(EV[i-1][3])}</a>' if i else ''}{f'<a class="r" href="{SL[i+1]}.html"><small>Dopo →</small>{H(EV[i+1][3])}</a>' if i + 1 < len(EV) else ''}</nav>
<div class="foot"><a class="btn main" href="../index.html#voce-{SL[i]}">Vedi sulla linea del tempo</a><a class="btn" href="../index.html#segnala-{SL[i]}">Segnala un errore o una correzione</a></div>
<p class="lic">Testo con licenza <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.it" target="_blank" rel="license noopener">CC BY-SA 4.0</a>: puoi riusarlo citando l'Atlante del tempo e condividendolo con la stessa licenza.</p>
</main></body></html>'''
    open('../sito/voce/%s.html' % SL[i], 'w').write(pg)
    idx.append((i, SL[i]))

# indice di tutte le voci
pg = head('Tutte le voci · Atlante del tempo', 'Tutte le date della linea del tempo, ognuna con la sua spiegazione.', 'index')
pg += '<main style="max-width:900px"><p class="when">%d voci</p><h1>Tutte le voci</h1><div class="bar" style="--c:var(--dawn)"></div>' % len(EV)
pg += '<p class="note">Le voci tradotte sono anche <a href="'+ENURL+'index.html" hreflang="en">in inglese</a> (%d su %d).</p>' % (len(EN), len(EV))
for ci, c in enumerate(CAP):
    items = [i for i in range(len(EV)) if capof((EV[i][0] + EV[i][1]) / 2) == ci]
    if not items: continue
    pg += f'<section><h2>{ci+1}. {H(c[2])}</h2><ul class="ln same">' + ''.join(f'<li><a href="{SL[i]}.html" style="--x:var(--{EV[i][4]})"><span class="dot"></span><span class="d">{H(EV[i][2])}</span><b>{H(EV[i][3])}</b></a></li>' for i in items) + '</ul></section>'
pg += '</main></body></html>'
open('../sito/voce/index.html', 'w').write(pg)
for old, new in ALIAS.items():
    assert new in SL, new
    open('../sito/voce/%s.html' % old, 'w').write('<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=%s.html"><link rel="canonical" href="%s.html"><title>Atlante del tempo</title></head><body><a href="%s.html">Questa voce si è spostata: vai alla nuova pagina</a></body></html>' % (new, new, new))
json.dump(SL, open('slugs.json', 'w'))
# indice per la ricerca globale (letto da cerca.js alla prima apertura)
json.dump([[SL[i], e[3], e[2], e[4], ' '.join(TX[i][1])] for i, e in enumerate(EV)], open('../sito/voce/cerca.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('Voci generate:', len(EV))

# ---------- pagine in inglese: ../sito/en/voce/<chiave>.html ----------
LANE_EN = {'S': 'History and power', 'A': 'Art and architecture', 'P': 'Ideas, faiths and words', 'T': 'Science and discovery', 'Y': 'Symbols'}
CAP_EN = ['Origins', 'The first civilisations', 'The Axial Age and the classical world', 'The millennium of faiths', 'The world grows wider', 'Reason and revolutions', 'The century of machines and nations', 'The short century', 'What we are today']
MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
def dateen(d):
    y, m, g = d.split('-'); return '%d %s %s' % (int(g), MONTHS[int(m) - 1], y)
os.makedirs('../sito/en/voce', exist_ok=True)
for old in glob.glob('../sito/en/voce/*.html'):
    os.remove(old)
def head_en(title, desc, it_href):
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{H(title)}</title><meta name="description" content="{H(desc)}">{f'<link rel="alternate" hreflang="it" href="{it_href}">' if it_href else ''}
<meta property="og:title" content="{H(title)}"><meta property="og:description" content="{H(desc)}"><meta property="og:type" content="article">
{FONTS}<style>{CSS}</style></head><body>
<header class="top"><a class="brand" href="../index.html">Atlante del tempo</a><nav><a href="../index.html#linea">Timeline</a><a href="index.html">All entries</a>{f'<a href="{it_href}" hreflang="it" lang="it">Italiano</a>' if it_href else ''}</nav></header>'''
LIC_EN = {'pubblico dominio': 'public domain'}
def fig_en(key):
    if key in IMGC: return fig_commons(key, en=True, up='../../')
    if key not in IMGS: return ''
    alt, (w, h), cap = FIG[IMGS[key]]
    href = re.search(r'href="(https://commons\.wikimedia\.org/[^"]+)"', cap)
    lic = re.search(r'(CC[ -]BY(?:-SA)?(?: \d+(?:\.\d+)?)?|CC0|pubblico dominio)', cap)
    who = re.search(r'Foto di ([^(<]+?)\s*(?:\(|,|<|$)', cap)
    parts = []
    if who: parts.append('Photo: ' + H(who.group(1).strip().rstrip(',')))
    if href: parts.append(f'<a href="{href.group(1)}" target="_blank" rel="noopener">Wikimedia Commons</a>')
    if lic: parts.append(LIC_EN.get(lic.group(1), lic.group(1)))
    return f'<figure class="vf"><img src="../../{IMGS[key]}" alt="" width="{w}" height="{h}" loading="lazy" decoding="async"><figcaption>{" · ".join(parts)}</figcaption></figure>'
def fonti_en(i):
    fonti, ver = FONTI[i]
    if not fonti and not ver: return ''
    out = '<section class="fonti"><h2>Sources</h2>'
    if ver: out += '<p class="ver">✓ Entry checked on %s</p>' % H(dateen(ver))
    if fonti:
        out += '<ul>' + ''.join('<li><a href="%s" target="_blank" rel="noopener">%s ↗</a> <small class="note">%s</small></li>' % (H(u), H(t.split(':')[0]), H(urllib.parse.urlparse(u).netloc.replace('www.', ''))) for t, u in fonti) + '</ul>'
    return out + '</section>'
ENI = [i for i in range(len(EV)) if SL[i] in EN]
READ_EN = {os.path.basename(p)[:-5] for p in glob.glob('en/pagine/*.html')}
for n, i in enumerate(ENI):
    e = EV[i]; k = SL[i]; s0, en_, q, t, l = e[:5]
    T, D, W, paras = EN[k]
    m = (s0 + en_) / 2; fu = f(m); ci = capof(m)
    near = sorted([(abs(f((EV[j][0] + EV[j][1]) / 2) - fu), j) for j in ENI if j != i and EV[j][4] != l])
    near = sorted([j for dd, j in near if dd < 0.09][:7], key=lambda j: EV[j][0])
    desc = re.sub(r'\s+', ' ', paras[0])[:155].rsplit(' ', 1)[0] + '…'
    pg = head_en(f'{T} ({D}) · Atlante del tempo', desc, f'../../voce/{k}.html')
    wk = 'https://en.wikipedia.org/w/index.php?search=' + urllib.parse.quote(W)
    prv = ENI[n - 1] if n else None; nxt = ENI[n + 1] if n + 1 < len(ENI) else None
    pg += f'''<main style="--c:var(--{l})"><div class="kick"><span class="lab">{H(LANE_EN[l])}</span><span>Chapter {ci+1}: {H(CAP_EN[ci])}</span><a class="lang" href="../../voce/{k}.html" hreflang="it" lang="it">Italiano</a></div>
<p class="when">{H(D)}</p><h1>{H(T)}</h1><div class="bar"></div>
{fig_en(k)}<div class="txt">{''.join('<p>%s</p>' % H(p) for p in paras)}</div>{fonti_en(i)}
<section><h2>Learn more</h2><ul class="ln"><li><a href="{H(wk)}" target="_blank" rel="noopener"><b>Wikipedia ↗</b><small>{H(W)}</small></a></li>
<li><a href="../index.html#leggi-cap-{ci+1}"><b>Chapter {ci+1} of the story</b><small>{H(CAP_EN[ci]) if ('cap-%d' % (ci+1)) in READ_EN else 'in Italian for now'}</small></a></li></ul></section>
<section><h2>At the same time</h2>{'<ul class="ln same">' + ''.join(f'<li><a href="{SL[j]}.html" style="--x:var(--{EV[j][4]})"><span class="dot"></span><span class="d">{H(EN[SL[j]][1])}</span><b>{H(EN[SL[j]][0])}</b></a></li>' for j in near) + '</ul>' if near else '<p class="note">No other translated entries are close in time yet.</p>'}</section>
<nav class="pn">{f'<a href="{SL[prv]}.html"><small>← Earlier</small>{H(EN[SL[prv]][0])}</a>' if prv is not None else ''}{f'<a class="r" href="{SL[nxt]}.html"><small>Later →</small>{H(EN[SL[nxt]][0])}</a>' if nxt is not None else ''}</nav>
<div class="foot"><a class="btn main" href="../index.html#voce-{k}">See it on the timeline</a><a class="btn" href="../index.html#segnala-{k}">Report an error</a></div>
<p class="lic">Text licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="license noopener">CC BY-SA 4.0</a>: you may reuse it if you credit Atlante del tempo and share it under the same licence. Translated from the Italian original.</p>
</main></body></html>'''
    open('../sito/en/voce/%s.html' % k, 'w').write(pg)
pg = head_en('All entries in English · Atlante del tempo', 'Atlante del tempo in English: a timeline of human history, from the origins to today.', '../../voce/index.html')
pg += '<main style="max-width:900px"><p class="when">%d of %d entries</p><h1>Atlante del tempo in English</h1><div class="bar" style="--c:var(--dawn)"></div><p class="note">A timeline of human history, from the first stone tools to today: power, art, ideas, science and symbols. You can also explore every entry on the <a href="../index.html#linea">interactive timeline</a>.</p>' % (len(ENI), len(EV))
for ci, c in enumerate(CAP_EN):
    items = [i for i in ENI if capof((EV[i][0] + EV[i][1]) / 2) == ci]
    if not items: continue
    pg += f'<section><h2>{ci+1}. {H(c)}</h2><ul class="ln same">' + ''.join(f'<li><a href="{SL[i]}.html" style="--x:var(--{EV[i][4]})"><span class="dot"></span><span class="d">{H(EN[SL[i]][1])}</span><b>{H(EN[SL[i]][0])}</b></a></li>' for i in items) + '</ul></section>'
pg += '</main></body></html>'
open('../sito/en/voce/index.html', 'w').write(pg)
json.dump([[SL[i], EN[SL[i]][0], EN[SL[i]][1], EV[i][4], ' '.join(EN[SL[i]][3])] for i in ENI], open('../sito/en/voce/cerca.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('Voci in inglese:', len(ENI))
