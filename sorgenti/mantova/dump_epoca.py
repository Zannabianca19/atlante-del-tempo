# piante degli edifici presenti nel 1535 nel modello, senza le case aggiunte -> piante1535.json (serve a case_antiche.py)
# uso: python3 dump_epoca.py (dalla cartella sorgenti/mantova)
from playwright.sync_api import sync_playwright
import subprocess,time,json
S=subprocess.Popen(['python3','-m','http.server','8128','--bind','127.0.0.1','-d','../..'],stdout=-3,stderr=-3);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_context(viewport={'width':1100,'height':700}).new_page();g.set_default_timeout(60000);g.on('console',lambda m:print(m.text[:300]) if m.type=='error' else None);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.route('**/case_antiche.json',lambda r:r.abort())
    g.goto('http://127.0.0.1:8128/mantova/');g.wait_for_function('window._m')
    d=g.evaluate("(()=>{const m=_m,q=v=>Math.round(v*10)/10,R=r=>r.map(a=>a.map(p=>[q(p[0]),q(p[1])]));return {po:m.PO.filter(o=>o.y<=1535&&!(o.f<=1535)).map(o=>({r:R(o.r),h:q(o.h),y:o.y,f:o.f||0})),oggi:m.PO.filter(o=>o.y<=2026&&!(o.f<=2026)).map(o=>R(o.r)),vie:m.VIE.map(e=>({n:e.n,l:e.l})),pt:m.PT.map(R),ri:R([m.RI])[0],ct:R([m.CT])[0],tu:m.TUTTE.map(v=>R([v])[0]),ac:m.AC.map(R)}})()")
    json.dump(d,open('piante1535.json','w'));print({k:len(v) for k,v in d.items()})
finally:S.kill()
