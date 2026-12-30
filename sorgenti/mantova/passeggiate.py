# percorsi delle passeggiate guidate: cammino più breve sulla rete stradale reale -> passeggiate.json
import json,math,heapq,collections
from shapely.geometry import LineString,Polygon,Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
b=json.load(open('../../mantova/base.json'));G=collections.defaultdict(list)
E=[json.loads(l.rstrip().rstrip(',')) for f in('edifici.json','monumenti.json') for l in open('../../mantova/'+f) if l.startswith('{')]
def pol(r):return Polygon([(a[0]/10,a[1]/10) for a in r[0]],[[(a[0]/10,a[1]/10) for a in q] for q in r[1:]]).buffer(0)
P=[]
for e in E:
    if e.get('n')=='Voltone di San Pietro':continue
    for r in(e['o'][1] if e.get('o') else [e['r']]):P.append(pol(r))
T=STRtree(P)
def muro(a,c):
    l=LineString([a,c]);return sum(P[i].intersection(l).length for i in T.query(l))
for w,k,c,p in b['strade']:
    q=[(p[i],p[i+1]) for i in range(0,len(p),2)]
    for u,v in zip(q,q[1:]):
        d=math.hypot(u[0]-v[0],u[1]-v[1])/10
        if max(abs(x) for x in u+v)>16000 or d==0:continue
        m=muro((u[0]/10,u[1]/10),(v[0]/10,v[1]/10));d2=d+m*12
        G[u].append((v,d2));G[v].append((u,d2))
N=list(G)
# solo la parte connessa più grande
vis=set();best=set()
for n in N:
    if n in vis:continue
    s=[n];c={n}
    while s:
        x=s.pop()
        for y,_ in G[x]:
            if y not in c:c.add(y);s.append(y)
    vis|=c
    if len(c)>len(best):best=c
fuori=[n for n in best if not any(P[i].contains(Point(n[0]/10,n[1]/10)) for i in T.query(Point(n[0]/10,n[1]/10)))]
near=lambda x,z:min(fuori,key=lambda n:math.hypot(n[0]/10-x,n[1]/10-z))
CH=None# punto chiuso in quell'epoca (un muro d'orto attraversa la via di oggi)
def via(a,c):
    D={a:0};pr={};h=[(0,a)]
    while h:
        d,x=heapq.heappop(h)
        if x==c:break
        if d>D[x]:continue
        for y,w in G[x]:
            if CH and LineString([(x[0]/10,x[1]/10),(y[0]/10,y[1]/10)]).distance(Point(*CH))<5:continue
            if d+w<D.get(y,1e18):D[y]=d+w;pr[y]=x;heapq.heappush(h,(d+w,y))
    o=[c]
    while o[-1]!=a:o.append(pr[o[-1]])
    return o[::-1]
v=[e for e in E if e.get('n')=='Voltone di San Pietro'];c=unary_union([pol(e['r']) for e in v]);print('voltone',c.bounds,[round(q) for q in c.centroid.coords[0]])
SP=[(268,-430,'duomo'),(246,-385,'bonacolsi'),(206,-350,''),(194,-336,''),(178,-318,''),(169,-304,'podesta'),(96,-245,'ragione'),(76,-190,'rotonda'),(28,-222,'andrea')]
W=[("Le tre piazze","Da piazza Sordello a Sant'Andrea, passando sotto i portici.",SP),
("La corte dei Gonzaga","Dal castello sul lago alla piazza della reggia.",[(585,-440,'castello'),(400,-520,'rigoletto'),(300,-440,'duomo'),(262,-385,'ducale'),(362,-170,'bibiena')]),
("Sulle tracce di Giulio Romano","Dal centro a Palazzo Te, lungo i luoghi di Giulio Romano e di Mantegna.",[(28,-222,'andrea'),(-45,25,'pescherie'),(-414,241,'giulio'),(-430,600,'sebastiano'),(-450,590,'mantegna'),(-600,960,'te')]),
("La città delle torri","Nel Medioevo: case-torri, palazzi del Comune e portici, dai Bonacolsi alla Rotonda.",[(258,-398,'uberti'),(226,-356,'acerbi'),(206,-350,'voltone'),(321,-261,'zuccaro'),(169,-304,'podesta'),(96,-245,'ragione'),(76,-190,'rotonda'),(0,-152,'boateri')]),
("Mantova nel 1630","Peste, assedio e una città che cambierà per sempre: il porto, le piazze, il ghetto e i conventi che non ci sono più.",[(108,-607,'ancona'),(125,-614,''),(132,-607,''),(194,-533,''),(238,-496,''),(284,-462,''),(276,-436,'duomo'),(246,-385,'gabbia'),(206,-350,''),(194,-336,''),(178,-318,''),(169,-304,''),(96,-245,'ragione'),(76,-190,'rotonda'),(72.5,-184,''),(73.5,-178.5,''),(79,-168,''),(93,-152,'ghetto'),(68,-128,''),(37,-95,''),(22,-79,''),(-23,-18,''),(-41,23,'pescherie'),(-59,56,''),(-72,82,'sdomenico')],5),
("Dentro il Ghetto, 1770","Un portone, un cortile con i panni stesi, un palazzo pieno di città di stucco. E alla fine il teatro dove suonò Mozart.",[(76,-190,'rotonda'),(72.5,-184,''),(73.5,-178.5,''),(79,-168,''),(93,-152,'ghetto'),(97,-141,''),(118,-116,''),(130.5,-102.3,''),(126.5,-98.6,''),(121.5,-94,''),(116.8,-88.6,'cortile'),(121.5,-94,''),(126.5,-98.6,''),(130.5,-102.3,''),(147,-79,'rabbino'),(118,-116,''),(97,-141,''),(93,-152,''),(79,-168,''),(73.5,-178.5,''),(72.5,-184,''),(76,-190,''),(96,-245,''),(169,-304,'podesta'),(211,-293,''),(298,-232,''),(362,-170,'bibiena')],6,(5,16)),
("Dalla reggia al Te, 1535","Attraversa la Mantova di Federico II e Isabella d'Este, dal Duomo gotico fino all'isola dove Giulio Romano ha appena finito la villa dei piaceri.",[(276,-436,'duomo'),(246,-385,''),(206,-350,'voltone'),(194,-336,''),(178,-318,''),(169,-304,'podesta'),(96,-245,''),(76,-190,'orologio'),(28,-222,'andrea'),(-41,23,''),(-424,580,'mantegna'),(-446,610,'sebastiano'),(-460,619,''),(-478,662,'psebastiano'),(-497,687,''),(-510.8,710.2,'pusterla'),(-544,792,''),(-566,868,''),(-578,930,'te')],4,(11,99))]
out=[]
for n,t,s,*ep in W:
    CH=(-153,235) if n.startswith('Dalla reggia') else None
    lib=ep[1] if len(ep)>1 else(9999,0)# tratti di epoche in cui le case erano diverse: si va dritti
    pts=[(round(x*10),round(z*10)) if lib[0]<=j<=lib[1] or not any(P[k].buffer(.8).contains(Point(x,z)) for k in T.query(Point(x,z).buffer(1))) else near(x,z) for j,(x,z,_) in enumerate(s)];L=[];F=[]
    for i,p in enumerate(pts):
        if i:
            a,c=pts[i-1],p
            q=[a,c] if lib[0]<=i<=lib[1] or muro((a[0]/10,a[1]/10),(c[0]/10,c[1]/10))<.1 and math.hypot(a[0]-c[0],a[1]-c[1])<1400 else [a]+via(near(a[0]/10,a[1]/10),near(c[0]/10,c[1]/10))+[c];L+=q[1:]
        else:L=[p]
        if s[i][2]:F.append([len(L)-1,s[i][2]])
    m=sum(muro((u[0]/10,u[1]/10),(v[0]/10,v[1]/10)) for u,v in zip(L,L[1:]));l=sum(math.hypot(u[0]-v[0],u[1]-v[1]) for u,v in zip(L,L[1:]))/10
    print(n,round(l),'m, nei muri',round(m,1),[(round(p[0]/10),round(p[1]/10)) for p in pts],F)
    for u,v in zip(L,L[1:]):
        k=muro((u[0]/10,u[1]/10),(v[0]/10,v[1]/10))
        if k>.5:print('   muro',u,v,round(k,1))
    out.append(dict(n=n,t=t,m=round(l),p=[c for q in L for c in q],s=F,**({'e':ep[0]} if ep else {})))
json.dump(out,open('../../mantova/passeggiate.json','w'),ensure_ascii=False,separators=(',',':'))
