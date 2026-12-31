# antichi.py: porte e interni del passato (pezzi/294b)
import subprocess,time,sys
from PIL import Image
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8152','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
V=[('m_'+k,e) for k,e in [('fornaio',5),('sarto',4),('calzolaio',5),('falegname',4),('armaiolo',3),('orafo',5),('barbiere',5),('candele',4),('pittore',5),('liutaio',5),('lana',4),('berrette',4),('scrivano',5),('povera',5),('ricca',5)]] or [('cervetta',4),('costa',5),('mercante',4),('taverna',5),('stampa',3),('tintoria',4),('pesca',4)]
if len(sys.argv)>1:V=[v for v in V if v[0] in sys.argv[1:]]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':900,'height':560});g.set_default_timeout(90000)
    g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    g.goto('http://127.0.0.1:8152/mantova/');g.wait_for_function('window._m');n=0;print(g.evaluate('JSON.stringify([_m.minori.mestieri,_m.minori.portA.length])'))
    for v,e in V:
      J="([v,e,d])=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}));const l=_m.minori.portA.find(l=>l.v===v);_m.vai(l.x+l.nx*d+(d>5?1.5:0),l.z+l.nz*d,l.x,l.z)}"
      g.evaluate(J,[v,e,8]);g.wait_for_timeout(2500);g.screenshot(path=f'/tmp/L{n}.png');n+=1
      g.evaluate(J,[v,e,2.4]);g.wait_for_timeout(1200);print(v,g.evaluate("document.getElementById('entraloc').hidden?'NIENTE PORTA':document.getElementById('entraloc').textContent"))
      g.evaluate("document.getElementById('entraloc').click()");g.wait_for_timeout(1500);g.evaluate("document.getElementById('shut').click()");g.wait_for_timeout(300);g.screenshot(path=f'/tmp/L{n}.png');n+=1;g.evaluate("document.getElementById('esci').click()");g.wait_for_timeout(400)
    b.close()
finally:S.kill()
o=Image.new('RGB',(1500,310*((n+2)//3)))
for i in range(n):o.paste(Image.open(f'/tmp/L{i}.png').convert('RGB').resize((500,310)),(500*(i%3),310*(i//3)))
o.save('/tmp/f.png')
