from playwright.sync_api import sync_playwright
import subprocess,time
P={'prima':'/home/claude/m3d/v105b','ora':'/home/claude/atlante-del-tempo'}
with sync_playwright() as p:
  for giro in(0,1):
    for n,d in P.items():
      S=subprocess.Popen(['python3','-m','http.server','8129','--bind','127.0.0.1','-d',d],stdout=-3,stderr=-3);time.sleep(1)
      b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page();g.set_default_timeout(100000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
      t=time.time();g.goto('http://127.0.0.1:8129/mantova/');g.wait_for_function('window._m');t=time.time()-t;g.wait_for_timeout(2500);r=[]
      for e,q in((4,'-130,250,-120,227'),(4,'121,447,104,428'),(8,'121,447,104,428')):
        g.evaluate(f"(()=>{{const r=document.getElementById('yr');r.value={e};r.dispatchEvent(new Event('input',{{bubbles:true}}))}})()");g.wait_for_timeout(1500);g.evaluate(f"_m.vai({q})");g.wait_for_timeout(3000)
        r.append(g.evaluate("(()=>{const m=_m,t=performance.now();let k=0;const gl=m.R.getContext(),u=new Uint8Array(4);while(k<4){m.R.shadowMap.needsUpdate=false;m.R.render(m.mostraS||m.sc,m.C);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,u);k++}return [Math.round((performance.now()-t)/4),m.info().triangles,m.info().calls]})()") if g.evaluate("!!(_m.mostraS||_m.sc)") else g.evaluate("new Promise(ok=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t>7000?ok([Math.round((performance.now()-t)/n),_m.info().triangles,_m.info().calls]):requestAnimationFrame(f)};requestAnimationFrame(f)})"))
      print(n,'apertura',round(t,1),'ms/fotogramma, triangoli, chiamate:',r,E);b.close();S.kill();time.sleep(.5)
