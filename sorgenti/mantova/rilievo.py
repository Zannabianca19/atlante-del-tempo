# Rilievo vero del terreno (dopo prepara_dbgt.py e acque_rilievo.py). Legge i punti del ramo dati-mantova-rilievo (cartella passata come argomento)
# e riscrive ril in mantova/base.json: griglia di 40 m (h) + blocchi fitti da 10 m (fk = indice del blocco, fv = 25 altezze ciascuno) dove serve.
# Prima volta: la griglia di 40 m stimata resta in ril.v (serve attorno al Rio e sulle isole del Te, dove i modelli sono tarati su quella)
import json,gzip,sys,numpy as np
from scipy.interpolate import LinearNDInterpolator,NearestNDInterpolator
from scipy.ndimage import median_filter,gaussian_filter
from scipy.spatial import cKDTree
from shapely.geometry import Polygon,Point
from shapely import contains_xy,distance,points
D=sys.argv[1];BF='../../mantova/base.json';B=json.load(open(BF));R=B['ril'];n=R['n'];QS=11.9;R.setdefault('v',R['h'][:])
v=np.array(R['v'],float).reshape(-1,n)/10
def VE(x,z):
    u=np.clip((x-R['x'])/40,0,n-1.001);w=np.clip((z-R['z'])/40,0,v.shape[0]-1.001);j=u.astype(int);i=w.astype(int);a=u-j;b=w-i
    return (v[i,j]*(1-a)+v[i,j+1]*a)*(1-b)+(v[i+1,j]*(1-a)+v[i+1,j+1]*a)*b
q=lambda x,y,z:((x-10.7935)*78500,-(y-45.1565)*111200,z-QS)
P=[];W=[]
for f in json.load(gzip.open(D+'/oro_32.json.gz')):
    s=f['attributes']['PT_QUO_SED'];g=f['geometry']
    if s in('01','0101','0301') and 11<g['z']<34:P.append(q(g['x'],g['y'],g['z']));W.append(s=='0301')   # 01 a terra, 0301 piede degli edifici; il resto sono gronde e altezze
for f in json.load(gzip.open(D+'/oro_33.json.gz')):
    for a in f['geometry']['paths']:
        a=[q(*p) for p in a if len(p)>2]
        for b,c in zip(a,a[1:]+a[-1:]):
            m=max(1,int(np.hypot(c[0]-b[0],c[1]-b[1])//8))
            for k in range(m):
                t=k/m;z=b[2]+(c[2]-b[2])*t
                if -.9<z<22:P.append((b[0]+(c[0]-b[0])*t,b[1]+(c[1]-b[1])*t,z));W.append(False)
P=np.array(P);W=np.array(W);T=cKDTree(P[:,:2]);_,i=T.query(P[:,:2],k=9);P=P[abs(P[:,2]-np.median(P[i,2],1))<np.where(W,1.6,4)]
# piede di ogni casa della mappa, lungo il perimetro: cosi' nessuna casa resta sepolta o sospesa (si scartano le quote troppo diverse da cio' che c'e' attorno)
E=json.load(open('../../mantova/edifici.json'));E=E.get('edifici',E) if isinstance(E,dict) else E;Q=[]
for b in E:
    r=np.array(b['r'][0])/10
    for a,c in zip(r,np.roll(r,-1,0)):
        m=max(1,int(np.hypot(*(c-a))//7))
        for k in range(m):Q.append((*(a+(c-a)*(k+.5)/m),b['b']/10))
Q=np.array(Q);T=cKDTree(P[:,:2]);_,i=T.query(Q[:,:2],k=7);Q=Q[abs(Q[:,2]-np.median(P[i,2],1))<2.6];P=np.vstack([P,Q])
_,u=np.unique(np.round(P[:,:2],1),axis=0,return_index=True);P=P[u]
nx=(n-1)*4+1;nz=(v.shape[0]-1)*4+1;gx=R['x']+np.arange(nx)*10.;gz=R['z']+np.arange(nz)*10.;X,Z=np.meshgrid(gx,gz)
H=LinearNDInterpolator(P[:,:2],P[:,2])(X,Z);H=np.where(np.isnan(H),NearestNDInterpolator(P[:,:2],P[:,2])(X,Z),H)
pol=lambda r:Polygon([(a/10,b/10) for a,b in r]).buffer(0);dist=lambda g:distance(g,points(X,Z))
CT=Polygon(B['CT']);c=contains_xy(CT,X,Z)
C=gaussian_filter(median_filter(H,5),1.);H=np.where(c,C,gaussian_filter(H,.6))
# acque: la riva sta sempre un po' sopra il pelo dell'acqua; attorno a Rio, porto e peschiere resta il terreno su cui sono tarati i modelli
fondi=lambda d,a,b:np.clip((d-a)/(b-a),0,1)
for r,l in zip(B['acque'],B['liv']):
    g=pol(r[0]);l/=10
    if g.area>30000:
        g=Polygon(g.exterior,[[(a/10,b/10) for a,b in h] for h in r[1:]]).buffer(0);d=dist(g);H=np.where(d<14,np.maximum(H,l+.45),H)
        if l<4 or g.area>9e5:H=np.where(d==0,l+.45,H)
    else:
        w=fondi(dist(g),14,40);H=H*w+VE(X,Z)*(1-w)
for I in json.load(open('isole_te.json')):
    w=fondi(dist(Polygon(I)),0,45);H=H*w+VE(X,Z)*(1-w)
H=np.maximum(H,1.2)
G=H[::4,::4];fk=[];fv=[]
t=np.arange(5)/4;A,Bz=np.meshgrid(t,t)
def tri(a,b,c2,d,A,Bz):return np.where(A+Bz<=1,a+(b-a)*A+(c2-a)*Bz,d+(c2-d)*(1-A)+(b-d)*(1-Bz))
fine=np.zeros((v.shape[0]-1,n-1),bool);LA=[]
for r in B['acque']:
    g=Polygon([(a/10,b/10) for a,b in r[0]],[[(a/10,b/10) for a,b in h] for h in r[1:]]).buffer(0)
    if g.area>30000:LA.append(contains_xy(g,X,Z))
acqua=np.any(LA,0)
for i in range(fine.shape[0]):
    for j in range(fine.shape[1]):
        s=H[i*4:i*4+5,j*4:j*4+5];x=gx[j*4+2];z=gz[i*4+2];e=abs(s-tri(s[0,0],s[0,4],s[4,0],s[4,4],A,Bz)).max();r=np.hypot(x+200,z)
        if acqua[i*4:i*4+5,j*4:j*4+5].all():continue
        fine[i,j]=e>(.22 if r<1500 or np.hypot(x+1750,z-150)<700 else .5 if r<2600 else 1.2)
# sui bordi con un blocco largo le altezze stanno sulla linea fra gli spigoli: cosi' non restano fessure
S=np.array(H)
for i in range(fine.shape[0]+1):
    for j in range(fine.shape[1]):
        if not(i>0 and fine[i-1,j] and i<fine.shape[0] and fine[i,j]):S[i*4,j*4:j*4+5]=H[i*4,j*4]+(H[i*4,j*4+4]-H[i*4,j*4])*t
for i in range(fine.shape[0]):
    for j in range(fine.shape[1]+1):
        if not(j>0 and fine[i,j-1] and j<fine.shape[1] and fine[i,j]):S[i*4:i*4+5,j*4]=H[i*4,j*4]+(H[i*4+4,j*4]-H[i*4,j*4])*t
for i,j in zip(*np.where(fine)):fk.append(int(i*n+j));fv+= [int(round(k*10)) for k in S[i*4:i*4+5,j*4:j*4+5].ravel()]
R['h']=[int(round(k*10)) for k in G.ravel()]
# gli spigoli devono essere identici fra le due griglie
hv=np.array(R['h']);
for m,k in enumerate(fk):
    for a,b in((0,k),(4,k+1),(20,k+n),(24,k+n+1)):fv[m*25+a]=int(hv[b])
R['fk']=[fk[0]]+[b-a for a,b in zip(fk,fk[1:])];R['fv']=fv
json.dump(B,open(BF,'w'),separators=(',',':'));print('punti',len(P),'blocchi fitti',len(fk),'su',fine.size,'base.json',round(len(open(BF).read())/1e6,2),'MB')
np.save('/tmp/H.npy',H)
