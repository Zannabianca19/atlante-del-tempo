# quanta gente c'e' attorno a chi cammina (30, 60, 125 m) e foto in /tmp/g.png. Uso: python3 gente.py "[(epoca,'x,z,verso_x,verso_z'),...]" [secondi]
import subprocess,time,io,base64,sys
from playwright.sync_api import sync_playwright
from PIL import Image
S=subprocess.Popen(['python3','-m','http.server','8144','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6);R=[]
V=eval(sys.argv[1]);sec=float(sys.argv[2]) if len(sys.argv)>2 else 14
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':760,'height':470});g.set_default_timeout(120000);g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://127.0.0.1:8144/mantova/');g.wait_for_function('window._m')
    for e,v in V:
        g.evaluate(f"(()=>{{const r=document.getElementById('yr');r.value={e};r.dispatchEvent(new Event('input',{{bubbles:true}}))}})()");g.evaluate(f'_m.vai({v})');g.wait_for_timeout(sec*1000)
        print(e,v,g.evaluate('(()=>{const G=_m.G2,c=_m.C.position;if(!G)return 0;return [30,60,125].map(r=>G.filter(p=>Math.hypot(p.X-c.x,p.Z-c.z)<r).length)})()'));u=g.evaluate("new Promise(ok=>{let n=0;const f=()=>{if(++n>2)ok(_m.R.domElement.toDataURL('image/jpeg',.9));else requestAnimationFrame(f)};requestAnimationFrame(f)})");R.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((760,470)))
    b.close()
finally:S.kill()
I=Image.new('RGB',(1520,470*((len(R)+1)//2)))
for i,x in enumerate(R):I.paste(x,(i%2*760,i//2*470))
I.save('/tmp/g.png')
