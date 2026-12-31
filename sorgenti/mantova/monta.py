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
if '--prova' in sys.argv:print('identico' if s==open(M).read() else 'DIVERSO');sys.exit(s!=open(M).read())
I=re.findall(r"^\['([A-Za-z0-9_]+)','",open(glob.glob(P+'/298-*.js')[0]).read(),re.M);D=sorted({k for k in I if I.count(k)>1})
if D:print('SEGRETI CON LO STESSO NOME:',D);sys.exit(1)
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
os.replace(M+'.nuovo',M);print('mappa.js',len(s)//1024,'kB')
