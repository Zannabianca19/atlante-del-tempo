# buchi.py: cerca le case a cui manca un muro nelle epoche passate (lati 'mio' senza una facciata davanti). Uso: python3 prove/buchi.py
import subprocess,time,sys
from playwright.sync_api import sync_playwright
JS=r'''(async()=>{const m=_m,T=THREE,S=m.minori.find(g=>g.parent).parent,Y=[1115,1190,1328,1474,1535,1630,1770,1866],out=[];const yr=document.getElementById('yr');
for(let e=0;e<8;e++){yr.value=e;yr.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,3500));S.updateMatrixWorld(true);const y=Y[e];
const vis=[];S.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry||!o.geometry.attributes.position)return;for(let p=o;p;p=p.parent)if(!p.visible||p.scale&&p.scale.y<.01)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();vis.push(o)});
const R=new T.Raycaster();R.far=5;let tot=0,man=[];for(const b of m.EDI){const g=m.GRP.find(g=>g.y===b.y&&g.q===b.q);if(!g||!g.on||b.q===1||b.q===3)continue;for(const r of b.r)for(let i=0;i<r.length;i++){const A=[r[i][0]/10,r[i][1]/10],c=r[(i+1)%r.length],E=[c[0]/10,c[1]/10];if(!m.mio(A,E))continue;const l=Math.hypot(E[0]-A[0],E[1]-A[1]);if(l<1.5)continue;tot++;const nx=(E[1]-A[1])/l,nz=-(E[0]-A[0])/l,mx=(A[0]+E[0])/2,mz=(A[1]+E[1])/2;let ok=false;for(const h of[1.2,4.7]){R.set(new T.Vector3(mx+nx*3,b.b/10+h,mz+nz*3),new T.Vector3(-nx,0,-nz));for(const o of vis){const hh=[];const bs=o.geometry.boundingSphere;if(!R.ray.intersectsSphere(bs.clone().applyMatrix4(o.matrixWorld)))continue;try{o.raycast(R,hh)}catch(_){ }if(hh.length){ok=true;break}}if(ok)break}if(!ok)man.push([Math.round(mx),Math.round(mz),+l.toFixed(1),b.y,b.q||0,b.t])}}
out.push(y+' lati '+tot+' vuoti '+man.length+' '+JSON.stringify(man))}return out.join('\n')})()
'''
S=subprocess.Popen(['python3','-m','http.server','8144','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.goto('http://127.0.0.1:8144/mantova/');g.wait_for_function('window._m',timeout=90000)
    print(g.evaluate(JS));b.close()
finally:S.kill()
