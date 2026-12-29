# case una dentro l'altra: per ogni epoca cerca edifici visibili insieme che si sovrappongono. Uso: python3 doppie.py [epoche]
import os,sys,json,subprocess,time
from playwright.sync_api import sync_playwright
from shapely.geometry import Polygon
from shapely.strtree import STRtree
D=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
S=subprocess.Popen(['python3','-m','http.server','8141','--bind','127.0.0.1','-d',D],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':300,'height':200});g.goto('http://127.0.0.1:8141/mantova/');g.wait_for_function('window._m',timeout=90000)
    P=g.evaluate("_m.PO.map(o=>[o.r.map(r=>r.map(p=>[+p[0].toFixed(2),+p[1].toFixed(2)])),o.h,o.y,o.f||9999,o.q===undefined?null:o.q,o.i===undefined?null:o.i,!!o.nu])");b.close()
finally:S.kill()
json.dump(P,open('/tmp/po.json','w'))
A=[1115,1190,1328,1474,1535,1630,1770,1866,2026]
G=[]
for o in P:
  try:
    q=Polygon(o[0][0],[h for h in o[0][1:] if len(h)>2]);q=q if q.is_valid else q.buffer(0)
  except Exception:q=Polygon()
  G.append(q)
for e in (map(int,sys.argv[1:]) if sys.argv[1:] else range(9)):
  y=A[e];I=[i for i,o in enumerate(P) if o[2]<=y<o[3] and G[i].area>12];T=STRtree([G[i] for i in I]);R=[]
  for k,i in enumerate(I):
    for j in T.query(G[i]):
      j=int(j)
      if j<=k:continue
      a=G[i].intersection(G[I[j]])
      if a.area>max(6,.12*min(G[i].area,G[I[j]].area)):R.append((round(a.area),i,I[j],[round(v) for v in a.centroid.coords[0]]))
  R.sort(reverse=True);print('EPOCA',y,len(I),'edifici,',len(R),'sovrapposti')
  for a,i,j,c in R[:25]:print('  ',a,'m2 in',c,'|',P[i][1:],round(G[i].area),'|',P[j][1:],round(G[j].area))
