# davanti.py: quali case inventate (case_antiche.json) stanno fra il punto da cui si guarda un luogo storico e il luogo stesso
import re,json
from shapely.geometry import Polygon,LineString,Point
s=open('../pezzi/290-visitatori-nelle-sale.js').read()
PU={m[1]:[float(v) for v in m[2].split(',')] for m in re.finditer(r'(\w+):\[([-\d.]+,[-\d.]+,[-\d.]+,[-\d.]+)\]',s)}
d=json.load(open('../../../mantova/case_antiche.json'))['case'];H=[(Polygon([(p[0]/10,p[1]/10) for p in b['r'][0]]),b) for b in d]
L={m[1]:(m[2],int(m[5]),(float(m[3])-10.7935)*78500,-(float(m[4])-45.1565)*111200) for m in re.finditer(r'\["(\w+)","([^"]+)",(10\.\d+),(45\.\d+),(\d+)',open('../../../mantova/dati.js').read())}
for k,(n,y,x,z) in L.items():
  if y>=1850:continue
  p=PU.get(k)
  if not p:
    near=[b for g,b in H if g.distance(Point(x,z))<14]
    if len(near)>1:print('SENZA PUNTO',k,n,y,round(x),round(z),len(near))
    continue
  ln=LineString([p[:2],p[2:]]).buffer(4);q=[b for g,b in H if g.intersects(ln)]
  if q:print(k,'|',n,y,p,len(q),sorted({(b.get('fi'),b.get('solo')) for b in q},key=str))
