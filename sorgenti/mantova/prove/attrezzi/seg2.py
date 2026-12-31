import subprocess,time,sys
from PIL import Image
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8149','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
n=0;L=[];Q=[('chiodi',4)]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for vp in [(900,560)]:
      g=b.new_page(viewport={'width':vp[0],'height':vp[1]});g.set_default_timeout(90000)
      g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.on('console',lambda m:print(m.text[:300]) if m.type=='error' else None)
      g.goto('http://127.0.0.1:8149/mantova/');g.wait_for_function('window._m')
      def sh():
        global n;f=f'/tmp/s{n}.png';g.screenshot(path=f);L.append(f);n+=1
      for i,(k,e) in enumerate(Q):
        g.evaluate("([k,e])=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}));const s=_m.minori.segretiL.find(s=>s[0]===k);const L=_m.minori.segretiL;[...document.querySelectorAll('#tacc-l article')];document.getElementById('psegreti').click();document.querySelectorAll('#tacc-l button')[L.indexOf(s)].click()}",[k,e]);g.wait_for_timeout(2600);sh();g.evaluate("k=>{const s=_m.minori.segretiL.find(s=>s[0]===k);_m.vai(s[2],s[3]+.4,s[2]+2,s[3])}",k);g.wait_for_timeout(1500);g.evaluate("document.querySelector('#pas-segr .gua').click()");g.wait_for_timeout(2500);sh();print(k,g.evaluate("k=>{const s=_m.minori.segretiL.find(s=>s[0]===k);return [s[2],s[3],Math.hypot(_m.C.position.x-s[2],_m.C.position.z-s[3])|0,document.getElementById('pas-via').textContent]}",k))
      print(vp,g.evaluate("[document.documentElement.scrollWidth,document.getElementById('psegreti').textContent,document.getElementById('pas-segr').hidden,localStorage.getItem('mantova-segreti')]"))
      g.close()
    b.close()
finally:S.kill()
W=900;o=Image.new('RGB',(1800,560*((n+1)//2)))
for k in range(n):o.paste(Image.open(L[k]).convert('RGB'),(900*(k%2),560*(k//2)))
o.save('/tmp/f.png')
