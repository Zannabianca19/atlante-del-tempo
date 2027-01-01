# fregi.py foto.png "[['gov',dx,dy,dz],...]" : guarda da vicino i fregi dipinti (minori.fregiV: govi, gov, bro) da un punto qualsiasi
import subprocess,time,io,base64,sys
from PIL import Image
from playwright.sync_api import sync_playwright
# argomenti: epoca x z tipi(,) notte
S=subprocess.Popen(['python3','-m','http.server','8153','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6);R=[]
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':750,'height':467});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:m.type=='error' and print('CON',m.text[:300]));g.goto('http://127.0.0.1:8153/mantova/');g.wait_for_function('window._m');g.add_style_tag(content='#passi>*,header,#tools,#time,#scx,#sco,#labs,#card{visibility:hidden!important}')
    print(g.evaluate("JSON.stringify(_m.minori.fregiV)"))
    g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",8);g.wait_for_timeout(2600)
    g.evaluate("()=>{const o=_m.R.render.bind(_m.R);window._r=o;_m.R.render=(s,c)=>{if(s.isScene&&s.children.length>20)window._s=s;return o(s,c)}}");g.evaluate("_m.vai(150,175,140,178)");g.wait_for_timeout(2500);print(g.evaluate("!!window._s"))
    for q in eval(sys.argv[2]):
      u=g.evaluate("q=>{const f=_m.minori.fregiV[q[0]];_m.vai(f[0]+q[1],f[2]+q[3],f[0],f[2]);return new Promise(ok=>setTimeout(()=>{const s=window._s,C=_m.C;C.fov=60;C.updateProjectionMatrix();C.position.set(f[0]+q[1],f[1]+q[2],f[2]+q[3]);C.lookAt(f[0],f[1],f[2]);C.updateMatrixWorld();window._r(s,C);ok(_m.R.domElement.toDataURL('image/jpeg',.9))},1500))}",q);R.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'))
  w,h=R[0].size;I=Image.new('RGB',(2*w,h*((len(R)+1)//2)))
  for i,x in enumerate(R):I.paste(x,(i%2*w,i//2*h))
  I.save(sys.argv[1])
finally:S.kill()
