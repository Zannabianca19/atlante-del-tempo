# uso: pianta2.py out.png x0 x1 z0 z1 anno
import json,sys
from PIL import Image,ImageDraw,ImageFont
o=sys.argv[1];x0,x1,z0,z1,an=map(float,sys.argv[2:7]);k=min(1500/(x1-x0),1500/(z1-z0));P=lambda x,z:((x-x0)*k,(z-z0)*k)
I=Image.new('RGB',(int((x1-x0)*k),int((z1-z0)*k)),'#efe9da');d=ImageDraw.Draw(I);F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
B=json.load(open('base.json'));d.line([P(*p) for p in B['RIO']],fill='#7ab',width=int(11*k))
def pol(b,c,num=0):
  r=[P(p[0]/10,p[1]/10) for p in b['r'][0]];x=sum(p[0] for p in r)/len(r);y=sum(p[1] for p in r)/len(r)
  if not(0<x<I.width and 0<y<I.height):return
  d.polygon(r,fill=c,outline='#000')
  if num is not None:d.text((x-10,y-7),str(num),fill='#000',font=F)
for i,b in enumerate(json.load(open('edifici.json'))):
  pol(b,{1450:'#e0b090',1600:'#d8c080'}.get(b['y'],'#b8c8d8' if b['y']<1950 else '#ddd'),i)
for b in json.load(open('case_antiche.json'))['case']:pol(b,'#c98',None)
for q in json.load(open('vie.json')):
  for l in q['l']:
    p=[P(l[i]/10,l[i+1]/10) for i in range(0,len(l),2)];d.line(p,fill='#c00',width=2)
    m=p[len(p)//2] if len(p)>2 else((p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2);d.text(m,q['n'],fill='#a00',font=F)
for x in range(int(x0),int(x1),20):d.text((P(x,z0)[0],2),str(x),fill='#00f',font=F)
for z in range(int(z0),int(z1),20):d.text((2,P(x0,z)[1]),str(z),fill='#00f',font=F)
I.save(o)
