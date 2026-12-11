import subprocess;subprocess.run(['python3','voci.py'],check=True)
import json,html as H
s=open('site.js').read().replace('<div class="cap acts" style="display:flex;padding:0;border:0">','<div>')
app=open('app.js').read().replace("const LANES=[['S','Storia e potere'],['A','Arte e architettura'],['P','Idee, fedi e parole'],['T','Scienza e tecnica']];","const LANES=[['S','Storia e potere'],['A','Arte e architettura'],['P','Idee, fedi e parole'],['T','Scienza e scoperte'],['Y','Simboli']];").replace('R=narrow?3:4','R=narrow?2:3').replace("else if(/approfond/i.test(s))","else if(m=s.match(/^summa\\s+(.+)/)){for(const r of m[1].split(/[\\s,e]+/)){const n=['I','II','III','IV','V','VI','VII','VIII','IX'].indexOf(r);if(n>=0)out.push([`Summa, volume ${r}`,'','#leggi-summa-'+(n+1)])}}\n else if(/approfond/i.test(s))").replace('window.tlCap=toCap;','window.tlCap=toCap;window.tlPick=i=>pick(i,true);window.tlRange=(a,b)=>{const p=(f(b)-f(a))*.05;go(f(a)-p,f(b)+p)};').replace("out.push([`Capitolo ${n}`,CAP[n-1]?.[2]||'',TAB.r])","out.push([`Capitolo ${n}`,CAP[n-1]?.[2]||'','#leggi-cap-'+n])").replace("out.push([`Percorso ${n}`,PERC[n-1]||'',TAB.r])","out.push([`Percorso ${n}`,PERC[n-1]||'','#leggi-perc-'+n])").replace('<a href="${x[2]}" target="_blank" rel="noopener">${esc(x[0])}${x[1]?\': \'+esc(x[1]):\'\'} ↗</a><small>${x[2]===TAB.a?\'scheda Approfondimenti\':\'scheda Il racconto\'}</small>','<a href="${x[2]}"${x[2].startsWith(\'http\')?\' target="_blank" rel="noopener"\':\'\'}>${esc(x[0])}${x[1]?\': \'+esc(x[1]):\'\'} ${x[2].startsWith(\'http\')?\'↗\':\'→\'}</a><small>${x[2]===TAB.a?\'nel compendio\':\'leggi qui\'}</small>').replace('<h2>','<h3>').replace('</h2>','</h3>').replace("const curCap=","window.tlCap=toCap;window.tlPick=i=>pick(i,true);window.tlRange=(a,b)=>{const p=(f(b)-f(a))*.05;go(f(a)-p,f(b)+p)};\nconst curCap=",1)
D=json.load(open('site.json'))
t=open('site.tpl.html').read()
t=t.replace('{{PRO}}',H.escape(D['pro'][0])).replace('{{HERO}}',open('hero.svg').read()).replace('{{HOURS}}','5')
import json as _j
base=_j.loads(open('data.js').read()[len('const EV='):].rstrip().rstrip(';'))
allev=sorted(base+_j.load(open('extra.json')),key=lambda e:(e[0],e[1]))
t=t.replace('{{EV}}','const EV='+_j.dumps(allev,ensure_ascii=False)+';\nconst EVALL=EV;\n'+open('tappe.js').read()+'\nvar VSL='+open('slugs.json').read()+';').replace('{{SITE}}',json.dumps(D,ensure_ascii=False).replace('</','<\\/')).replace('{{APP}}',app).replace('{{SITEJS}}',s)
app2=app
rd=_j.load(open('read.json'));rd.update(_j.load(open('summa.json')))
t=t.replace('{{VTIME}}',open('vtime.html').read()).replace('{{SUMMASEC}}',open('summasec.html').read()).replace('{{FB}}',open('fb.html').read()).replace('{{VTIMEJS}}',open('vtime.js').read()).replace('{{FBJS}}',open('fb.js').read()).replace('{{CERCA}}',open('cerca.html').read()).replace('{{CERCAJS}}',open('cerca.js').read())
t=t.replace('{{READER}}',open('reader.html').read()).replace('{{READ}}',_j.dumps(rd,ensure_ascii=False).replace('</','<\\/')).replace('{{READERJS}}',open('reader.js').read())
import os
os.makedirs('../sito',exist_ok=True)
open('../sito/index.html','w').write(t)
print('Fatto: sito/index.html aggiornato')
