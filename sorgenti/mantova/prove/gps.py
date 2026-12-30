# gps.py: prova "Seguimi" su un telefono finto (390x844) con posizione e bussola simulate. Uso: python3 prove/gps.py
import subprocess,time
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8147','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
P=lambda x,z:{'latitude':45.1565-z/111200,'longitude':10.7935+x/78500,'accuracy':8}
B='''h=>{const a=(360-h)%360;for(let i=0;i<40;i++)window.dispatchEvent(Object.assign(new DeviceOrientationEvent('deviceorientationabsolute',{alpha:a,beta:75,gamma:0,absolute:true})))}'''
ST="(()=>{const s=_m.minori.gpsStato(),p=_m.C.position;return JSON.stringify({x:+p.x.toFixed(1),z:+p.z.toFixed(1),on:s.on,pausa:s.pausa,dir:_m.C.getWorldDirection(new THREE.Vector3()).toArray().map(v=>+v.toFixed(2)),t:document.getElementById('gps').innerText})})()"
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,geolocation=P(9000,9000),permissions=['geolocation']);g=c.new_page();g.set_default_timeout(60000)
    g.on('pageerror',lambda e:print('ERRORE',str(e)[:400]));g.on('console',lambda m:print(m.type,m.text[:300]) if m.type=='error' else None)
    g.goto('http://127.0.0.1:8147/mantova/');g.wait_for_function('window._m')
    g.wait_for_timeout(1500);g.screenshot(path='/tmp/g0.png');g.evaluate("document.getElementById('segui').click()");g.wait_for_timeout(500);g.screenshot(path='/tmp/g1.png');g.evaluate("document.querySelector('#gpsm .si').click()");g.wait_for_function("/lontano/.test(document.getElementById('gpsm').innerText)",timeout=30000);print('lontano:',g.evaluate("document.getElementById('gpsm').innerText"))
    g.evaluate("document.querySelectorAll('#gpsm button')[1].click()");c.set_geolocation(P(262,-392));g.evaluate("document.getElementById('segui').click()");g.wait_for_timeout(6000);print(g.evaluate("(()=>{const e=new DeviceOrientationEvent('deviceorientationabsolute',{alpha:10,beta:75,gamma:0,absolute:true});return [e.alpha,e.beta,e.type,'ondeviceorientationabsolute' in window,JSON.stringify(_m.minori.gpsStato())].join()})()"));g.evaluate(B,0);g.wait_for_timeout(300);print(g.evaluate('JSON.stringify(_m.minori.gpsStato())'));g.wait_for_timeout(4000);g.evaluate(B,0);g.wait_for_timeout(1500);print('nord',g.evaluate(ST));g.screenshot(path='/tmp/g2.png')
    g.evaluate(B,90);g.wait_for_timeout(1500);g.evaluate(B,90);g.wait_for_timeout(2500);print('est',g.evaluate(ST))
    for k in range(1,5):c.set_geolocation(P(262-k*4,-392+k*6));g.wait_for_timeout(2500)
    print('dopo 29 m',g.evaluate(ST))
    c.set_geolocation(P(196,-300));g.wait_for_timeout(9000);print('dentro una casa',g.evaluate(ST),g.evaluate("_m.occ(_m.C.position.x,_m.C.position.z,.4)"))
    g.evaluate("document.querySelector('#pepoca').click()");g.evaluate("document.querySelector('#pas-e [data-e=\"3\"]').click()");c.set_geolocation(P(240,-350));g.wait_for_timeout(8000);print('1474',g.evaluate(ST));g.screenshot(path='/tmp/g3.png')
    g.evaluate("document.getElementById('psegui').click()");g.wait_for_timeout(500);print('spento',g.evaluate(ST));b.close()
finally:S.kill()
