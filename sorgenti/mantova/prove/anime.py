# anime.py: fotografa un locale per ogni particolarita' (0-13). fotografa gli interni dei locali e prova la porta. Uso: python3 prove/locali.py 32 33 ...
import subprocess,time,sys
from PIL import Image
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8151','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
V=[int(a) for a in sys.argv[1:]] or list(range(14))
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':900,'height':560});g.set_default_timeout(90000)
    g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    g.goto('http://127.0.0.1:8151/mantova/');g.wait_for_function('window._m')
    for i,v in enumerate(V):
      r=g.evaluate("v=>{const l=_m.minori.loc.filter(l=>l.an===v)[1];if(!l)return 0;_m.vai(l.x+l.nx*2.2,l.z+l.nz*2.2,l.x,l.z);window._l=l;return [l.v,_m.minori.loc.filter(l=>l.an===v).length]}",v);g.wait_for_timeout(1500)
      t=g.evaluate("document.getElementById('entraloc').hidden?'':document.getElementById('entraloc').textContent");print(v,r,t)
      if t:g.evaluate("document.getElementById('entraloc').click()")
      else:g.evaluate("_m.minori.entraLoc(_l.v,_l)")
      g.wait_for_timeout(1500);g.evaluate("document.getElementById('card').style.visibility='hidden'");g.screenshot(path=f'/tmp/L{i}.png');g.evaluate("document.getElementById('card').style.visibility=''");g.evaluate("document.getElementById('esci').click()");g.wait_for_timeout(500);print('  fuori:',g.evaluate("document.getElementById('passi').hidden"))
    b.close()
finally:S.kill()
n=len(V);o=Image.new('RGB',(1500,467*((n+1)//2)))
for i in range(n):o.paste(Image.open(f'/tmp/L{i}.png').convert('RGB').resize((750,467)),(750*(i%2),467*(i//2)))
o.save('/tmp/f.png')
