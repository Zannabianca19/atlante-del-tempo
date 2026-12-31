# film.py file  scatta una schermata per ogni riga: "epoca | javascript | secondi di attesa" -> /tmp/f.png. Per scene che si muovono (metti la scena al punto giusto con il javascript)
import subprocess,time,sys,os
from PIL import Image
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8151','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6);L=[]
W,H=map(int,os.environ.get('OCC','900x560').split('x'))
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':W,'height':H});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.on('console',lambda m:print(m.text[:300]) if m.type=='error' else None)
    g.goto('http://127.0.0.1:8151/mantova/');g.wait_for_function('window._m');er=None;os.environ.get('UI') or g.add_style_tag(content='#passi>*,header,#tools,#time,#card{visibility:hidden!important}')
    for l in open(sys.argv[1]).read().strip().split('\n'):
      e,js,w=[x.strip() for x in l.split(' | ')]
      if e!=er:g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",int(e));g.wait_for_timeout(2600);er=e
      r=g.evaluate("()=>{"+js+"}");g.wait_for_timeout(int(float(w)*1000));f=f'/tmp/d{len(L)}.png';g.screenshot(path=f);L.append(f)
      if r is not None:print(r)
    b.close()
finally:S.kill()
o=Image.new('RGB',(2*W,H*((len(L)+1)//2)))
for i,f in enumerate(L):o.paste(Image.open(f).convert('RGB'),(W*(i%2),H*(i//2)))
o.save('/tmp/f.png')
