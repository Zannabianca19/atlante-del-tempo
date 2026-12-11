import subprocess;subprocess.run(['python3','voci.py'],check=True)
import json,html as H,os,re
import json as _j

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
    t=t.replace('{{EV}}','const EV='+_j.dumps(allev,ensure_ascii=False)+';\nconst EVALL=EV;\n'+open('en/tappe.js' if EN else 'tappe.js').read()+'\nvar VSL='+open('slugs.json').read()+';').replace('{{SITE}}',json.dumps(D,ensure_ascii=False).replace('</','<\\/')).replace('{{APP}}',app).replace('{{SITEJS}}',s)
    t=t.replace('{{VTIME}}',rd('vtime.html')).replace('{{SUMMASEC}}',rd('summasec.html')).replace('{{FB}}',rd('fb.html')).replace('{{VTIMEJS}}',rd('vtime.js')).replace('{{FBJS}}',rd('fb.js')).replace('{{CERCA}}',rd('cerca.html')).replace('{{CERCAJS}}',rd('cerca.js'))
    t=t.replace('{{READER}}',rd('reader.html')).replace('{{READ}}',_j.dumps(rdj,ensure_ascii=False).replace('</','<\\/')).replace('{{READERJS}}',rd('reader.js'))
    out='../sito/en/index.html' if EN else '../sito/index.html'
    os.makedirs(os.path.dirname(out),exist_ok=True)
    open(out,'w').write(t)
    print('Fatto:',out[3:],'aggiornato')

make('it')
make('en')
