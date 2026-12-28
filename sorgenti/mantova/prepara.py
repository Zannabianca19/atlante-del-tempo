from carica import *
import random
from shapely.geometry.polygon import orient
from shapely.strtree import STRtree
from shapely.geometry import box
CT=[(-395,-935),(-160,-985),(40,-955),(165,-835),(585,-515),(625,-480),(560,-330),(505,-170),(478,90),(470,430),(640,500),(735,640),(735,830),(610,930),(560,1040),(160,1010),(-830,672),(-890,540),(-965,120),(-1010,-60),(-830,-190),(-620,-375),(-500,-540),(-410,-760)]
OLD=Polygon([(90,-330),(190,-345),(500,-190),(560,-330),(600,-500),(420,-650),(280,-620),(110,-480)])
RIO=[(-540,-390),(-330,-165),(-110,10),(0,50),(110,110),(260,165),(440,190),(500,290)]
C=Polygon(CT).buffer(0);rio=LineString(RIO)
MON={"Palazzo Ducale","Palazzo del Capitano","Castello di San Giorgio","Duomo","Palazzo Castiglioni","Torre della Gabbia","Palazzo del Podestà","Torre del Broletto","Palazzo della Ragione","Torre dell'Orologio","Rotonda di San Lorenzo","Basilica di Sant'Andrea","Basilica Palatina Santa Barbara","Campanile di S. Barbara","Casa di Rigoletto","Teatro Bibiena","Palazzo d'Arco","Chiesa di San Francesco","Teatro Sociale","Pescherie di Giulio Romano","Sinagoga Norsa Torrazzo","Casa di Giulio Romano","Casa del Mantegna","Chiesa di San Sebastiano","Palazzo Te","Chiesa di Santa Maria del Gradaro","Torre degli Zuccaro","Torre dei Gambulini","Torre del Salaro","Torre di Sant'Alò","Rocca di Sparafucile","Porta Giulia","Voltone di San Pietro"}
I=lambda v:int(round(v*10))
def anelli(q,tol=.12):
    q=orient(q.simplify(tol),1.0);R=[]
    for r in [q.exterior,*q.interiors]:
        c=[(I(x),I(z)) for x,z in r.coords[:-1]];o=[]
        for p in c:
            if not o or p!=o[-1]:o.append(p)
        if len(o)>2 and o[0]==o[-1]:o.pop()
        if len(o)>2:R.append(o)
    return R
B=[]
for e in E:
    t=e.get('tags',{})
    if 'building' not in t or t['building']=='no':continue
    p=poly(e)
    if p is None or p.is_empty:continue
    for q in getattr(p,'geoms',[p]):
        if q.geom_type=='Polygon' and q.area>6:B.append([e['id'],q,t])
T=STRtree([b[1] for b in B])
def lv(t):
    try:return float(t.get('building:levels','').replace(',','.'))
    except:return None
out=[];mon=[]
for k,(i,q,t) in enumerate(B):
    random.seed(i+k*0);c=q.representative_point();b=t['building'];a=q.area;dentro=C.contains(c);r=random.random();n=t.get('name','')
    ch=b in('church','basilica','cathedral','chapel') or 'hiesa' in n
    pian=b in('industrial','commercial','retail','hospital','school','warehouse','supermarket','garages','garage','roof','greenhouse','grandstand','service') and not(dentro and a<700)
    y=1950
    if dentro and b not in('apartments','garage','garages','school','industrial','commercial','greenhouse','roof'):
        y=1000 if OLD.contains(c) else (1190 if r<.6 else 1310) if c.y<rio.interpolate(rio.project(c)).y else (1450 if r<.72 else 1600)
    L=lv(t);h=None
    if 'height' in t:
        try:h=float(t['height'].split()[0].replace(',','.'))
        except:pass
    if h is None and L:h=L*3.3+.6
    if h is None:
        if b in('garage','garages','service'):h=2.8
        elif b=='roof':h=4.2
        elif b=='greenhouse':h=3.4
        elif b=='grandstand':h=8
        elif ch:h=min(18,8+a**.5*.28)
        elif b=='apartments':h=10.4+int(r*3)*3.3
        elif b in('industrial','warehouse'):h=8.5
        elif b in('commercial','retail','supermarket'):h=7.5
        elif b in('hospital','school','university'):h=11.5
        elif dentro:h=3.6+r*1.6 if a<32 else 6.4+r*2.4 if a<75 else (10.2+r*3.4 if y<=1310 else 9+r*3.2)
        else:h=3 if a<30 else 6.8+r*1.4 if a<330 else 9.6+int(r*2)*3.2
    R=anelli(q)
    if not R:continue
    if n in MON:mon.append(dict(n=n,h=h if 'height' in t else 0,r=R));tipo=9
    else:tipo=0
    # lati condivisi col vicino: niente finestre
    par=[];idx=0
    vic=[B[j][1] for j in T.query(q.buffer(.6)) if j!=k]
    for ring in R:
        for u in range(len(ring)):
            x0,z0=ring[u];x1,z1=ring[(u+1)%len(ring)];dx,dz=x1-x0,z1-z0;l=math.hypot(dx,dz)
            if l>4 and vic:
                m=Point((x0+x1)/20+dz/l*.45,(z0+z1)/20-dx/l*.45)
                if any(v.contains(m) for v in vic):par.append(idx)
            idx+=1
    if tipo==9:out.append(dict(m=len(mon)-1,r=R));continue
    out.append(dict(t=(1 if ch else 2 if pian else 0),h=I(h),y=y,c=int(r*97)%7,r=R,p=par))
print(len(out),len(mon),sum(len(o.get('r')) for o in out))
json.dump(dict(out=out,mon=mon),open('grezzi.json','w'))
# acque, strade, verde, piazze
W=[]
for e in E:
    t=e.get('tags',{})
    if t.get('natural')=='water' and e['id']!=3318151:
        p=poly(e)
        if p is not None and p.area>60:W.append((t.get('name',''),p))
nome={'Lago Superiore':'sup','Lago di Mezzo':'mez','Lago Inferiore':'inf'}
U=unary_union([w for _,w in W]).buffer(.05).intersection(Point(0,0).buffer(6200))
laghi={}
for n,w in W:
    if n in nome:
        g=max(getattr(w,'geoms',[w]),key=lambda g:g.area);laghi[nome[n]]=anelli(g,1.5)[0]
acq=[anelli(g,.5) for g in getattr(U,'geoms',[U]) if g.area>60]
WD={'primary':8,'secondary':7.5,'trunk':9,'tertiary':6.5,'residential':5.2,'living_street':5,'unclassified':5,'pedestrian':4.6,'service':3.2,'cycleway':2.2,'footway':1.6,'path':1.4,'track':2.6,'steps':1.8,'trunk_link':5,'secondary_link':5,'tertiary_link':5}
strade=[];piazze=[];NP=[]
for e in E:
    t=e.get('tags',{});h=t.get('highway')
    if e['type']!='way':continue
    if (h in('pedestrian','footway') and t.get('area')=='yes') or t.get('place')=='square':
        p=poly(e)
        if p is not None:
            for g in getattr(p,'geoms',[p]):
                if g.geom_type=='Polygon' and g.area>60:piazze.append(anelli(g,.3));NP.append((t.get('name'),round(g.area),tuple(map(round,g.centroid.coords[0]))))
        continue
    if h in WD and t.get('tunnel')!='yes':
        l=LineString(pt(e['geometry'])).simplify(.35)
        if l.length<4:continue
        d=C.contains(l.interpolate(.5,normalized=True))
        cl=2 if d and h not in('primary','secondary','trunk') else 0 if WD[h]>3 else 1
        strade.append([I(WD[h]),cl,1 if d else 0,[v for x,z in l.coords for v in(I(x),I(z))]])
ferro=[[v for x,z in LineString(pt(e['geometry'])).simplify(.4).coords for v in(I(x),I(z))] for e in E if e.get('tags',{}).get('railway')=='rail']
verde=[];boschi=[]
for e in E:
    t=e.get('tags',{})
    if t.get('leisure') in('park','garden','pitch','stadium') or t.get('landuse') or t.get('natural') in('wood','wetland','scrub'):
        p=poly(e)
        if p is None or p.is_empty:continue
        p=p.difference(U)
        for g in getattr(p,'geoms',[p]):
            if g.geom_type=='Polygon' and g.area>40:
                verde.append([1 if t.get('natural')=='wood' or t.get('landuse')=='forest' else 2 if t.get('leisure')=='pitch' else 0,anelli(g,.6)])
                if t.get('natural') in('wood','scrub') or t.get('landuse')=='forest' or t.get('leisure') in('park','garden'):boschi.append((g,t))
allb=unary_union([b[1].buffer(1.6) for b in B])
from shapely.prepared import prep
PB=prep(allb);PU=prep(U.buffer(2))
alb=[[I(X(e['lon'])),I(Z(e['lat'])),0] for e in E if e['type']=='node' and e.get('tags',{}).get('natural')=='tree']
veri=len(alb);random.seed(5)
for g,t in boschi:
    f=t.get('natural')=='wood' or t.get('landuse')=='forest';n=min(420,int(g.area/(150 if f else 420)));x0,z0,x1,z1=g.bounds
    for _ in range(n):
        q=Point(random.uniform(x0,x1),random.uniform(z0,z1))
        if g.contains(q) and not PB.contains(q) and not PU.contains(q):alb.append([I(q.x),I(q.y),1 if f and random.random()<.4 else 0])
# suolo urbano recente
sub=unary_union([b[1].buffer(24) for b in B if not C.contains(b[1].representative_point())]).buffer(-11).simplify(4).difference(U.buffer(4)).difference(C)
suolo=[anelli(g,2) for g in getattr(sub,'geoms',[sub]) if g.area>1200]
citta=C.difference(U);citta=[anelli(g,.6) for g in getattr(citta,'geoms',[citta]) if g.area>500]
# strade animate del centro e lampioni
L=[LineString(pt(e['geometry'])) for e in E if e['type']=='way' and e.get('tags',{}).get('highway') in('pedestrian','residential','living_street','tertiary') and e['tags'].get('area')!='yes']
L=[l for l in L if C.contains(l.centroid)]
mm=linemerge(L);vie=sorted([l for l in getattr(mm,'geoms',[mm]) if l.length>70],key=lambda l:(l.distance(Point(150,-250))))[:70]
lamp=[]
for l in vie:
    d=9;s=1
    while d<l.length:
        a=l.interpolate(d);b=l.interpolate(min(l.length,d+.5));ux,uz=b.x-a.x,b.y-a.y;m=math.hypot(ux,uz) or 1
        for o in(3.4,2.6,1.9,1.3):
            q=Point(a.x-uz/m*o*s,a.y+ux/m*o*s)
            if not any(B[j][1].distance(q)<.35 for j in T.query(q.buffer(.6))):lamp.append([I(q.x),I(q.y)]);break
        d+=27;s=-s
print('piazze',sorted(NP,key=lambda n:-n[1])[:26]);print('alberi veri',veri,'tot',len(alb),'lampioni',len(lamp),'strade',len(strade),'suolo',len(suolo),'acque',len(acq),'vie',len(vie))
piaz=[r for r in piazze]
json.dump(dict(data=d['osm3s']['timestamp_osm_base'] if isinstance(d,dict) and 'osm3s' in d else '',laghi=laghi,acque=acq,strade=strade,ferro=ferro,piazze=piaz,verde=verde,suolo=suolo,citta=citta,alberi=alb,vie=[[v for x,z in l.simplify(.4).coords for v in(I(x),I(z))] for l in vie],lampioni=lamp,CT=CT,RIO=RIO),open('base.json','w'),separators=(',',':'))
for nome_,r in(('R0',[(640,-150),(760,-430),(1050,-520),(1180,-200),(1350,200),(1400,700),(1100,900),(800,500),(620,150)]),('R1',[(-250,-1120),(0,-1100),(250,-950),(600,-700),(950,-750),(1000,-950),(500,-1250),(100,-1550),(-300,-1600),(-420,-1350)]),('R2',[(-700,-600),(-620,-900),(-700,-1350),(-1200,-1350),(-1700,-900),(-2300,-500),(-1700,-250),(-1100,-400)])):
    print(nome_,[(p,round(U.boundary.distance(Point(p))) if U.contains(Point(p)) else 'FUORI') for p in r])
