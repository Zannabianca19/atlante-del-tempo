import subprocess,time,sys
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8154','--bind','127.0.0.1','-d',sys.argv[1]],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':750,'height':467});g.set_default_timeout(200000)
    t=time.time();g.goto('http://127.0.0.1:8154/mantova/');g.wait_for_function('window._m');print('apertura',round(time.time()-t,1))
    t=time.time();g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",'8');g.wait_for_timeout(2600);print('epoca',round(time.time()-t,1))
    for v in sys.argv[2:]:
      t=time.time();g.evaluate(f"_m.vai({v})");a=time.time()-t
      r=g.evaluate("new Promise(ok=>{let n=0;const t=performance.now(),f=()=>{n++;const d=performance.now()-t;if((n>3&&d>500)||d>8000)ok([Math.round(d/n),_m.R.info.render.calls,_m.R.info.render.triangles]);else requestAnimationFrame(f)};requestAnimationFrame(f)})")
      print(v,round(a,1),round(time.time()-t,1),r)
finally:S.kill()
