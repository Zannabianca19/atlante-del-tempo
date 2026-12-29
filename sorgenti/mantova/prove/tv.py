import os;os.makedirs('/tmp/prove',exist_ok=True);BASE_=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
from playwright.sync_api import sync_playwright
import subprocess,time
S=subprocess.Popen(['python3','-m','http.server','8127','--bind','127.0.0.1','-d',BASE_],stdout=-3,stderr=-3);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for dim in((390,844),(1280,800)):
      g=b.new_context(viewport={'width':dim[0],'height':dim[1]}).new_page();g.set_default_timeout(200000);E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]));R=[];g.on('response',lambda r:R.append((r.status,r.url.split('mantova/')[1])) if 'voce/' in r.url else None)
      g.goto('http://127.0.0.1:8127/mantova/');g.wait_for_function('window._m');g.wait_for_timeout(3000)
      ST="(()=>{const a=_m.au();return [_m.parla(),a&&a.dataset.v,a&&!a.paused,a&&+a.currentTime.toFixed(1),a&&a.duration]})()"
      g.evaluate("(()=>{const b=document.createElement('button');b.id='zz';b.style.cssText='position:fixed;left:0;top:0;z-index:99999;width:60px;height:60px';b.onclick=()=>{_m.leggiV('Prova. Testo.',false,'castello');_m.leggiV('x',true,'duomo')};document.body.append(b)})()")
      g.click('#zz');g.wait_for_timeout(5000);print('castello',g.evaluate(ST))
      g.evaluate("_m.au().currentTime=_m.au().duration-1");g.wait_for_timeout(5000);print('poi duomo',g.evaluate(ST))
      g.evaluate("_m.zitto()");print('zitto',g.evaluate(ST))
      print('inesistente',g.evaluate("(()=>{VOCI.finto=['x',3];_m.leggiV('Uno. Due.',false,'finto')})()"));g.wait_for_timeout(2500);print(g.evaluate("[_m.detta()&&_m.detta().constructor.name,_m.parla()]"))
      g.evaluate("_m.zitto()");g.evaluate("document.getElementById('zz').remove()")
      i=g.evaluate("LUOGHI.findIndex(l=>l[0]==='castello')");g.evaluate("_m.guida(1)");g.wait_for_timeout(8000);print('guida',g.evaluate(ST),g.evaluate("_m.g().att"),g.inner_text('#ps-v'),g.evaluate("[document.documentElement.scrollWidth,document.querySelector('#gvoce').textContent]"))
      print('errori',E,R)
finally:S.kill()
