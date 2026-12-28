# livelli delle acque e rilievo lungo le rive (dopo prepara_dbgt.py)
import json,numpy as np
from shapely.geometry import Polygon,Point
from shapely.geometry.polygon import orient
from shapely.prepared import prep
b=json.load(open('base.json'));v=json.load(open('base_v5.json'))
P=[Polygon([(p[0]/10,p[1]/10) for p in r[0]],[[(p[0]/10,p[1]/10) for p in h] for h in r[1:]]).buffer(0) for r in v['acque']]
sup=Polygon([(p[0]/10,p[1]/10) for p in v['laghi']['sup']]).buffer(.5)
R=b['ril'];H=np.array(R['h'],float).reshape(-1,R['n'])/10
SUP,INF=6.1,3.1        # 18 e 15 m s.l.m. circa
A=[];big=max(P,key=lambda p:p.area)
for p in P:
    if p is big:
        for q,l in((p.intersection(sup),SUP),(p.difference(sup),INF)):
            for g in getattr(q,'geoms',[q]):
                if g.geom_type=='Polygon' and g.area>30:A.append([g,l])
    else:A.append([p,None])
for g,l in A:
    if l is None:continue
    e=prep(g.buffer(70))
    for i in range(H.shape[0]):
        for j in range(H.shape[1]):
            if e.contains(Point(R['x']+j*40,R['z']+i*40)):H[i,j]=max(H[i,j],l+.9)
def alt(x,z):
    u=min(max((x-R['x'])/40,0),H.shape[1]-1.001);w=min(max((z-R['z'])/40,0),H.shape[0]-1.001);i,j=int(w),int(u);return H[i:i+2,j:j+2].min()
out=[];liv=[]
for g,l in A:
    g=orient(g.simplify(.3),1.0)
    if l is None:l=max(INF,min(alt(x,z) for x,z in g.exterior.coords)-1.2)
    out.append([[[int(round(x*10)),int(round(z*10))] for x,z in r.coords[:-1]] for r in [g.exterior,*g.interiors]]);liv.append(int(round(l*10)))
b['acque']=out;b['liv']=liv;R['h']=[int(round(q*10)) for q in H.ravel()]
json.dump(b,open('base.json','w'),separators=(',',':'));print(len(out),liv,[len(r) for r in out])
