import subprocess,time
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8161','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':750,'height':560});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://127.0.0.1:8161/mantova/');g.wait_for_function('window._m')
    g.evaluate("(()=>{const r=document.getElementById('yr');r.value=8;r.dispatchEvent(new Event('input',{bubbles:true}));_m.vai(60,1105,80,1105)})()");g.wait_for_timeout(6000)
    print(g.evaluate("""(()=>{const s=_m.minori.scene.find(s=>s.R===230);let t=0;const f=s.f;const R=s.g.children.find(c=>c.type==='Group');s.f=()=>f(3000);f(3000);const p=R.position,a=R.rotation.y;const nx=Math.cos(a),nz=-Math.sin(a);window._r=[p.x+nx*3.4,p.z+nz*3.4,p.x,p.z];_m.vai(..._r);return _r.concat(_m.occ(_r[0],_r[1],.4))})()"""));g.wait_for_timeout(4000);g.screenshot(path='/tmp/a.png')
    g.evaluate("""(()=>{const r=_r;_m.vai(2*r[2]-r[0],2*r[3]-r[1],r[2],r[3])})()""");g.wait_for_timeout(4000);g.screenshot(path='/tmp/b.png')
    b.close()
finally:S.kill()
from PIL import Image
o=Image.new('RGB',(1500,560));o.paste(Image.open('/tmp/a.png').convert('RGB'),(0,0));o.paste(Image.open('/tmp/b.png').convert('RGB'),(750,0));o.save('/tmp/f.png')
