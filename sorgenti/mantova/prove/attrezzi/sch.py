import subprocess,time
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8157','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1000,'height':620});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://127.0.0.1:8157/mantova/#pietole');g.wait_for_function('window._m');g.wait_for_timeout(2500)
    print(g.evaluate("(()=>{const l=[...document.querySelectorAll('button,li,a')].filter(e=>/forte di pietole/i.test(e.textContent));if(l[0])l[0].click();return l.length})()"));g.wait_for_timeout(6000);g.screenshot(path='/tmp/a.png');print(g.evaluate("document.getElementById('ct').textContent"));g.evaluate("document.getElementById('vai').click()");g.wait_for_timeout(6000);g.screenshot(path='/tmp/b.png');b.close()
finally:S.kill()
from PIL import Image
o=Image.new('RGB',(2000,620));o.paste(Image.open('/tmp/a.png').convert('RGB'),(0,0));o.paste(Image.open('/tmp/b.png').convert('RGB'),(1000,0));o.save('/tmp/f.png')
