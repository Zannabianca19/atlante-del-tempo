# ritocchi alle case antiche dove la veduta di Bertazzolo (1628) dice con chiarezza com'era: si lancia dopo case_antiche.py
# isolato di San Domenico (chiesa, chiostro, corpo del convento e orto col pozzo, modellati in mappa.js): via le case generiche,
# resta la fila di case lungo l'attuale via Principe Amedeo, addossata all'orto
import json,math,random
from shapely.geometry import Polygon,Point
F='../../mantova/case_antiche.json';D=json.load(open(F));random.seed(1628)
SD=Polygon([(-64,34),(-57,56),(-74,86),(-144,236),(-240,193),(-160,30),(-152,12),(-128,1)])
D['case']=[b for b in D['case'] if not b.get('sd') and not SD.contains(Polygon(b['r'][0]).centroid) and not SD.contains(Point(sum(p[0] for p in b['r'][0])/40,sum(p[1] for p in b['r'][0])/40))]
D['muri']=[m for m in D['muri'] if SD.distance(Point((m[0]+m[2])/2,(m[1]+m[3])/2))>4 and math.dist(((m[0]+m[2])/2,(m[1]+m[3])/2),(-72,88))>13]
A=(-158,28);E=(-242,194);L=math.dist(A,E);u=((E[0]-A[0])/L,(E[1]-A[1])/L);n=(-u[1],u[0]) if -u[1]*1>0 else (u[1],-u[0])
if n[0]<0:n=(-n[0],-n[1])
s=66
while s<L-8:
    w=random.uniform(5.2,8.8);dp=random.uniform(8.4,9.4);h=random.uniform(6.6,10.2);o=(A[0]+u[0]*s+n[0]*5.2,A[1]+u[1]*s+n[1]*5.2)
    c=[o,(o[0]+u[0]*w,o[1]+u[1]*w),(o[0]+u[0]*w+n[0]*dp,o[1]+u[1]*w+n[1]*dp),(o[0]+n[0]*dp,o[1]+n[1]*dp)]
    if sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(c,c[1:]+c[:1]))<0:c=[c[1],c[0],c[3],c[2]]
    m=lambda a,b,k:(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k);s0,s1=m(c[0],c[3],.5),m(c[1],c[2],.5);S0,S1=m(s0,s1,.03),m(s0,s1,.97);hs=round(dp*.5*.42/.37*10)
    D['case'].append(dict(c=random.randrange(8),h=round(h*10),r=[[[round(p[0]*10),round(p[1]*10)] for p in c]],s=[round(S0[0]*10),round(S0[1]*10),hs,round(S1[0]*10),round(S1[1]*10),hs],f=[[0,4,3],[1,5,4,0],[2,5,1],[3,4,5,2]],sd=1));s+=w
# dentro il Palazzo Ducale (piazza Castello, Santa Barbara, Lega Lombarda) e sotto il castello niente case: solo nel 1115, prima del palazzo
def dentro(b,x0,z0,x1,z1):
    r=b['r'][0];x=sum(p[0] for p in r)/len(r)/10;z=sum(p[1] for p in r)/len(r)/10;return x0<x<x1 and z0<z<z1
for b in D['case']:
    if dentro(b,395,-542,610,-315) or dentro(b,318,-400,405,-278):b['solo']=1
    if dentro(b,-300,-178,-195,-85):b['fi']=1822 # piazza aperta davanti al Teatro Sociale
# fra il Duomo e il Palazzo Ducale la veduta mostra una strada larga e vuota: niente case addossate
DU=Polygon([(322,-428),(355,-424),(412,-505),(405,-540),(370,-535),(340,-480)]);
for b in D['case']:
    r=b['r'][0]
    if DU.contains(Point(sum(p[0] for p in r)/len(r)/10,sum(p[1] for p in r)/len(r)/10)):b['solo']=1
D['muri']=[m for m in D['muri'] if not DU.contains(Point((m[0]+m[2])/2,(m[1]+m[3])/2))]
D['muri']=[m for m in D['muri'] if not(395<(m[0]+m[2])/2<610 and -542<(m[1]+m[3])/2<-315 or 318<(m[0]+m[2])/2<405 and -400<(m[1]+m[3])/2<-278)]
# porto dell'Ancona (oggi piazza Virgiliana): acqua e rive aperte, niente case sul bacino
ANC=Polygon([(-34,-690),(-42,-620),(-32,-566),(10,-541),(52,-546),(134,-617),(190,-684),(262,-700),(262,-770),(205,-800),(120,-905),(92,-872),(18,-742)])
cen=lambda b:Point(sum(p[0] for p in b['r'][0])/len(b['r'][0])/10,sum(p[1] for p in b['r'][0])/len(b['r'][0])/10)
D['case']=[b for b in D['case'] if not ANC.contains(cen(b))];D['muri']=[m for m in D['muri'] if not ANC.buffer(3).contains(Point((m[0]+m[2])/2,(m[1]+m[3])/2))]
print(len(D['case']),len(D['muri']));json.dump(D,open(F,'w'),separators=(',',':'))
