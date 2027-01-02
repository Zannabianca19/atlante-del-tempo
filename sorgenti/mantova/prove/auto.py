# auto.py : banco di prova per le auto di oggi (pezzi/150, AU), senza aprire la mappa; immagine in /tmp/au.png
import re,sys,subprocess
from playwright.sync_api import sync_playwright
R='/home/claude/atlante-del-tempo/';s=open(R+'sorgenti/mantova/pezzi/150-binari.js').read()
a=s.index("const unisci=l=>{const v=[]");b=s.index("furgone:(()=>",a);code=s[a:b]+"};"
code=code.replace("new T.ExtrudeGeometry(sago(p)","new T.ExtrudeGeometry(null")
js=f"""()=>{{const small=false,T=THREE,col=c=>new T.Color(c).convertSRGBToLinear();{code}
const R=new T.WebGLRenderer({{antialias:true,preserveDrawingBuffer:true}});R.setSize(1500,1000);R.outputEncoding=T.sRGBEncoding;document.body.innerHTML='';document.body.append(R.domElement);const S=new T.Scene();S.background=new T.Color('#9db4c8').convertSRGBToLinear();S.add(new T.HemisphereLight('#cfe2ff','#8a8070',.85));const l=new T.DirectionalLight('#fff4e0',1.0);l.position.set(5,8,6);S.add(l);
const g=new T.Mesh(new T.PlaneGeometry(60,60).rotateX(-Math.PI/2),new T.MeshLambertMaterial({{color:'#777'}}));S.add(g);let n=[];['auto','util','alta'].forEach((k,i)=>[0,1].forEach(q=>{{const C=[['#2f4f7c','#e9eae8','#8c2a28'],['#e9eae8','#3a3f46','#c3c7c9']][q][i];let t=0;MOD[k].forEach((p,j)=>{{const e=unisci(p);t+=e.attributes.position.count/3;const m=new T.Mesh(e,new (j==2?T.MeshBasicMaterial:T.MeshLambertMaterial)({{vertexColors:true,color:j?'#fff':col(C)}}));m.position.set(i*5.2-5.2,0,q*4.2-1);m.rotation.y=q?Math.PI-.6:-.5;S.add(m)}});n.push(k+' '+t)}}));
const C=new T.PerspectiveCamera(32,1.5,.1,100);C.position.set(0,3.2,17);C.lookAt(0,.6,0);R.render(S,C);return n.join()}}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1500,'height':1000})
  g.goto('about:blank');g.add_script_tag(path=R+'mantova/lib/three.min.js');print(g.evaluate(js));g.screenshot(path='/tmp/au.png');b.close()
