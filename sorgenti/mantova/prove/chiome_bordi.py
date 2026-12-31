# alberi veri dalla foto aerea larga (AGEA) nelle fasce che chiome.json non copriva: verde scuro e "ruvido" (ombre fra le chiome). Le altezze sono stimate. Uso: python3 chiome_bordi.py [scrivi]
import json,sys,os
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import uniform_filter as U
D=os.path.dirname(os.path.abspath(__file__))+'/../../../mantova/'
A=np.asarray(Image.open(D+'orto/orto-largo.jpg').convert('RGB')).astype(float);r,g,b=A[...,0],A[...,1],A[...,2];L=(r+2*g+b)/4
c=json.load(open(D+'orto/chiome.json'));P=np.array(c).reshape(-1,3);n0=len(P)
x0,x1,z0,z1=[v/10 for v in(P[:,0].min(),P[:,0].max(),P[:,1].min(),P[:,1].max())];print('coperto',x0,x1,z0,z1,n0)
v=((g>r+4)&(g>b+4)&(L<100)).astype(float);f=U(v,5);s=np.sqrt(np.maximum(0,U(L*L,9)-U(L,9)**2))
ok=(f>.72)&(s>11);no=Image.new('L',(A.shape[1],A.shape[0]),0);d=ImageDraw.Draw(no)
px=lambda x,z:((x/10+3500)/2,(z/10+1900)/2)
acq=json.load(open(D+'base.json'))['acque']
for a in acq:
    ring=a[0];q=[px(*p) for p in ring] if isinstance(ring[0],list) else []
    if len(q)>2:d.polygon(q,fill=1)
for e in json.load(open(D+'vie.json')):
    for l in e['l']:
        q=[px(l[i],l[i+1]) for i in range(0,len(l)-1,2)] if not isinstance(l[0],list) else [px(*p) for p in l]
        d.line(q,fill=1,width=5)
ok&=np.asarray(no)==0
R=np.random.default_rng(7);O=[]
for j in range(0,A.shape[0]-4,4):
    for i in range(0,A.shape[1]-4,4):
        x=(i+R.random()*3.4)*2-3500;z=(j+R.random()*3.4)*2-1900
        if x0+4<x<x1-4 and z0+4<z<z1-4:continue
        if ok[min(j+2,A.shape[0]-1),i+2] and R.random()<.36:O+=[round(x*10),round(z*10),int(38+R.random()*22)]
print('nuovi',len(O)//3)
o=Image.fromarray(A.astype('uint8'));d=ImageDraw.Draw(o)
for k in range(0,len(O),3):
    p=px(O[k],O[k+1]);d.ellipse([p[0]-2,p[1]-2,p[0]+2,p[1]+2],outline=(255,40,40))
o.crop((0,2100,3300,2800)).resize((1650,350)).save('/tmp/f.png');o.crop((0,0,500,2800)).resize((250,1400)).save('/tmp/g.png')
if 'scrivi' in sys.argv:json.dump(c+O,open(D+'orto/chiome.json','w'),separators=(',',':'))
