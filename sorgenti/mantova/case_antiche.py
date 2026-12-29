# case a schiera verosimili per le epoche passate: riempiono i vuoti lungo le strade dove oggi ci sono edifici moderni,
# slarghi o viali. Regola presa dalla veduta di Gabriele Bertazzolo (Urbis Mantuae descriptio, 1628): isolati chiusi da file
# continue di case, corti e orti all'interno, case a filo d'acqua lungo il Rio. Posizioni e altezze non sono documentate una per una.
# uso: python3 case_antiche.py piante1535.json  (dump delle piante presenti nel 1535, vedi dump_epoca.py) -> mantova/case_antiche.json
import json,math,random,sys
from shapely.geometry import Polygon,LineString,Point,box,MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
random.seed(1535)
d=json.load(open(sys.argv[1]));P=lambda r:Polygon(r[0],r[1:]).buffer(0)
CT=Polygon(d['ct']).buffer(-9)
occ=[p for o in d['po'] for p in[P(o['r'])] if not p.is_empty];T=STRtree(occ)
RI=LineString(d['ri']);acqua=RI.buffer(6.2)
LAGHI=unary_union([P(r) for r in d['ac']]).buffer(3)
# strade che nel Cinquecento non c'erano (viali e corsi aperti dopo): non fermano le case, ma si lascia un vicolo
MODERNE=('Corso della Libert','Piazza Martiri','Piazza Felice Cavallotti','Longorio IV Novembre','Viale','Lungolago','Via Giacomo Matteotti','Via Fratelli Cairoli','Piazza Dante','Largo')
CENTRO=MODERNE[:4];seg=[];mod=[];cen=[]
for e in d['vie']:
    for l in e['l']:
        q=[(l[i]/10,l[i+1]/10) for i in range(0,len(l),2)] if not isinstance(l[0],list) else [(a[0]/10,a[1]/10) for a in l]
        if len(q)>1 and e['n'].startswith(CENTRO):cen.append(LineString(q))
        if len(q)>1:(mod if e['n'].startswith(MODERNE) else seg).append(LineString(q))
strade=unary_union([l.buffer(3.1,cap_style=2) for l in seg]+[l.buffer(1.9,cap_style=2) for l in mod])
vecchie=unary_union([l.buffer(3.1) for l in seg])
# piazze antiche da lasciare aperte
APERTE=unary_union([box(20,-300,190,-150),box(180,-460,330,-320),box(-60,-230,30,-180)]+[P(r).buffer(1) for r in d['pt'] if P(r).centroid.distance(Point(100,-230))<190])
libero=CT.difference(unary_union([strade,acqua,LAGHI,APERTE]))
blocchi=[g for g in(libero.geoms if hasattr(libero,'geoms') else[libero]) if g.area>170]
nuove=[];muri=[];posate=[];NT=[]
def libera(q,m=.25):
    for i in T.query(q):
        if occ[i].intersection(q).area>m*1.2:return False
    x0,z0,x1,z1=q.bounds
    for n in vicine(x0,z0,x1,z1):
        if n.intersection(q).area>m:return False
    return True
G={}
def vicine(x0,z0,x1,z1):
    s=set()
    for i in range(int(x0//20),int(x1//20)+1):
        for j in range(int(z0//20),int(z1//20)+1):s|=G.get((i,j),set())
    return [posate[k] for k in s]
def posa(q):
    k=len(posate);posate.append(q);x0,z0,x1,z1=q.bounds
    for i in range(int(x0//20),int(x1//20)+1):
        for j in range(int(z0//20),int(z1//20)+1):G.setdefault((i,j),set()).add(k)
def copre(c,n):
    # la casa nuova nasconderebbe la facciata di un edificio che c'e' gia' (sagrati, corti d'onore)
    z=Polygon([c[3],c[2],(c[2][0]+n[0]*5,c[2][1]+n[1]*5),(c[3][0]+n[0]*5,c[3][1]+n[1]*5)])
    return sum(occ[i].intersection(z).area for i in T.query(z) if occ[i].area>45)>z.area*.3
def casa(a,u,n,w,dp,B):
    c=[a,(a[0]+u[0]*w,a[1]+u[1]*w),(a[0]+u[0]*w+n[0]*dp,a[1]+u[1]*w+n[1]*dp),(a[0]+n[0]*dp,a[1]+n[1]*dp)]
    return c
for g in sorted(blocchi,key=lambda g:-g.area):
    B=prep(g.buffer(1.1))
    for est,anello in[(True,g.exterior)]+[(False,a) for a in g.interiors]:
        r=list(anello.simplify(.8).coords)
        if (sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(r,r[1:]))>0)!=est:r=r[::-1] # interno a sinistra (area positiva)
        for A,E in zip(r,r[1:]):
            L=math.dist(A,E)
            if L<4.5:continue
            u=((E[0]-A[0])/L,(E[1]-A[1])/L);n=(-u[1],u[0]);mx=((A[0]+E[0])/2,(A[1]+E[1])/2);m=Point(mx)
            riva=m.distance(RI)<8;via=m.distance(vecchie)<1.5;nuova=not via and any(m.distance(l)<3 for l in cen)
            if not(riva or via or nuova):continue
            pr=1 if riva or mx[1]<420 else .8
            s=0;vuoto=None;dc=math.dist(mx,(60,-150))
            while s<L-3.6:
                w=min(random.uniform(4.6,8.6),L-s);fatto=False
                if random.random()>pr:
                    if vuoto is None:vuoto=s
                    s+=w;continue
                if L-s-w<3.6:w=L-s if L-s<9.5 else (L-s)/2
                for dp in(random.uniform(10,13),9,7,5.2):
                    for w1 in(w,w*.72):
                        if w1<3.6:continue
                        c=casa((A[0]+u[0]*s,A[1]+u[1]*s),u,n,w1,dp,B);q=Polygon(c)
                        if B.contains(q) and libera(q) and not copre(c,n):fatto=True;break
                    if fatto:break
                if fatto:
                    posa(q);pi=3 if random.random()<(.55 if dc<330 else .25) else 2
                    h=(2.9 if random.random()<.5 else 3.3)+pi*random.uniform(2.55,3)-(0 if pi>2 else .3)
                    if dp<6:h=min(h,6.4)
                    nuove.append((c,h,dp,riva));s+=w1
                    if vuoto is not None:muri.append((A,u,vuoto,s-w1));vuoto=None
                else:
                    if vuoto is None:vuoto=s
                    s+=.8
            if vuoto is not None:muri.append((A,u,vuoto,L))
# muri di cinta nei varchi: solo dove non c'e' gia' un edificio a ridosso
M=[]
for A,u,s0,s1 in muri:
    n=(-u[1],u[0])
    k=None;s=s0
    def chiudi(a,b):
        if b-a>2.4:
            M.append([round(A[0]+u[0]*a,1),round(A[1]+u[1]*a,1),round(A[0]+u[0]*b,1),round(A[1]+u[1]*b,1),round(random.uniform(2.1,2.9),1)])
    while s<=s1:
        p=Point(A[0]+u[0]*s,A[1]+u[1]*s).buffer(1.1);pieno=not libera(p,.4) or p.distance(RI)<8 or not libera(LineString([(A[0]+u[0]*s,A[1]+u[1]*s),(A[0]+u[0]*s+n[0]*6,A[1]+u[1]*s+n[1]*6)]).buffer(.4),.5)
        if pieno:
            if k is not None:chiudi(k,s);k=None
        elif k is None:k=s
        s+=.6
    if k is not None:chiudi(k,s1)
out=[]
for i,(c,h,dp,riva) in enumerate(nuove):
    r=[[round(p[0]*10),round(p[1]*10)] for p in c]
    t=.03;m=lambda a,b,k:(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k)
    s0,s1=m(c[0],c[3],.5),m(c[1],c[2],.5);S0,S1=m(s0,s1,t),m(s0,s1,1-t);hs=round(dp*.5*.42/.37*10)
    o=dict(c=random.randrange(8),h=round(h*10),r=[r],s=[round(S0[0]*10),round(S0[1]*10),hs,round(S1[0]*10),round(S1[1]*10),hs],f=[[0,4,3],[1,5,4,0],[2,5,1],[3,4,5,2]])
    x,z=c[0];q=RI.interpolate(RI.project(Point(x,z)))
    if math.dist((x,z),(60,-300))<330 and z<q.y:o['n']=1 # nucleo dentro il Rio: anche nel Medioevo
    out.append(o)
json.dump(dict(case=out,muri=M),open('../../mantova/case_antiche.json','w'),separators=(',',':'))
print(len(blocchi),'isolati,',len(out),'case,',len(M),'muri',round(sum(math.dist(a[:2],a[2:4]) for a in M)),'m')
