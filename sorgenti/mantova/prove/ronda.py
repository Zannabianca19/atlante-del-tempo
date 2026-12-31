# ronda.py out.png epoca seme [n] [fuori]: n viste a caso (9) dalle vie del centro, ad altezza d'uomo, per cercare errori
import sys,json,random,subprocess,os
o,e,s=sys.argv[1:4];n=int(sys.argv[4]) if len(sys.argv)>4 else 9;F='fuori' in sys.argv;random.seed(int(s))
D=os.path.dirname(os.path.abspath(__file__))+'/../../../mantova/'
V=json.load(open(D+'vie.json'));P=[]
for v in V:
    for l in v['l']:
        p=[(l[i]/10,l[i+1]/10) for i in range(0,len(l)-1,2)] if not isinstance(l[0],list) else [(a[0]/10,a[1]/10) for a in l]
        for a,b in zip(p,p[1:]):
            L=((a[0]-b[0])**2+(a[1]-b[1])**2)**.5
            if L>22 and (abs(a[0])<560 and -650<a[1]<620)!=F:P.append((a,b,v['n']))
Q=random.sample(P,n);A=[]
for a,b,m in Q:
    t=.3;x=a[0]+(b[0]-a[0])*t;z=a[1]+(b[1]-a[1])*t;A.append(f'{e}:{x:.0f},{z:.0f},{b[0]:.0f},{b[1]:.0f}');print(m,A[-1])
subprocess.run([sys.executable,os.path.dirname(os.path.abspath(__file__))+'/occhio.py',o]+A)
