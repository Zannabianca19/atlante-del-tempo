# uguali.py salva|confronta : impronta di tutti gli oggetti della scena. Prima di una modifica di velocita' "salva", dopo "confronta": devono essere identici (2 o 3 oggetti cambiano sempre)
# secondo argomento: un'altra cartella del progetto (per esempio un worktree della versione online)
import subprocess,time,sys,json,collections
D=sys.argv[2] if len(sys.argv)>2 else '/home/claude/atlante-del-tempo'
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8161','--bind','127.0.0.1','-d',D],stdout=-3,stderr=-3);time.sleep(.6)
J="""()=>{for(let i=0;i<9000&&_m.minori.unisci&&_m.minori.unisci();i++);const h=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let x=2166136261;for(let i=0;i<u.length;i++){x^=u[i];x=Math.imul(x,16777619)}return(x>>>0).toString(36)},r=[];let s=null;const o=_m.R.render;let p=_m.G[0];while(p.parent)p=p.parent;p.traverse(o=>{if(!o.geometry)return;const g=o.geometry,q=[o.type,o.isInstancedMesh?o.count+h(o.instanceMatrix.array):'',g.index?h(g.index.array):''];for(const k in g.attributes)q.push(k+h(g.attributes[k].array));r.push(q.join('|'))});return r}"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':300,'height':200});g.set_default_timeout(200000);g.on('pageerror',lambda e:print('ERR',e));t=time.time();g.goto('http://127.0.0.1:8161/mantova/');g.wait_for_function('window._m');print('apertura %.1f s'%(time.time()-t));r=g.evaluate(J);b.close()
finally:S.kill()
if sys.argv[1]=='salva':json.dump(r,open('/tmp/uguali.json','w'));print(len(r),'oggetti')
else:
  a=collections.Counter(json.load(open('/tmp/uguali.json')));c=collections.Counter(r);d=a-c;e=c-a;print(len(r),'oggetti; mancano',sum(d.values()),'nuovi',sum(e.values()));[print(' -',k[:160]) for k in list(d)[:6]];[print(' +',k[:160]) for k in list(e)[:6]]
  pos=lambda k:[x for x in k.split('|') if x.startswith('position')][0];pe={pos(k) for k in e};[print(' perso',k[:200]) for k in d if pos(k) not in pe]
  pd={pos(k) for k in d};[print(' nuovo',k[:200]) for k in e if pos(k) not in pd]
