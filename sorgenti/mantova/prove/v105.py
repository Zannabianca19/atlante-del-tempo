import os;os.makedirs('/tmp/prove',exist_ok=True);BASE_=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
from playwright.sync_api import sync_playwright
import subprocess,time,json,sys
S=subprocess.Popen(['python3','-m','http.server','8127','--bind','127.0.0.1','-d',BASE_],stdout=-3,stderr=-3);time.sleep(1)
CK="""(()=>{const o={};o.guide=[...Array(NPASS).keys()].map(k=>{_m.guida(k);const g=_m.g();if(!g)return'niente';let b=0,n=0,w=[];for(let i=1;i<g.p.length;i++){const a=g.p[i-1],c=g.p[i],l=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let d=0;d<l;d+=.5){n++;const x=a[0]+(c[0]-a[0])*d/l,z=a[1]+(c[1]-a[1])*d/l;if(_m.occ(x,z,.15)){b++;if(b%4==1)w.push([Math.round(x),Math.round(z)])}}}return[n,b,w.slice(0,12)]});return o})()"""
CK=CK.replace("NPASS",str(len(json.load(open(BASE_+"/mantova/passeggiate.json")))))
LU="""(()=>{const r=[];LUOGHI.forEach((l,i)=>r.push([l[0],l[1],l[2],l[3],l[4]]));return r})()"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info'])
    for n,k in[q for q in(('pc',dict(viewport={'width':1280,'height':800})),('tel',dict(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=1))) if len(sys.argv)<2 or q[0]==sys.argv[1]]:
      g=b.new_context(**k).new_page();g.set_default_timeout(170000);E=[];g.on('pageerror',lambda e:E.append('ERR '+str(e)[:300]));g.on('console',lambda m:E.append(m.type+' '+m.text[:300]) if m.type in('error','warning') else None);X=[];g.on('request',lambda r:X.append(r.url) if '127.0.0.1' not in r.url and not r.url.startswith(('blob','data')) else None);B=[0];g.on('response',lambda r:B.__setitem__(0,B[0]+int(r.headers.get('content-length',0))))
      t=time.time();g.goto('http://127.0.0.1:8127/mantova/');g.wait_for_function('window._m');print(n,'pronta in',round(time.time()-t,1),'s, scaricati MB',round(B[0]/1e6,1));g.wait_for_timeout(9000)
      print(g.evaluate("[_m.info().triangles,_m.info().calls,_m.R.info.memory.geometries,_m.R.info.memory.textures,Math.round(performance.memory.usedJSHeapSize/1e6),document.documentElement.scrollWidth,_m.H,_m.A]"));g.screenshot(path=f'/tmp/prove/q_{n}0.png')
      g.evaluate("_m.vai(268,-425,300,-460)");g.wait_for_timeout(9000);print('piedi',g.evaluate("[_m.info().triangles,_m.info().calls]"));g.screenshot(path=f'/tmp/prove/q_{n}1.png')
      if n=='pc':
        print(json.dumps(g.evaluate(CK)));g.wait_for_timeout(5000);g.screenshot(path='/tmp/prove/q_pc2.png')
      print('errori',E[:8],'esterni',X[:5])
finally:S.kill()
