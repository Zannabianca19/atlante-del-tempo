# monta.py            ricompone mantova/mappa.js dai pezzi in pezzi/
# monta.py --dividi   divide mappa.js in pezzi per argomento (serve solo per rifare la divisione)
import glob,os,re,sys,unicodedata,subprocess
Q=os.path.dirname(os.path.abspath(__file__));P=Q+'/pezzi';M=Q+'/../../mantova/mappa.js'
def slug(t):
    t=unicodedata.normalize('NFD',t.lower()).encode('ascii','ignore').decode();t=re.sub(r'[^a-z0-9]+','-',t.split(':')[0].split(',')[0].split('(')[0]).strip('-')
    return '-'.join(t.split('-')[:5]) or 'parte'
if '--dividi' in sys.argv:
    L=open(M).read().split('\n');os.makedirs(P,exist_ok=True)
    for f in glob.glob(P+'/*.js'):os.remove(f)
    B=[];c=[];t='inizio'
    for l in L:
        m=re.match(r'// (?:----|=+) *(.+)',l)
        if m and sum(len(x) for x in c)>26000:B.append((t,c));c=[];t=m[1]
        elif m and not c:t=m[1]
        c.append(l)
    B.append((t,c))
    for i,(t,c) in enumerate(B):open(f'{P}/{(i+1)*10:03d}-{slug(t)}.js','w').write('\n'.join(c)+('\n' if i<len(B)-1 else ''))
    print(len(B),'pezzi')
s=''.join(open(f).read() for f in sorted(glob.glob(P+'/*.js')))
I=re.findall(r"^\['([A-Za-z0-9_]+)','",open(glob.glob(P+'/298-*.js')[0]).read(),re.M);D=sorted({k for k in I if I.count(k)>1})
if D:print('SEGRETI CON LO STESSO NOME:',D);sys.exit(1)
# fonti: dati per i collegamenti sotto i testi e pagina con l'elenco completo
import json,html
J=json.load(open(Q+'/fonti.json'))
for k,v in J['stanze'].items():
    if isinstance(v,str):J['stanze'][k]=J['segreti'].get(v) or J['luoghi'].get(v) or []
for g in J.values():
    for k,v in g.items():
        for n,u in v:
            if not re.match(r'https?://[^\s"<>]+$',u):print('INDIRIZZO SBAGLIATO:',k,u);sys.exit(1)
if '/*FONTI*/null' in s:s=s.replace('/*FONTI*/null',json.dumps(J,ensure_ascii=False,separators=(',',':')))
s=re.sub(r'(?m)^//.*$','',s)# i commenti restano nei pezzi: la pagina li scaricherebbe per niente (le righe restano, per i numeri degli errori)
if '--prova' in sys.argv:print('identico' if s==open(M).read() else 'DIVERSO');sys.exit(s!=open(M).read())
def pagina():
    d=open(Q+'/../../mantova/dati.js').read();N=dict(re.findall(r'^\["([a-zA-Z0-9]+)","([^"]*)"',d,re.M))
    x=open(glob.glob(P+'/298-*.js')[0]).read();T={a:b.replace("\\'","'") for a,b in re.findall(r"^\['([A-Za-z0-9_]+)','((?:[^'\\]|\\.)*)'",x,re.M)}
    e=html.escape;R=lambda t,v:'<li><b>%s</b>%s</li>'%(e(t),'<br>'.join('<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>'%(e(u),e(n)) for n,u in v))
    c=open(Q+'/../../mantova/crediti.html').read();st=c[c.index('<style>'):c.index('</style>')+8]
    L=sorted((N[k],v) for k,v in J['luoghi'].items() if k in N and v);G=[(T[k],v) for k,v in J['segreti'].items() if k in T and v]
    manca=[k for k in list(J['luoghi']) if k not in N]+[k for k in J['segreti'] if k not in T]
    if manca:print('FONTI SENZA TESTO:',manca)
    b=open(glob.glob(P+'/298b-*.js')[0]).read();MC=[(n.replace("\\'","'"),[(q.replace("\\'","'"),u) for q,u in re.findall(r"\['((?:[^'\\]|\\.)*)','(https?://[^']+)'\]",f)]) for n,f in re.findall(r"\{id:'\w+',n:'((?:[^'\\]|\\.)*)'.*?,f:(\[\[.*?\]\])",b,re.S)]
    h='<!DOCTYPE html>\n<html lang="it"><head><meta charset="utf-8">\n<title>Fonti · Mantova in 3D</title>\n<meta name="robots" content="noindex">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'+st+'<style>summary{min-height:44px;display:flex;align-items:center;font-weight:700;cursor:pointer}li a{display:inline-block;padding:6px 0}</style></head><body><main>\n<a class="torna" href="./">Torna alla mappa</a>\n<h1>Da dove vengono le storie</h1>\n<p>Per ogni luogo, qui trovi le pagine da cui abbiamo preso o controllato i fatti. Sono siti di altri: puoi aprirli e leggere di più. Dove una fonte manca ancora, la stiamo cercando.</p>\n<p>Le parti ricostruite o immaginate sono segnalate dentro la mappa.</p>\n<h2>I luoghi (%d su %d)</h2><ul>%s</ul>\n<h2>La Mantova che poteva essere</h2><ul>%s</ul>\n<h2>I segreti (%d su %d)</h2><p>Attenzione: i titoli svelano le storie ancora da trovare.</p><details><summary>Mostra le fonti dei segreti</summary><ul>%s</ul></details>\n<p><a href="crediti.html">Crediti e licenze di dati, foto e immagini</a></p>\n</main></body></html>\n'%(len(L),len(N),''.join(R(*q) for q in L),''.join(R(*q) for q in MC),len(G),len(T),''.join(R(*q) for q in G))
    open(Q+'/../../mantova/fonti.html','w').write(h);print('fonti: luoghi',len(L),'su',len(N),'- segreti',len(G),'su',len(T))
def leggero():
    # edifici-l.json: edifici.json per colonne, coordinate come differenze (un terzo in meno da scaricare); si ricontrolla che torni identico
    D=Q+'/../../mantova/';E=json.load(open(D+'edifici.json'));ks=sorted({k for e in E for k in e}-{'r','s'})
    def dr(r):
        o=[];x=z=0
        for a,b in r:o+=[a-x,b-z];x,z=a,b
        return o
    def ds(e):
        if 's' not in e:return None
        o=[];x,z=e['r'][0][0];t=e['s']
        for i in range(0,len(t),3):o+=[t[i]-x,t[i+1]-z,t[i+2]];x,z=t[i],t[i+1]
        return o
    c={'n':len(E),'k':{k:[e.get(k) for e in E] for k in ks},'r':[[dr(a) for a in e['r']] for e in E],'s':[ds(e) for e in E]};t=json.dumps(c,separators=(',',':'))
    js=s[s.index('const sciogli='):s.index('\nconst leggi=')]
    r=subprocess.run(['node','-e',js+"const fs=require('fs'),o=e=>JSON.stringify(Object.keys(e).sort().map(k=>[k,e[k]])),a=sciogli(JSON.parse(fs.readFileSync(0,'utf8'))),b=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));if(a.length!==b.length||a.some((e,i)=>o(e)!==o(b[i])))process.exit(1)",D+'edifici.json'],input=t,text=True)
    if r.returncode:print('edifici-l.json NON torna uguale a edifici.json');sys.exit(1)
    if not os.path.exists(D+'edifici-l.json') or open(D+'edifici-l.json').read()!=t:open(D+'edifici-l.json','w').write(t)
open(M+'.nuovo','w').write(s)
r=subprocess.run(['node','--check','--input-type=commonjs','-'],input=s,text=True,capture_output=True)
if r.returncode:
    print(r.stderr[:600])
    n=re.search(r':(\d+)\n',r.stderr)
    if n:
        n=int(n[1])
        for f in sorted(glob.glob(P+'/*.js')):
            k=open(f).read().count('\n')
            if n<=k+1:print('->',os.path.basename(f),'riga',n);break
            n-=k
    os.remove(M+'.nuovo');sys.exit(1)
leggero();os.replace(M+'.nuovo',M);pagina();print('mappa.js',len(s)//1024,'kB')
