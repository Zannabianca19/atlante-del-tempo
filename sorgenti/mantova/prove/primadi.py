# primadi.py foto.png [da] [a]: ogni luogo della scheda visto nell'epoca PRIMA della sua costruzione: non si deve vedere la facciata di dopo
import subprocess,time,io,base64,sys,os,re,math
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
B=os.path.abspath(__file__+'/../../../..');A,Z=int((sys.argv+[1400,1400])[2]) if len(sys.argv)>2 else 1400,int(sys.argv[3]) if len(sys.argv)>3 else 1860
s=open(B+'/mantova/dati.js').read();ER=[1115,1190,1328,1474,1535,1630,1770,1866];L=[]
for m in re.finditer(r'\["(\w+)","([^"]+)",(10\.\d+),(45\.\d+),(\d+)',s):
    y=int(m[5]);x=(float(m[3])-10.7935)*78500;z=-(float(m[4])-45.1565)*111200
    if A<=y<Z:L.append((max(i for i,e in enumerate(ER) if e<y),m[1],y,x,z))
L.sort();S=subprocess.Popen(['python3','-m','http.server','8156','--bind','127.0.0.1','-d',B],stdout=-3,stderr=-3);time.sleep(.6);R=[]
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':480,'height':300});g.set_default_timeout(90000);g.goto('http://127.0.0.1:8156/mantova/');g.wait_for_function('window._m');g.add_style_tag(content='#passi>*,header,#tools,#time,#scx,#sco,#labs,#card{visibility:hidden!important}');er=None
    for e,n,y,x,z in L:
      if e!=er:g.evaluate("e=>{if(document.body.classList.contains('pas'))document.getElementById('pesci').click();const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",e);er=e;g.wait_for_timeout(2200)
      P=PUN=re.search(r'\b'+n+r':\[([-\d.]+),([-\d.]+),([-\d.]+),([-\d.]+)\]',open(B+'/sorgenti/mantova/pezzi/290-visitatori-nelle-sale.js').read())
      if P:a=[float(v) for v in P.groups()]
      else:a=g.evaluate(f"""()=>{{let b=null;for(let r=14;r<60&&!b;r+=4)for(let k=0;k<24;k++){{const a=k*.2618,X={x}+Math.cos(a)*r,Z={z}+Math.sin(a)*r;if(_m.occ(X,Z,1.2))continue;let f=0;for(let t=2;t<r;t+=1)if(_m.occ({x}+Math.cos(a)*t,{z}+Math.sin(a)*t,0))f=t;if(r-f<7)continue;const q=r-f;if(!b||q>b[2])b=[X,Z,q]}}return b?[b[0],b[1],{x},{z}]:[{x},{z},{x}+1,{z}]}}""")
      g.evaluate(f"_m.vai({a[0]},{a[1]},{a[2]},{a[3]})")
      u=g.evaluate("new Promise(ok=>{let n=0;const t=performance.now(),f=()=>{n++;if(n>3&&performance.now()-t>450)ok(_m.R.domElement.toDataURL('image/jpeg',.85));else requestAnimationFrame(f)};requestAnimationFrame(f)})")
      i=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((375,234));ImageDraw.Draw(i).text((5,4),f'{n} {y} visto nel {ER[e]}',fill=(255,255,0),stroke_width=2,stroke_fill=(0,0,0));R.append(i)
  I=Image.new('RGB',(1875,234*math.ceil(len(R)/5)))
  for k,i in enumerate(R):I.paste(i,(k%5*375,k//5*234))
  I.save(sys.argv[1]);print(len(R),I.size)
finally:S.kill()
