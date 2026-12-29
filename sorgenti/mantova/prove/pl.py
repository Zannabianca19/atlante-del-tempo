import os;os.makedirs('/tmp/prove',exist_ok=True);BASE_=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
from playwright.sync_api import sync_playwright
import subprocess,time
from PIL import Image
S=subprocess.Popen(['python3','-m','http.server','8127','--bind','127.0.0.1','-d',BASE_],stdout=-3,stderr=-3);time.sleep(1);E=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page();g.set_default_timeout(90000);g.on('pageerror',lambda e:E.append(str(e)));g.goto('http://127.0.0.1:8127/mantova/');g.wait_for_function('window._m');g.wait_for_timeout(2500);L=[]
    g.evaluate("[...document.getElementById('labs').children].find(e=>e.textContent.includes('Poma')).click()");g.wait_for_timeout(5000);g.screenshot(path='l0.png')
    g.evaluate("document.getElementById('vai').click()");g.wait_for_timeout(5000);g.screenshot(path='l1.png');print(g.evaluate("[_m.C.position.x,_m.C.position.z,document.documentElement.scrollWidth]"))
    for y in(0,3,7,8):
        g.evaluate(f"(()=>{{const r=document.getElementById('yr');r.value={y};r.dispatchEvent(new Event('input',{{bubbles:true}}));r.dispatchEvent(new Event('change',{{bubbles:true}}))}})()");g.wait_for_timeout(3500);print(y,g.evaluate("[_m.minori.poma.GO.visible,document.getElementById('labs')&&[...document.getElementById('labs').children].length]"))
        if y==7:g.screenshot(path='l2.png')
    print(E);b.close()
    c=Image.new('RGB',(1190,844))
    for i in range(3):c.paste(Image.open(f'l{i}.png').convert('RGB'),(i*397,0))
    c.save('mm.png')
finally:S.kill()
