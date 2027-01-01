# foto aerea + edifici numerati: x0 z0 x1 z1
import sys,json
from PIL import Image,ImageDraw
I=Image.open('/home/claude/atlante-del-tempo/mantova/orto/orto-centro.jpg').convert('RGB');x0,z0,x1,z1=map(int,sys.argv[1:5]);q=1400/(x1-x0);c=I.crop(((x0+960)*2,(z0+940)*2,(x1+960)*2,(z1+940)*2)).resize((1400,int((z1-z0)*q)),3);d=ImageDraw.Draw(c)
for x in range(x0//10*10,x1,10): d.line([((x-x0)*q,0),((x-x0)*q,6)],fill=(255,255,0));d.text(((x-x0)*q,6),str(x),fill=(255,255,0))
for z in range(z0//10*10,z1,10): d.line([(0,(z-z0)*q),(6,(z-z0)*q)],fill=(255,255,0));d.text((8,(z-z0)*q-5),str(z),fill=(255,255,0))
for i,b in enumerate(json.load(open('/home/claude/atlante-del-tempo/mantova/edifici.json'))):
  r=[(p[0]/10,p[1]/10) for p in b['r'][0]];X=sum(a for a,_ in r)/len(r);Z=sum(a for _,a in r)/len(r)
  if x0<X<x1 and z0<Z<z1:
    d.polygon([((a-x0)*q,(e-z0)*q) for a,e in r],outline=(0,255,255));d.text(((X-x0)*q-14,(Z-z0)*q-6),f"{i}\n{b['h']/10}",fill=(255,60,60));print(i,'h',b['h'],'b',b['b'],'y',b['y'],r)
for e in json.load(open('/home/claude/atlante-del-tempo/mantova/vie.json')):
  for n,a,b in e.get('c',[]):
    if x0<a/10<x1 and z0<b/10<z1:d.text(((a/10-x0)*q,(b/10-z0)*q),n,fill=(120,255,120))
c.save('/tmp/or.png')
