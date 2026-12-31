import subprocess,time
from PIL import Image
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8151','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6);L=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':900,'height':560});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.goto('http://127.0.0.1:8151/mantova/');g.wait_for_function('window._m')
    def era(e):g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",e)
    def sh():
      f=f'/tmp/d{len(L)}.png';g.screenshot(path=f);L.append(f)
    era(7);g.evaluate("()=>{const q=_m.minori.ocheC;_m.vai(q[0],q[1],_m.minori.oche().x,_m.minori.oche().z)}");g.wait_for_timeout(1500);g.evaluate("()=>{const p=_m.minori.oche(),q=_m.minori.ocheC;_m.vai(q[0]+(p.x-q[0])*.45,q[1]+(p.z-q[1])*.45,p.x,p.z)}");g.wait_for_timeout(1200);sh()
    era(4);g.evaluate("_m.setLuce('notte')");g.evaluate("_m.vai(-366,-121.6,-376,-127)");g.wait_for_timeout(5000);sh();g.wait_for_timeout(2500);sh()
    era(5);g.evaluate("_m.setLuce('giorno')");g.wait_for_timeout(1500);g.evaluate("k=>{document.getElementById('psegreti').click();const L=_m.minori.segretiL,s=L.find(s=>s[0]===k);document.querySelectorAll('#tacc-l button')[L.indexOf(s)].click()}",'diavolo');g.wait_for_timeout(2500);g.evaluate("k=>{const s=_m.minori.segretiL.find(s=>s[0]===k);_m.vai(s[2],s[3],s[2],s[3]-3)}",'diavolo');g.wait_for_timeout(1500);g.evaluate("document.querySelector('#pas-segr .gua').click()");g.wait_for_timeout(2500);sh();print(g.evaluate("document.getElementById('psegreti').textContent"));b.close()
finally:S.kill()
o=Image.new('RGB',(1800,1120))
for i,f in enumerate(L):o.paste(Image.open(f).convert('RGB'),(900*(i%2),560*(i//2)))
o.save('/tmp/f.png')
