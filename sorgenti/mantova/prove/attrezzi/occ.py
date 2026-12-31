# occ.py x0 x1 z0 z1 anno era passo -> /tmp/occ.png pianta degli ingombri veri
import sys,subprocess,time,json
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
x0,x1,z0,z1=map(float,sys.argv[1:5]);er=int(sys.argv[5]);st=float(sys.argv[6])
S=subprocess.Popen(['python3','-m','http.server','8151','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':500,'height':520});g.set_default_timeout(90000)
    g.goto('http://127.0.0.1:8151/mantova/');g.wait_for_function('window._m');g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",er);g.wait_for_timeout(2500)
    R=g.evaluate("([a,b,c,d,s])=>{const o=[];for(let z=c;z<d;z+=s){const r=[];for(let x=a;x<b;x+=s){const q=_m.casa?_m.casa(x,z):null;r.push([_m.occ(x,z,.05)?1:0,q?+(q.h||0).toFixed(1):0,+_m.HT(x,z).toFixed(2)])}o.push(r)}return o}",[x0,x1,z0,z1,st])
    print(g.evaluate("Object.keys(_m).join(' ')"))
finally:S.kill()
k=max(2,int(1400/((x1-x0)/st)));I=Image.new('RGB',(len(R[0])*k,len(R)*k));d=ImageDraw.Draw(I)
for j,r in enumerate(R):
  for i,(o,h,t) in enumerate(r):
    c=(90+min(150,int(h*6)),70,60) if o else (235,235,int(200-min(90,abs(t)*8)))
    d.rectangle([i*k,j*k,i*k+k-1,j*k+k-1],fill=c)
for x in range(int(x0),int(x1),10):d.text(((x-x0)/st*k,2),str(x),fill='#00f')
for z in range(int(z0),int(z1),10):d.text((2,(z-z0)/st*k),str(z),fill='#00f')
for z in range(int(z0),int(z1),10):
  for x in range(int(x0),int(x1),10):
    q=R[int((z-z0)/st)][int((x-x0)/st)];d.text(((x-x0)/st*k,(z-z0)/st*k+10),str(q[2]),fill='#080' if not q[0] else '#fff')
I.save('/tmp/occ.png')
