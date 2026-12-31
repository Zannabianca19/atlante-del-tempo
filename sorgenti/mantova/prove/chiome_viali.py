# alberi che mancano in chiome.json dentro la foto aerea del centro (AGEA, 0,5 m): filari dei viali e giardini. Verde scuro e ruvido; il raggio della macchia da' la chioma, l'altezza e' stimata. Uso: python3 chiome_viali.py [scrivi]
import json,sys,os
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import uniform_filter as U,gaussian_filter as G,binary_opening,distance_transform_edt as DT,maximum_filter as MF
D=os.path.dirname(os.path.abspath(__file__))+'/../../../mantova/';X0,Z0=-960,-940
A=np.asarray(Image.open(D+'orto/orto-centro.jpg').convert('RGB')).astype(float);r,g,b=[G(A[...,i],.7) for i in range(3)];L=(r+2*g+b)/4;H,W=L.shape
s=np.sqrt(np.maximum(0,U(L*L,9)-U(L,9)**2));v=(g-r>3)&(g-b>10)&(L<98)&(L>26);v|=(g-r>-9)&(g-b>16)&(L<100)&(L>26);f=U((v&(U(s,5)>7)).astype(float),5)>.5
no=Image.new('L',(W,H),0);d=ImageDraw.Draw(no);px=lambda p:((p[0]/10-X0)*2,(p[1]/10-Z0)*2)
E=json.load(open(D+'edifici.json'));
def anelli(o):
    if isinstance(o,dict):
        for k in o.values():yield from anelli(k)
    elif isinstance(o,list):
        if len(o)>2 and all(isinstance(q,list) and len(q)==2 and all(isinstance(t,(int,float)) for t in q) for q in o):yield o
        else:
            for q in o:yield from anelli(q)
for o in anelli(E):
    if 'x' and any(-9600<p[0]<W*5-9600 and -9400<p[1]<H*5-9400 for p in o):d.polygon([px(p) for p in o],fill=1)
for a in json.load(open(D+'base.json'))['acque']:
    if isinstance(a[0],list) and len(a[0])>2 and isinstance(a[0][0],list):d.polygon([px(p) for p in a[0]],fill=1)
f&=np.asarray(no)==0;f=binary_opening(f,np.ones((3,3)),2);t=DT(f)/2
c=json.load(open(D+'orto/chiome.json'));P=np.array(c).reshape(-1,3);P=P[(P[:,0]>X0*10-50)&(P[:,0]<X0*10+W*5+50)&(P[:,1]>Z0*10-50)&(P[:,1]<Z0*10+H*5+50)]
B=json.load(open(D+'base.json'))['alberi'];pres=[(p[0]/10,p[1]/10,1) for p in P]+[(p[0]/10,p[1]/10,1) for p in B];C={}
met=lambda x,z:C.setdefault((int(x//6),int(z//6)),[]).append((x,z))
for x,z,_ in pres:met(x,z)
lib=lambda x,z,m:not any((x-a)**2+(z-e)**2<m*m for i in(-1,0,1) for j in(-1,0,1) for a,e in C.get((int(x//6)+i,int(z//6)+j),[]))
tt=G(t,1.2);K=np.argwhere((tt==MF(tt,7))&(t>1.2));K=sorted(K,key=lambda q:-t[q[0],q[1]]);O=[]
for j,i in K:
    R=min(5.2,t[j,i]+.6);x,z=X0+i/2,Z0+j/2+.0
    h=min(16,4.2+R*2.1);z+=0
    if not lib(x,z,max(3.6,min(5.6,R*1.35))):continue
    met(x,z);O.append((round(x*10),round(z*10),int(h*4.4)))
# alberelli tondi e isolati dei viali: disco scuro e verde su asfalto o prato chiaro
from scipy.signal import fftconvolve as F
yy,xx=np.mgrid[-12:13,-12:13];q=np.hypot(xx,yy);dk=(q<=4.6)*1.;rk=((q>=8)&(q<=11))*1.;dk/=dk.sum();rk/=rk.sum();m=lambda a,k:F(a,k,mode='same')
v2=g-(r+b)/2;Ld=m(L,dk);dv=m(v2,dk);rv=m(v2,rk);sd=np.sqrt(np.maximum(0,m(L*L,dk)-Ld**2));N2=np.asarray(no)
ri=np.where((dv>9)&(dv-rv>4)&(sd>11)&(Ld<112)&(m(b,dk)<m(g,dk)-13),m(L,rk)-Ld,0);n1=len(O)
for j,i in sorted(np.argwhere((ri>16)&(ri==MF(ri,9))),key=lambda q:-ri[q[0],q[1]]):
    x,z=X0+i/2,Z0+j/2
    if N2[max(0,j-3):j+4,max(0,i-3):i+4].any() or not lib(x,z,4.6):continue
    met(x,z);O.append((round(x*10),round(z*10),28))
print('isolati',len(O)-n1);# via i tronchi in mezzo alla carreggiata: si spostano sul bordo se mancano meno di 1,2 m, altrimenti si tolgono
V=json.load(open(D+'strade.json'))['v'];SG={}
for i,(w,k,_,l) in enumerate(json.load(open(D+'base.json'))['strade']):
    if k==1:continue
    v3=V.get(str(i));w=(v3[2] if v3 and v3[2] else w)/10;q=[(l[n]/10,l[n+1]/10) for n in range(0,len(l),2)]
    for a,e in zip(q,q[1:]):
        for cx in range(int(min(a[0],e[0])//30)-1,int(max(a[0],e[0])//30)+2):
            for cz in range(int(min(a[1],e[1])//30)-1,int(max(a[1],e[1])//30)+2):SG.setdefault((cx,cz),[]).append((a,e,w/2+.35))
O2=[]
for x,z,h in O:
    x/=10;z/=10;ok=True
    for a,e,w in SG.get((int(x//30),int(z//30)),[]):
        dx,dz=e[0]-a[0],e[1]-a[1];ll=dx*dx+dz*dz or 1;u=max(0,min(1,((x-a[0])*dx+(z-a[1])*dz)/ll));X,Z=x-a[0]-u*dx,z-a[1]-u*dz;dd=np.hypot(X,Z)
        if dd<w:
            if w-dd<1.2 and dd>.2:x+=X/dd*(w-dd);z+=Z/dd*(w-dd)
            else:ok=False;break
    if ok:O2.append((round(x*10),round(z*10),h))
print('tolti dalla strada',len(O)-len(O2));O=O2
print('gia presenti',len(P),'nuovi',len(O))
if len(sys.argv)>1 and sys.argv[1]=='scrivi':
    for q in O:c+=list(q)
    json.dump(c,open(D+'orto/chiome.json','w'),separators=(',',':'))
else:json.dump(O,open('/tmp/nuovi.json','w'))
