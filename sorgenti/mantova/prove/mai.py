# mai.py [foto.png]: progetti mai costruiti: attivare e togliere deve lasciare la citta' identica; pannello sul telefono senza scorrimento orizzontale
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
B=os.path.abspath(__file__+'/../../../..');S=subprocess.Popen(['python3','-m','http.server','8155','--bind','127.0.0.1','-d',B],stdout=-3,stderr=-3);time.sleep(.6);E=[]
F="""()=>{const sc=_m.minori[0].parent;let h=0,n=0;const f=a=>{for(let i=0;i<a.length;i+=7){h=(h*31+Math.round(a[i]*50))|0;n++}};sc.traverse(o=>{let p=o;while(p){if(p.userData&&p.userData.carta)return;p=p.parent}if(!o.isMesh||o.isInstancedMesh)return;const a=o.geometry.attributes.position;if(!a||a.count<800)return;f(a.array);if(o.geometry.index)f(o.geometry.index.array)});let c=0;for(let x=570;x<730;x+=3)for(let z=500;z<750;z+=3)c+=_m.occ(x,z,.2)?1:0;return[h,n,c]}"""
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':390,'height':780});g.set_default_timeout(90000);g.on('pageerror',lambda e:E.append(str(e)));g.goto('http://127.0.0.1:8155/mantova/');g.wait_for_function('window._m');g.wait_for_timeout(2500)
    a=g.evaluate(F);r=[]
    for i in range(g.evaluate('_m.minori.mai.PR.length')):
      g.evaluate(f'_m.minori.mai.mostra({i})');b=g.evaluate(F);g.evaluate('_m.minori.mai.mostra(-1)');c=g.evaluate(F);r.append([i,b[2],c==a])
    g.click('#mai-b');g.wait_for_timeout(400);w=g.evaluate("[document.documentElement.scrollWidth,document.getElementById('mai').scrollWidth,document.getElementById('mai').clientWidth]")
    if len(sys.argv)>1:g.screenshot(path=sys.argv[1])
    g.click('#mai article button');g.wait_for_timeout(1800)
    if len(sys.argv)>1:g.screenshot(path=sys.argv[1].replace('.png','2.png'))
    g.evaluate("()=>{const r=document.getElementById('yr');r.value=4;r.dispatchEvent(new Event('input',{bubbles:true}))}");g.wait_for_timeout(1500);h=g.evaluate("document.getElementById('mai-c').hidden")
    print('prima',a,'progetti [n, celle occupate, citta tornata uguale]',r,'larghezze',w,'tolto cambiando epoca',h,'errori',E)
finally:S.kill()
