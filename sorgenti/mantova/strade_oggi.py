# strade_oggi.py osm.json : dai dati OpenStreetMap completi (procedura GitHub "Mappa di Mantova da OpenStreetMap", ramo dati-mantova) a mantova/strade.json
# v: per ogni strada di base.json (stesso ordine) {indice:[senso unico 0/1/-1, corsie, larghezza dm, fondo, rotonda, limite km/h]}; s, p, y: semafori, stop, dare precedenza [x, z, verso 1/-1 rispetto alla linea, 0 non detto]
# c: ciclabili [larghezza dm, fondo, tipo 0 solo bici / 1 bici e pedoni / 2 corsia sulla strada, ponte, linea]; a: attraversamenti [x,z,1 con strisce]; s: semafori; p: stop; r: rastrelliere
import json,sys,re,math
E=json.load(open(sys.argv[1]));T=E['osm3s']['timestamp_osm_base'][:10];E=E['elements']
X=lambda o:(o-10.7935)*78500;Z=lambda a:-(a-45.1565)*111200;I=lambda v:int(round(v*10))
B=json.load(open('../../mantova/base.json'))['strade']
FO=lambda t:{'asphalt':0,'concrete':0,'paved':0,'paving_stones':1,'sett':2,'unhewn_cobblestone':2,'cobblestone':2,'compacted':3,'fine_gravel':3,'gravel':3,'ground':3,'dirt':3,'unpaved':3,'wood':4}.get(t.get('surface',''),-1)
num=lambda s:float(m[0].replace(',','.')) if (m:=re.match(r'[\d.,]+',s or '')) else 0
K={};C=[]
def sfoltisci(g,tol=.25):# Douglas-Peucker in metri
    if len(g)<3:return g
    a,b=g[0],g[-1];L=math.dist(a,b);d=[abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L if L else math.dist(a,p) for p in g[1:-1]];m=max(range(len(d)),key=d.__getitem__)
    return [a,b] if d[m]<tol else sfoltisci(g[:m+2],tol)[:-1]+sfoltisci(g[m+1:],tol)
for e in E:
    t=e.get('tags',{});h=t.get('highway')
    if e['type']!='way' or not h:continue
    q=[(X(p['lon']),Z(p['lat'])) for p in e['geometry']];g=[(I(x),I(z)) for x,z in q];K.setdefault((g[0],g[-1]),t)
    lin=[v for x,z in sfoltisci(q) for v in(I(x),I(z))];pon=1 if t.get('bridge') in('yes','viaduct') else 0
    if t.get('tunnel')=='yes' or t.get('area')=='yes':continue
    if h=='cycleway' or h in('path','footway','pedestrian') and t.get('bicycle') in('designated','official'):
        mis=h!='cycleway' and t.get('segregated')!='yes' or t.get('foot') in('designated','yes') and t.get('segregated')!='yes'
        C.append([I(num(t.get('width')) or (2.5 if mis else 2.2)),max(0,FO(t)),1 if mis else 0,pon,lin,1 if 'crossing' in(t.get('cycleway'),t.get('footway'),t.get('path')) else 0])
    for s in('cycleway','cycleway:left','cycleway:right','cycleway:both'):
        if t.get(s) in('lane','track'):
            w=num(t.get('width')) or (num(t.get('lanes'))*3.25+.8 if t.get('lanes') else 6.5);lati=[1,-1] if s in('cycleway','cycleway:both') else [-1 if s.endswith('left') else 1]
            for k in lati:
                off=k*(w/2-.75);o=[]
                for i,p in enumerate(q):
                    a=q[max(0,i-1)];b=q[min(len(q)-1,i+1)];L=math.dist(a,b) or 1;o.append((p[0]-(b[1]-a[1])/L*off,p[1]+(b[0]-a[0])/L*off))
                C.append([13,0,2,pon,[v for x,z in sfoltisci(o) for v in(I(x),I(z))],0])
V={}
for i,(w,k,d,l) in enumerate(B):
    t=K.get(((l[0],l[1]),(l[-2],l[-1])))
    if not t or k==1:continue
    o=t.get('oneway');u=-1 if o=='-1' else 1 if o=='yes' or t.get('junction')=='roundabout' else 0;c=int(num(t.get('lanes')));W=num(t.get('width'))
    if not W and k==0 and c:W=max(3.6,c*3.25+(.8 if c>1 else .9))
    r=[u,c,I(W),FO(t),1 if t.get('junction')=='roundabout' else 0,int(num(t.get('maxspeed')))]
    if r!=[0,0,0,-1,0,0]:V[i]=r
P=lambda f:[[I(X(e['lon'])),I(Z(e['lat']))] for e in E if e['type']=='node' and f(e.get('tags',{}))]
VE=lambda t:{'forward':1,'backward':-1}.get(t.get('direction') or t.get('traffic_signals:direction'),0)
Q=lambda k:[[I(X(e['lon'])),I(Z(e['lat'])),VE(e['tags'])] for e in E if e['type']=='node' and e.get('tags',{}).get('highway')==k]
att=[[I(X(e['lon'])),I(Z(e['lat'])),0 if e['tags'].get('crossing') in('no','unmarked') or e['tags'].get('crossing:markings')=='no' else 1] for e in E if e['type']=='node' and e.get('tags',{}).get('highway')=='crossing']
D=dict(data=T,v=V,c=C,a=att,s=Q('traffic_signals'),p=Q('stop'),y=Q('give_way'),r=P(lambda t:t.get('amenity') in('bicycle_parking','bicycle_rental')))
json.dump(D,open('../../mantova/strade.json','w'),separators=(',',':'));km=lambda t:sum(math.dist(c[4][i:i+2],c[4][i+2:i+4]) for c in C if c[2]==t for i in range(0,len(c[4])-2,2))/10000
print(T,'strade',len(V),'ciclabili',len(C),'km solo bici %.1f, con pedoni %.1f, corsie %.1f'%(km(0),km(1),km(2)),'attraversamenti',len(att),'con strisce',sum(a[2] for a in att),'semafori',len(D['s']),'stop',len(D['p']),'rastrelliere',len(D['r']))
