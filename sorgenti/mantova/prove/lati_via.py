# lati_via.py "nome via" [dist] [x0 z0 x1 z1] : lati degli edifici che guardano una via, in ordine, gia' orientati per muro(a,b)
import json,sys
R='/home/claude/atlante-del-tempo/mantova/' if False else __import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../../../mantova/'
V=[v for v in json.load(open(R+'vie.json')) if v['n']==sys.argv[1]];D=float(sys.argv[2]) if len(sys.argv)>2 else 9
box=list(map(float,sys.argv[3:7])) if len(sys.argv)>6 else None
S=[]
for v in V:
  for l in v['l']:
    p=[(l[i]/10,l[i+1]/10) for i in range(0,len(l),2)];S+=list(zip(p,p[1:]))
def pr(q):
  o=(99,0,0);a0=0
  for (a,c) in S:
    vx,vz=c[0]-a[0],c[1]-a[1];L=(vx*vx+vz*vz)**.5
    if L<.1: continue
    t=max(0,min(1,((q[0]-a[0])*vx+(q[1]-a[1])*vz)/L/L));d=((a[0]+vx*t-q[0])**2+(a[1]+vz*t-q[1])**2)**.5
    lato=(vx*(q[1]-a[1])-vz*(q[0]-a[0]))
    if d<o[0]: o=(d,a0+t*L,1 if lato>0 else -1,vx/L,vz/L)
    a0+=L
  return o
O=[]
for i,b in enumerate(json.load(open(R+'edifici.json'))):
  r=[(x/10,z/10) for x,z in b['r'][0]]
  if box and not(box[0]<r[0][0]<box[2] and box[1]<r[0][1]<box[3]): continue
  A=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
  for p,q in zip(r,r[1:]+r[:1]):
    L=((p[0]-q[0])**2+(p[1]-q[1])**2)**.5
    if L<1.5: continue
    m=((p[0]+q[0])/2,(p[1]+q[1])/2);o=pr(m)
    if o[0]>D: continue
    a,c=(p,q) if A>0 else (q,p);nx,nz=(c[1]-a[1])/L,-(c[0]-a[0])/L
    # guarda la via e le e' quasi parallelo
    if abs((c[0]-a[0])/L*o[3]+(c[1]-a[1])/L*o[4])<.8: continue
    e=pr((m[0]+nx,m[1]+nz))
    if e[0]>o[0]: continue
    O.append((o[2],o[1],i,b['h']/10,b['b']/10,b['y'],[round(a[0],1),round(a[1],1)],[round(c[0],1),round(c[1],1)],round(L,1),'portico' if b.get('o') else ''))
for o in sorted(O): print('destra' if o[0]>0 else 'sinistra','s%.0f'%o[1],'n%d h%.1f b%.1f y%d'%o[2:6],o[6],o[7],'L',o[8],o[9])
