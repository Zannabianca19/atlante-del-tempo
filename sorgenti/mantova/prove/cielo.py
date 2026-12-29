# prova di tutti i cieli e tutte le stagioni, in ogni epoca: nessun materiale deve dare errori di shader (sparirebbe). Uso: python3 cielo.py [foto.png]
import os,sys,subprocess,time,io,base64
from playwright.sync_api import sync_playwright
from PIL import Image
D=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..');S=subprocess.Popen(['python3','-m','http.server','8143','--bind','127.0.0.1','-d',D],stdout=-3,stderr=-3);time.sleep(.6);E=[];R=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':520,'height':320} if len(sys.argv)>1 else {'width':260,'height':160});g.set_default_timeout(120000)
    g.on('pageerror',lambda e:E.append('pagina '+str(e)[:300]));g.on('console',lambda m:E.append(m.text[:260]+" ... "+"".join(x for x in m.text.split("\n") if "ERROR" in x)[:300]) if m.type=='error' else None)
    g.goto('http://127.0.0.1:8143/mantova/');g.wait_for_function('window._m')
    for e,m,l in((8,'sereno','giorno'),(8,'sereno','tramonto'),(8,'pioggia','notte'),(5,'neve','giorno'),(3,'nebbia','tramonto'),(7,'sereno','notte'),(0,'pioggia','giorno')):
        g.evaluate(f"(()=>{{const r=document.getElementById('yr');r.value={e};r.dispatchEvent(new Event('input',{{bubbles:true}}));_m.setMeteo('{m}',{'true' if e==3 else 'false'});_m.setLuce('{l}')}})()");g.wait_for_timeout(700)
        for v in('60,-190,110,-225','300,-400,340,-470','-372,-520,-425,-420'):
            g.evaluate(f'_m.vai({v})');g.wait_for_timeout(150);n=len(E)
            u=g.evaluate("new Promise(ok=>{let n=0;const f=()=>{if(++n>1)ok(_m.R.domElement.toDataURL('image/jpeg',.85));else requestAnimationFrame(f)};requestAnimationFrame(f)})");R.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'))
        print(e,m,l,'errori',len(E),flush=True)
    b.close()
finally:S.kill()
if len(sys.argv)>1:
    I=Image.new('RGB',(4*480,295*((len(R)+3)//4)))
    for i,x in enumerate(R):I.paste(x.resize((480,295)),(i%4*480,i//4*295))
    I.save(sys.argv[1])
print('ERRORI',E[:4]) if E else print('CIELI OK');sys.exit(1 if E else 0)
