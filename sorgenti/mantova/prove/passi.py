# passi.py: controlla in fretta i soli percorsi guidati
import subprocess,time,json,os
from playwright.sync_api import sync_playwright
B=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..');S=subprocess.Popen(['python3','-m','http.server','8151','--bind','127.0.0.1','-d',B],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':200,'height':150});g.set_default_timeout(90000);g.goto('http://127.0.0.1:8151/mantova/');g.wait_for_function('window._m')
    for k in range(len(json.load(open(B+'/mantova/passeggiate.json')))):print(k,g.evaluate("(k=>{_m.guida(k);const g=_m.g(),w=[];for(let i=1;i<g.p.length;i++){const a=g.p[i-1],c=g.p[i],l=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let d=0;d<l;d+=.5){const x=a[0]+(c[0]-a[0])*d/l,z=a[1]+(c[1]-a[1])*d/l;if(_m.occ(x,z,.15))w.push([Math.round(x),Math.round(z)])}}return[w.length,w.filter((_,i)=>i%6===0).slice(0,14)]})("+str(k)+")"))
finally:S.kill()
