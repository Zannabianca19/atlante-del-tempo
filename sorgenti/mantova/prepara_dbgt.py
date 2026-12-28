# città dai volumi misurati del Database Geo-Topografico (Regione Lombardia, CC BY 4.0),
# completata con OpenStreetMap dove manca. Produce grezzi.json (per tetti.py) e il rilievo in base.json
from altezze import *
import re,math,random,numpy as np
from scipy.interpolate import griddata,NearestNDInterpolator
from scipy.ndimage import gaussian_filter
from shapely.geometry import LineString,MultiPolygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
exec('\n'.join(l for l in open('prepara.py').read().split('\n')[:12] if re.match(r'(CT|OLD|RIO|C)\b ?=|C=',l)))
rio=LineString(RIO);I=lambda v:int(round(v*10))
QS=11.9                                   # quota s.l.m. che nel modello vale 0
U=leggi(0)
base=json.load(open('base_v5.json'))
W=[Polygon([(p[0]/10,p[1]/10) for p in r[0]],[[(p[0]/10,p[1]/10) for p in h] for h in r[1:]]).buffer(0) for r in base['acque']]
# --- rilievo: quota del piede degli edifici, griglia di 40 m
pt=np.array([(g.centroid.x,g.centroid.y,z[0]) for g,a,z in U if z and a['UN_VOL_POR']=='01' and 12<z[0]<30])
nn=NearestNDInterpolator(pt[:,:2],pt[:,2]);gx=np.arange(-3400,3401,40);gz=np.arange(-2800,2801,40);XX,ZZ=np.meshgrid(gx,gz)
T0=STRtree([Point(p[0],p[1]) for p in pt]);H=np.zeros(XX.shape)
for i in range(XX.shape[0]):
    for j in range(XX.shape[1]):
        q=Point(XX[i,j],ZZ[i,j]);r=70;ix=T0.query(q.buffer(r))
        while len(ix)<4 and r<900:r*=1.6;ix=T0.query(q.buffer(r))
        if len(ix):
            d=np.hypot(pt[ix,0]-q.x,pt[ix,1]-q.y);w=1/(d+15)**2;s=np.argsort(pt[ix,2]);cw=np.cumsum(w[s]);H[i,j]=pt[ix,2][s][np.searchsorted(cw,cw[-1]/2)]
        else:H[i,j]=18.5
H=gaussian_filter(H,1.1)-QS;H=np.clip(H,3.9,None)
json.dump
def alt(x,z):
    u=min(max((x-gx[0])/40,0),len(gx)-1.001);v=min(max((z-gz[0])/40,0),len(gz)-1.001);i,j=int(v),int(u);a,b=v-i,u-j
    return (H[i,j]*(1-b)+H[i,j+1]*b)*(1-a)+(H[i+1,j]*(1-b)+H[i+1,j+1]*b)*a
for n,x,z in(('Sordello',266,-386),('Erbe',96,-221),('S.Andrea',30,-230),('Virgiliana',-200,-560),('Te',-531,1008),('Mantegna',-445,572),('Catena',560,400),('Stazione',-800,-330)):print(n,round(alt(x,z)+QS,1))
# --- volumi
V=[]
for g,a,z in U:
    k=a['UN_VOL_POR'];h=a['UN_VOL_AV'] or 0
    if k=='06' or h<1.6:continue
    g=g.buffer(0)
    for q in getattr(g,'geoms',[g]):
        if q.geom_type=='Polygon' and q.area>2.5:V.append(dict(g=q,h=h,z=(z[0] if z and 12<z[0]<30 else alt(q.centroid.x,q.centroid.y)+QS)-QS,k=k,e=a['CEDIUV']))
OS=[json.loads(l.rstrip().rstrip(',')) for l in open('edifici_v5.json') if l.startswith('{')]
pol=lambda r:Polygon([(a[0]/10,a[1]/10) for a in r[0]],[[(a[0]/10,a[1]/10) for a in q] for q in r[1:]]).buffer(0)
OP=[pol(e['r']) for e in OS];OT=STRtree(OP)
MO=[json.loads(l.rstrip().rstrip(',')) for l in open('monumenti_v5.json').read().replace('},{','},\n{').strip('[]\n').split('\n') if l.strip()]
MP=[pol(m['r']) for m in MO];MANO={'Torre della Gabbia','Torre degli Zuccaro'}
# via le torri che il database non distingue
for n,p in((m['n'],p) for m,p in zip(MO,MP)):
    if n in MANO:
        b=p.buffer(.25)
        for v in V:
            if v['g'].intersects(b):
                d=v['g'].difference(b);d=max(d.geoms,key=lambda q:q.area) if d.geom_type=='MultiPolygon' else d
                v['g']=d
V=[v for v in V if v['g'].geom_type=='Polygon' and v['g'].area>2.5]
# monumento di appartenenza
MT=STRtree(MP);
for v in V:
    v['m']=None
    for i in MT.query(v['g']):
        if MO[i]['n'] not in MANO and v['g'].intersection(MP[i]).area>.55*v['g'].area:v['m']=MO[i]['n'];break
# strade che attraversano un volume senza riscontro in OSM: edificio che non c'è più
osm=unary_union(OP+MP);from shapely.prepared import prep
ST=[LineString([(p[i]/10,p[i+1]/10) for i in range(0,len(p),2)]) for w,k,c,p in base['strade'] if k!=1];STT=STRtree(ST)
tol=0;K=[]
for v in V:
    if v['m'] is None and v['g'].intersection(osm).area<.15*v['g'].area and v['k']=='01':
        if any(ST[i].intersection(v['g']).length>3 for i in STT.query(v['g'])) or any(w.intersection(v['g']).area>.5*v['g'].area for w in W):tol+=1;continue
    K.append(v)
V=K;print('volumi',len(V),'tolti',tol)
# unione dei volumi vicini dello stesso edificio con la stessa gronda
par=list(range(len(V)))
def f(i):
    while par[i]!=i:par[i]=par[par[i]];i=par[i]
    return i
T=STRtree([v['g'] for v in V])
for i,v in enumerate(V):
    if v['k']=='02':continue
    for j in T.query(v['g'].buffer(.1)):
        w=V[j]
        if j<=i or w['k']=='02' or w['m']!=v['m'] or w['e']!=v['e'] and not(w['k'] in('03','04') or v['k'] in('03','04')):continue
        if abs(v['z']+v['h']-w['z']-w['h'])<(.7 if w['k']=='01'==v['k'] else 1.6) and v['g'].buffer(.08).intersection(w['g']).area>.08:par[f(i)]=f(j)
gr=collections.defaultdict(list)
for i in range(len(V)):gr[f(i)].append(V[i])
def anelli(q,tol=.12):
    q=orient(q.simplify(tol),1.0);R=[]
    for r in [q.exterior,*q.interiors]:
        o=[]
        for x,z in r.coords[:-1]:
            p=(I(x),I(z))
            if not o or p!=o[-1]:o.append(p)
        if len(o)>2 and o[0]==o[-1]:o.pop()
        if len(o)>2:R.append(o)
    return R
R=[]
def agg(q,top,por,agget,m,src):
    c=q.representative_point();b=alt(c.x,c.y);h=top-b
    if h<1.8:return
    ov=sorted(((OP[i].intersection(q).area,i) for i in OT.query(q)),reverse=True)
    e=OS[ov[0][1]] if ov and ov[0][0]>.2*q.area else None
    random.seed(int(c.x*7)*100003+int(c.y*7));r=random.random();den=C.contains(c)
    if e:y,t,cc=e['y'],e['t'],e['c']
    else:
        y=1950
        if den:y=1000 if OLD.contains(c) else (1190 if r<.6 else 1310) if c.y<rio.interpolate(rio.project(c)).y else (1450 if r<.72 else 1600)
        t=2 if y==1950 and q.area>900 else 0;cc=int(r*97)%7
    if t==1 and q.area<60:t=0
    if den and t==2 and q.area<700:t=0
    an=anelli(q)
    if not an:return
    o=None
    if por is not None and not por.is_empty:
        s=max(2.2,min(4.4,h-.9));bs=q.difference(por.buffer(.05)).buffer(-.04).buffer(.04);B=[anelli(x) for x in getattr(bs,'geoms',[bs]) if x.geom_type=='Polygon' and x.area>1.5];P=[anelli(x) for x in getattr(por,'geoms',[por]) if x.geom_type=='Polygon' and x.area>1.5]
        o=[I(s),[b for b in B if b],[p for p in P if p]]
    if agget:o=[I(max(2.6,h-3.6)),[],[]]
    R.append(dict(g=q,b=b,h=h,y=y,t=t,c=cc,r=an,o=o,m=m))
for G in gr.values():
    u=unary_union([v['g'].buffer(.06,join_style=2) for v in G]).buffer(-.06,join_style=2) if len(G)>1 else G[0]['g']
    A=sum(v['g'].area for v in G);top=sum((v['z']+v['h'])*v['g'].area for v in G)/A
    pr=[v['g'] for v in G if v['k'] in('03','04')];por=unary_union(pr) if pr else None
    for q in getattr(u,'geoms',[u]):
        if q.geom_type=='Polygon' and q.area>2.5:agg(q,top,por.intersection(q) if por is not None else None,G[0]['k']=='02',G[0]['m'],0)
nd=len(R);tutti=unary_union([v['g'] for v in V]);TT=STRtree([r['g'] for r in R]);RR=list(R);ag=0
for e,p in zip(OS,OP):
    if p.intersection(tutti).area<.25*p.area:
        q=p.difference(tutti.buffer(.05)) if p.intersects(tutti) else p;q=max(q.geoms,key=lambda a:a.area) if q.geom_type=='MultiPolygon' else q
        if q.geom_type!='Polygon' or q.area<6:continue
        vic=[RR[i]['h'] for i in TT.query(q.buffer(70)) if RR[i]['m'] is None and .5<RR[i]['g'].area/q.area<2];h=float(np.median(vic)) if len(vic)>4 and e['h']>45 else e['h']/10
        ag+=1;agg(q,alt(q.representative_point().x,q.representative_point().y)+h,None,False,None,1)
print('edifici',len(R),'da OSM',ag,'con portico',sum(r['o'] is not None and len(r['o'][2])>0 for r in R))
# lati nascosti da un vicino: [lato, altezza del vicino]
TT=STRtree([r['g'] for r in R])
for k,r in enumerate(R):
    p=[];i=0;vic=[R[j] for j in TT.query(r['g'].buffer(.5)) if j!=k]
    for a in r['r']:
        for u in range(len(a)):
            x0,z0=a[u];x1,z1=a[(u+1)%len(a)];dx,dz=x1-x0,z1-z0;l=math.hypot(dx,dz)
            if l>1 and vic:
                hs=[]
                for t in(.15,.5,.85):
                    m=Point(x0/10+dx*t/10+dz/l*.35,z0/10+dz*t/10-dx/l*.35);hs.append(max([v['b']+v['h']-r['b'] for v in vic if (v['y']<=r['y'] or v['m']) and (not v['o'] or v['h']<4) and v['g'].contains(m)],default=0))
                if min(hs)>1.2:p+= [i,I(min(hs))]
            i+=1
    r['p']=p
out=[];mon=[]
fatti={r['m'] for r in R if r['m']}
for r in R:
    d=dict(h=I(r['h']),b=I(r['b']),r=r['r'],p=r['p'])
    if r['o']:d['o']=r['o']
    if r['m']:mon.append(dict(n=r['m'],**d))
    else:out.append(dict(t=r['t'],y=r['y'],c=r['c'],**d))
for m,p in zip(MO,MP):
    if m['n'] not in fatti:
        c=p.representative_point();mon.append(dict(n=m['n'],h=m['h'] if m['h']>100 else 0,b=I(alt(c.x,c.y)),r=m['r'],p=[]));print('a mano',m['n'])
cop=collections.defaultdict(float)
for r in R:
    if r['m']:cop[r['m']]+=r['g'].area
for m,p in zip(MO,MP):print(m['n'],round(cop[m['n']]/p.area,2),sorted({round(r['h'],1) for r in R if r['m']==m['n'] and r['g'].area>25})[-9:])
base['ril']=dict(x=int(gx[0]),z=int(gz[0]),p=40,n=len(gx),h=[int(round(v*10)) for v in H.ravel()])
json.dump(base,open('base.json','w'),separators=(',',':'));json.dump(dict(out=out,mon=mon),open('grezzi.json','w'));print(len(out),len(mon))
