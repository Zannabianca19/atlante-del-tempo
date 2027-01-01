# oggetti e quote attorno alla Rotonda
import subprocess,time,sys
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8157','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':300,'height':200});g.set_default_timeout(100000);g.goto('http://127.0.0.1:8157/mantova/');g.wait_for_function('window._m')
    print(g.evaluate(sys.argv[1]))
finally:S.kill()
