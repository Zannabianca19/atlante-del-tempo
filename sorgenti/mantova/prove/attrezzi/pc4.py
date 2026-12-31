import subprocess,time,sys
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8151','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
J='''async a=>{const m=_m,w=n=>new Promise(r=>setTimeout(r,n)),r=document.getElementById('yr');r.value=a[0];r.dispatchEvent(new Event('input',{bubbles:true}));await w(4000);m.vai(...a.slice(1));await w(9000);
let S=m.minori.find(g=>g.parent);while(S.parent)S=S.parent;const n={},own=THREE.Mesh.prototype;const R=m.R,rd=R.render,rb=R.renderBufferDirect;let tot=[];R.renderBufferDirect=function(c,s,g,mt,o,gr){let q=o;while(q.parent&&q.parent!==S)q=q.parent;const k=(mt.isMeshDepthMaterial?'OMBRA ':'')+S.children.indexOf(q)+' ch'+q.children.length+' '+JSON.stringify(q.userData).slice(0,50)+' '+(o.isInstancedMesh?'I':'')+o.geometry.type.slice(0,8);n[k]=(n[k]||0)+1;return rb.apply(R,arguments)};R.render=function(s,c){rd.call(R,s,c);tot.push([R.info.render.calls,R.info.render.triangles/1000|0])};await w(3000);R.render=rd;R.renderBufferDirect=rb;const f=tot.length;return [f,tot.slice(0,6),Object.entries(n).sort((a,b)=>b[1]-a[1]).slice(0,16).map(([k,v])=>k+' = '+(v/f).toFixed(0))]}'''
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':390,'height':844});g.set_default_timeout(90000);g.on('pageerror',lambda e:print('ERR',e));g.goto('http://127.0.0.1:8151/mantova/');g.wait_for_function('window._m')
    for v in eval(sys.argv[1]):
      r=g.evaluate(J,v);g.screenshot(path='/tmp/pc4-%d.png'%v[1]);print(v,r[0],r[1]);print('\n'.join(r[2]))
    b.close()
finally:S.kill()
