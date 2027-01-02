# ab.py cartellaA cartellaB [giri]: confronta l'apertura di due versioni della mappa a turno, stesse condizioni (secondi totali e secondi di calcolo)
import subprocess,sys,time,statistics as st
from playwright.sync_api import sync_playwright
D=sys.argv[1:3];n=int(sys.argv[3]) if len(sys.argv)>3 else 3;R=[[],[]]
S=[subprocess.Popen(['python3','-m','http.server',str(8171+i),'--bind','127.0.0.1','-d',d],stdout=-3,stderr=-3) for i,d in enumerate(D)];time.sleep(.8)
try:
  with sync_playwright() as p:
    for k in range(n):
      for i in ((0,1) if k%2==0 else (1,0)):
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':300,'height':200});g.set_default_timeout(200000);c=g.context.new_cdp_session(g);c.send('Performance.enable');t=time.time();g.goto(f'http://127.0.0.1:{8171+i}/mantova/');g.wait_for_function('!document.getElementById("wait")');t=time.time()-t;g.wait_for_function('window._m')
        m={x['name']:x['value'] for x in c.send('Performance.getMetrics')['metrics']};R[i].append((t,m['ScriptDuration'],m['JSHeapUsedSize']/1e6));print('AB'[i],'totale %.1f calcolo %.1f memoria %.0f MB'%R[i][-1],flush=True);b.close()
  for i in(0,1):print('AB'[i],'mediana totale %.1f calcolo %.1f'%(st.median(x[0] for x in R[i]),st.median(x[1] for x in R[i])))
finally:[s.kill() for s in S]
