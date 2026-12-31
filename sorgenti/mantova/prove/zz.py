import subprocess,time,sys
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8152','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':200,'height':150});g.set_default_timeout(90000);g.goto('http://127.0.0.1:8152/mantova/');g.wait_for_function('window._m')
    for a in sys.argv[1:]:
      e,js=a.split(':',1)
      g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",e);g.wait_for_timeout(2500);print(g.evaluate("()=>{"+js+"}"))
finally:S.kill()
