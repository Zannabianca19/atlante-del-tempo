import subprocess;subprocess.run(['python3','voci.py'],check=True)
import json,html as H,os,re
import json as _j
import miniature;miniature.fai()

PUB='https://zannabianca19.github.io/atlante-del-tempo/sito/'
def testa(EN):
    B='../' if EN else ''
    d='The history of humanity from the origins to today: a world map, an interactive timeline and a story in nine chapters.' if EN else "La storia dell'umanità dalle origini a oggi: una mappa del mondo, una linea del tempo interattiva e un racconto in nove capitoli."
    n='Atlante del tempo · Atlas of Time' if EN else 'Atlante del tempo'
    u=PUB+('en/index.html' if EN else 'index.html')
    ld=json.dumps({'@context':'https://schema.org','@type':'WebSite','name':'Atlante del tempo','alternateName':'Atlas of Time','url':u,'inLanguage':'en' if EN else 'it','description':d,'license':'https://creativecommons.org/licenses/by-sa/4.0/'},ensure_ascii=False)
    return f'''<link rel="icon" href="{B}img/icona.svg" type="image/svg+xml"><meta name="theme-color" content="#0a0f24"><link rel="canonical" href="{u}">
<link rel="alternate" hreflang="it" href="{PUB}index.html"><link rel="alternate" hreflang="en" href="{PUB}en/index.html">
<meta property="og:type" content="website"><meta property="og:site_name" content="Atlante del tempo"><meta property="og:title" content="{n}"><meta property="og:description" content="{d}"><meta property="og:url" content="{u}"><meta property="og:image" content="{PUB}img/og.jpg"><meta name="twitter:card" content="summary_large_image">
{'' if EN else f'<meta name="description" content="{d}">'}<script type="application/ld+json">{ld}</script>
<link rel="stylesheet" href="{B}img/f/f.css">'''

def make(lang):
    EN = lang == 'en'
    UI = {}
    if EN:
        import en_ui
        UI = en_ui.UI
    def tr(name, txt):
        # sostituzioni dell'interfaccia inglese: ogni testo deve comparire almeno una volta
        for a, b in UI.get(name, []):
            if isinstance(a, re.Pattern):
                txt, n = a.subn(lambda m: b, txt, count=1)
                assert n, 'en_ui: espressione non trovata in %s: %r' % (name, a.pattern[:70])
            else:
                assert a in txt, 'en_ui: testo non trovato in %s: %r' % (name, a[:70])
                txt = txt.replace(a, b)
        return txt
    def rd(name):
        return tr(name, open(name).read())
    s=rd('site.js').replace('<div class="cap acts" style="display:flex;padding:0;border:0">','<div>')
    app=open('app.js').read().replace("const LANES=[['S','Storia e potere'],['A','Arte e architettura'],['P','Idee, fedi e parole'],['T','Scienza e tecnica']];","const LANES=[['S','Storia e potere'],['A','Arte e architettura'],['P','Idee, fedi e parole'],['T','Scienza e scoperte'],['Y','Simboli']];").replace('R=narrow?3:4','R=narrow?2:3').replace("else if(/approfond/i.test(s))","else if(m=s.match(/^summa\\s+(.+)/)){for(const r of m[1].split(/[\\s,e]+/)){const n=['I','II','III','IV','V','VI','VII','VIII','IX'].indexOf(r);if(n>=0)out.push([`Summa, volume ${r}`,'','#leggi-summa-'+(n+1)])}}\n else if(/approfond/i.test(s))").replace('window.tlCap=toCap;','window.tlCap=toCap;window.tlPick=i=>pick(i,true);window.tlRange=(a,b)=>{const p=(f(b)-f(a))*.05;go(f(a)-p,f(b)+p)};').replace("out.push([`Capitolo ${n}`,CAP[n-1]?.[2]||'',TAB.r])","out.push([`Capitolo ${n}`,CAP[n-1]?.[2]||'','#leggi-cap-'+n])").replace("out.push([`Percorso ${n}`,PERC[n-1]||'',TAB.r])","out.push([`Percorso ${n}`,PERC[n-1]||'','#leggi-perc-'+n])").replace('<a href="${x[2]}" target="_blank" rel="noopener">${esc(x[0])}${x[1]?\': \'+esc(x[1]):\'\'} ↗</a><small>${x[2]===TAB.a?\'scheda Approfondimenti\':\'scheda Il racconto\'}</small>','<a href="${x[2]}"${x[2].startsWith(\'http\')?\' target="_blank" rel="noopener"\':\'\'}>${esc(x[0])}${x[1]?\': \'+esc(x[1]):\'\'} ${x[2].startsWith(\'http\')?\'↗\':\'→\'}</a><small>${x[2]===TAB.a?\'nel compendio\':\'leggi qui\'}</small>').replace('<h2>','<h3>').replace('</h2>','</h3>').replace("const curCap=","window.tlCap=toCap;window.tlPick=i=>pick(i,true);window.tlRange=(a,b)=>{const p=(f(b)-f(a))*.05;go(f(a)-p,f(b)+p)};\nconst curCap=",1)
    app=tr('app.js',app)
    D=json.load(open('en/site.json' if EN else 'site.json'))
    t=rd('site.tpl.html')
    t=t.replace('{{PRO}}',H.escape(D['pro'][0])).replace('{{HERO}}',tr('hero.svg',open('hero.svg').read())).replace('{{HOURS}}','5')
    base=_j.loads(open('data.js').read()[len('const EV='):].rstrip().rstrip(';'))
    allev=sorted(base+_j.load(open('extra.json')),key=lambda e:(e[0],e[1]))
    rdj=_j.load(open('read.json'));rdj.update(_j.load(open('summa.json')))
    if EN:
        import en_ui
        allev=en_ui.events(allev)
        rdj=en_ui.read(rdj,D)
    import collega
    for _k,_d in rdj.items():
        _d=dict(_d);_d['html'],_=collega.pagina(_d['html'],'en' if EN and not _d.get('it') else 'it',lambda x:'voce/'+x+'.html');rdj[_k]=_d
    import mappa, miniature
    LG=mappa.luoghi()
    keys=[e[8] for e in allev]
    assert not set(LG)-set(keys), 'luoghi senza voce: %s'%(set(LG)-set(keys))
    mini=[int(os.path.exists('../sito/img/t/%s.webp'%k)) for k in keys]
    lg=[[LG[k][2],LG[k][3],LG[k][1 if EN else 0]] if k in LG else 0 for k in keys]
    B='../' if EN else ''
    t=t.replace('{{TESTA}}',testa(EN)).replace('{{B}}',B).replace('{{NLUOGHI}}',str(len(LG))).replace('{{NDATE}}',str(len(allev)))
    t=t.replace('{{MAPPAJS}}',open('mappa.js').read()).replace('{{CASAJS}}',open('casa.js').read())
    t=t.replace('{{EV}}','const EV='+_j.dumps(allev,ensure_ascii=False)+';\nconst EVALL=EV;\n'+open('en/tappe.js' if EN else 'tappe.js').read()+'\nvar VSL='+open('slugs.json').read()+';\nconst LUOGO='+_j.dumps(lg,ensure_ascii=False,separators=(',',':'))+',MINI='+_j.dumps(mini,separators=(',',':'))+',COPERTINE='+_j.dumps(miniature.COPERTINE)+';').replace('{{SITE}}',json.dumps(D,ensure_ascii=False).replace('</','<\\/')).replace('{{APP}}',app).replace('{{SITEJS}}',s)
    t=t.replace('{{VTIME}}',rd('vtime.html')).replace('{{SUMMASEC}}',rd('summasec.html')).replace('{{FB}}',rd('fb.html')).replace('{{VTIMEJS}}',rd('vtime.js')).replace('{{FBJS}}',rd('fb.js')).replace('{{CERCA}}',rd('cerca.html')).replace('{{CERCAJS}}',rd('cerca.js'))
    t=t.replace('{{READER}}',rd('reader.html')).replace('{{READ}}',_j.dumps(rdj,ensure_ascii=False).replace('</','<\\/')).replace('{{READERJS}}',rd('reader.js'))
    out='../sito/en/index.html' if EN else '../sito/index.html'
    os.makedirs(os.path.dirname(out),exist_ok=True)
    open(out,'w').write(t)
    print('Fatto:',out[3:],'aggiornato')

make('it')
make('en')
