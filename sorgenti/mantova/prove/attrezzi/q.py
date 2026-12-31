import subprocess,time,sys
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8144','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1280,'height':800});g.goto('http://127.0.0.1:8144/mantova/');g.wait_for_function('window._m',timeout=90000)
    print(g.evaluate(open('/tmp/q.js').read()));b.close()
finally:S.kill()
