# peso.py: quanto pesa la scena (chiamate di disegno, triangoli, texture) su telefono e computer. Uso: python3 prove/peso.py
import subprocess,time,json
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8149','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
J='''async a=>{const m=_m,w=n=>new Promise(r=>setTimeout(r,n)),r=document.getElementById('yr');r.value=a[0];r.dispatchEvent(new Event('input',{bubbles:true}));await w(3500);if(a.length>1){m.vai(...a.slice(1));await w(4500)}const i=m.R.info;i.autoReset=false;i.reset();await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));const n=i.render.frame,o={chiamate:i.render.calls,tri:i.render.triangles};await new Promise(q=>requestAnimationFrame(q));i.autoReset=true;return JSON.stringify({chiamate:o.chiamate,ktri:Math.round(o.tri/1000),geo:i.memory.geometries,tex:i.memory.textures})}'''
try:
  with sync_playwright() as p:
    for nome,vp in(('telefono',{'width':390,'height':844}),('computer',{'width':1280,'height':720})):
      b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport=vp);g.set_default_timeout(90000);t=time.time();g.goto('http://127.0.0.1:8149/mantova/');g.wait_for_function('window._m');print(nome,'apertura',round(time.time()-t,1),'s')
      for v in([8],[8,96,-245,104,-200],[8,262,-392,300,-470],[7,262,-392,300,-470],[4,262,-392,300,-470],[1,96,-245,104,-200]):print('  ',v,g.evaluate(J,v))
      b.close()
finally:S.kill()
