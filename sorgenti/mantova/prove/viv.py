# viv.py: guarda da vicino punti calcolati nella mappa. python3 viv.py foto.png '3~M~()=>[[x,z,guardax,guardaz],...]~x~-'  ('notte' al posto di x: di notte). Un solo browser alla volta
import subprocess,time,io,base64,sys
from PIL import Image
from playwright.sync_api import sync_playwright
# argomenti: epoca x z tipi(,) notte
S=subprocess.Popen(['python3','-m','http.server','8153','--bind','127.0.0.1','-d',__import__('os').path.abspath(__file__+'/../../../..')],stdout=-3,stderr=-3);time.sleep(.6);R=[]
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':750,'height':467});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://127.0.0.1:8153/mantova/');g.wait_for_function('window._m');g.add_style_tag(content='#passi>*,header,#tools,#time,#scx,#sco,#labs,#card{visibility:hidden!important}')
    for a in sys.argv[2:]:
      e,x,z,tt,no=a.split('~')
      if x=='M':
        if g.evaluate("document.body.classList.contains('pas')")and False:pass
        g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",e);g.wait_for_timeout(2600)
        for v in g.evaluate(z):
          g.evaluate(f"_m.vai({v[0]},{v[1]},{v[2]},{v[3]})");g.wait_for_timeout(1500)
          if tt=='notte':g.evaluate("()=>_m.setLuce('notte')");g.wait_for_timeout(2500)
          u=g.evaluate("new Promise(ok=>{let n=0;const f=()=>{n++;if(n>4)ok(_m.R.domElement.toDataURL('image/jpeg',.9));else requestAnimationFrame(f)};requestAnimationFrame(f)})");R.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'))
        continue
      g.evaluate("e=>{if(document.body.classList.contains('pas'))document.getElementById('pesci').click();const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",e);g.wait_for_timeout(2600)
      if no!='-':g.evaluate("n=>{const o=document.getElementById(n[0]);o.value=n[1];o.dispatchEvent(new Event('input',{bubbles:true}));o.dispatchEvent(new Event('change',{bubbles:true}))}",no.split('='))
      g.evaluate(f"_m.vai({x},{z},{float(x)+5},{z})");g.wait_for_timeout(1500)
      V=g.evaluate("()=>_m.minori.vivi");print(a,len(V),{t:sum(v[5]==t for v in V) for t in range(13)})
      for t in map(int,tt.split(',')):
        v=next((v for v in V if v[5]==t),None)
        if not v:continue
        d=3.4 if t not in(5,6) else 5;ox,oz=v[1]+v[3]*d+v[4]*1.2,v[2]+v[4]*d-v[3]*1.2
        g.evaluate(f"_m.vai({ox},{oz},{v[1]},{v[2]})");g.evaluate("()=>{}");g.wait_for_timeout(900)
        u=g.evaluate("new Promise(ok=>{let n=0;const f=()=>{n++;if(n>4)ok(_m.R.domElement.toDataURL('image/jpeg',.9));else requestAnimationFrame(f)};requestAnimationFrame(f)})")
        R.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'))
  w,h=R[0].size;I=Image.new('RGB',(2*w,h*((len(R)+1)//2)))
  for i,x in enumerate(R):I.paste(x,(i%2*w,i//2*h))
  I.save(sys.argv[1])
finally:S.kill()
