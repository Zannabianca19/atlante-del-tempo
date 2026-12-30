import subprocess,time,sys
from PIL import Image
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8149','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
n=0;L=[];Q=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for vp in [(900,560)]:
      g=b.new_page(viewport={'width':vp[0],'height':vp[1]});g.set_default_timeout(90000)
      g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.on('console',lambda m:print(m.text[:300]) if m.type=='error' else None)
      g.goto('http://127.0.0.1:8149/mantova/');g.wait_for_function('window._m')
      def sh():
        global n;f=f'/tmp/s{n}.png';g.screenshot(path=f);L.append(f);n+=1
      for q in Q:
        g.evaluate("([k,e])=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}));const s=_m.minori.segretiL.find(s=>s[0]===k);_m.vai(s[2],s[3]+.5,s[2]+3,s[3])}",q);g.wait_for_timeout(1500);g.click('#pas-segr .gua',force=True);g.wait_for_timeout(3000);sh()
      for w,(x,z,cx,cz,d) in enumerate([(56,-216,30,-218,30),(88,-226,70,-222,66),(150,-280,135,-268,138),(247,-386,262,-412,285)]):
        g.evaluate("([x,z,a,b])=>{const r=document.getElementById('yr');r.value=4;r.dispatchEvent(new Event('input',{bubbles:true}));_m.vai(x,z,a,b);_m.minori.proc.porta()}",[x,z,cx,cz]);g.wait_for_timeout(700);g.evaluate("d=>_m.minori.proc.metti(d)",d);g.wait_for_timeout(1500);sh()
      print(vp,g.evaluate("[document.documentElement.scrollWidth,document.getElementById('psegreti').textContent,document.getElementById('pas-segr').hidden,localStorage.getItem('mantova-segreti')]"))
      g.close()
    b.close()
finally:S.kill()
for k in range(0,n-n%4,4):
  o=[Image.open(f).convert('RGB') for f in L[k:k+4]];w=o[0].width;h=o[0].height
  c=Image.new('RGB',(w*4,h) if w<h else (w*2,h*2))
  for i,q in enumerate(o):c.paste(q,(w*i,0) if w<h else (w*(i%2),h*(i//2)))
  c.save(f'/tmp/S{k//4}.png')
