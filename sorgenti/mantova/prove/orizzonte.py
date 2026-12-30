# orizzonte.py [n] [seme] [epoche...]: in n punti a caso delle vie, per ogni epoca, disegna la stessa vista con e senza gli oggetti nascosti dall'orizzonte delle case e conta i punti diversi. Devono essere zero o quasi.
import subprocess,time,sys,json,random
from playwright.sync_api import sync_playwright
n=int(sys.argv[1]) if len(sys.argv)>1 else 12;random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 1);EP=[int(x) for x in sys.argv[3:]] or [8]
V=json.load(open('/home/claude/atlante-del-tempo/mantova/vie.json'));P=[]
for v in V:
    for l in v['l']:
        for i in range(0,len(l)-3,2):
            a=(l[i]/10,l[i+1]/10);b=(l[i+2]/10,l[i+3]/10)
            if abs(a[0])<620 and -800<a[1]<1000 and abs(a[0]-b[0])+abs(a[1]-b[1])>8:P.append((a,b,v['n']))
J='''async a=>{const m=_m,w=n=>new Promise(r=>setTimeout(r,n)),mi=m.minori;const g0=mi.nGiu||0;m.vai(a[0],a[1],a[2],a[3]);await w(400);for(let i=0;i<90&&(mi.nGiu||0)<=g0;i++)await w(300);await w(1200);
let S=mi.find(g=>g.parent);while(S.parent)S=S.parent;const R=m.R,C=m.C,W=480,H=300,gl=R.getContext(),T=THREE,rt=new T.WebGLRenderTarget(W,H),as=C.aspect;C.aspect=W/H;C.updateProjectionMatrix();const p1=new Uint8Array(W*H*4),p2=new Uint8Array(W*H*4),au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const L=mi.oriz.l(),Z=[];R.setRenderTarget(rt);const out=[];
for(let k=0;k<4;k++){const r0=C.rotation.y;C.rotation.order='YXZ';C.rotation.y=r0+k*Math.PI/2;C.updateMatrixWorld();R.render(S,C);R.readRenderTargetPixels(rt,0,0,W,H,p1);const H0=L.filter(e=>e.h);for(const e of H0){Z.push([e,e.h]);e.o.layers.mask=e.h}R.render(S,C);R.readRenderTargetPixels(rt,0,0,W,H,p2);for(const e of H0)e.o.layers.mask=-2147483648;let d=0;for(let i=0;i<p1.length;i+=4)if(Math.abs(p1[i]-p2[i])+Math.abs(p1[i+1]-p2[i+1])+Math.abs(p1[i+2]-p2[i+2])>24)d++;out.push(d);C.rotation.y=r0}
R.setRenderTarget(null);rt.dispose();C.aspect=as;C.updateProjectionMatrix();R.shadowMap.autoUpdate=au;return [out,mi.nascosti]}'''
S=subprocess.Popen(['python3','-m','http.server','8153','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':390,'height':600});g.set_default_timeout(120000);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://127.0.0.1:8153/mantova/');g.wait_for_function('window._m');g.wait_for_timeout(5000);tot=0;male=0
    for e in EP:
      g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",e);g.wait_for_timeout(2500)
      for a,c,v in random.sample(P,n):
        o,ns=g.evaluate(J,[a[0],a[1],c[0],c[1]]);tot+=4;x=max(o);male+=sum(d>60 for d in o)
        if x>20:print(e,v,[round(a[0]),round(a[1]),round(c[0]),round(c[1])],'punti diversi',o,'nascosti',ns[:2],flush=True)
    print('viste',tot,'con piu di 60 punti diversi su 144000:',male);b.close()
finally:S.kill()
