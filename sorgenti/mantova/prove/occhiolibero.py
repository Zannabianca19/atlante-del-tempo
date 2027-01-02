# occhiolibero.py &            tiene aperta la mappa (un browser solo: spegnere occhiod.py)
# occhiolibero.py foto.png [-r] [-n] "epoca:x,z,guardax,guardaz" "epoca:x,y,z,guardax,guarday,guardaz" "?epoca:x,z,gx,gz:u,v;u,v"
#   "=()=>espressione" = valuta nella pagina (_m, _s)
#   4 numeri = a piedi; 6 numeri = camera libera (y dal terreno di quel punto); "?" = che cosa c'e' in quei punti della vista (u,v da 0 a 1); -r ricarica la mappa dopo monta.py; -n di notte
import sys,os,time,json,io,base64,subprocess
J='/tmp/ol.job';E='/tmp/ol.res'
if len(sys.argv)>1:
    if os.system("pgrep -f 'occhiolibero.p[y]$' >/dev/null"):
        subprocess.Popen('setsid nohup python3 '+os.path.abspath(__file__)+' >/tmp/ol.log 2>&1 &',shell=True);time.sleep(1)
    if os.path.exists(E):os.remove(E)
    json.dump(sys.argv[1:],open(J+'.t','w'));os.rename(J+'.t',J);t=time.time()
    while not os.path.exists(E):
        time.sleep(.2)
        if time.time()-t>580:sys.exit('nessuna risposta')
    time.sleep(.1);print(open(E).read());sys.exit()
from PIL import Image
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
S=subprocess.Popen(['python3','-m','http.server','8161','--bind','127.0.0.1','-d',R],stdout=-3,stderr=-3);time.sleep(.6)
RAY=r"""([P])=>{const C=_m.C;C.updateMatrixWorld();const out=[];for(const[a,b]of P){const R=new THREE.Raycaster();R.setFromCamera({x:a*2-1,y:1-b*2},C);R.far=600;R.layers.enableAll();const L=[];_s.traverseVisible(m=>{if(!m.isMesh)return;try{R.intersectObject(m,false,L)}catch(e){}});L.sort((x,y)=>x.distance-y.distance);out.push([a,b].join()+' -> '+L.slice(0,4).map(h=>{const g=h.object.geometry,k=g.attributes.color,m=Array.isArray(h.object.material)?h.object.material[h.face.materialIndex]:h.object.material;let o=h.object,y='';while(o){if(o.userData&&o.userData.y!==undefined)y+=' y'+o.userData.y+'-'+(o.userData.f||'');o=o.parent}return h.point.toArray().map(x=>x.toFixed(1)).join(',')+' quota '+(h.point.y-_m.HT(h.point.x,h.point.z)).toFixed(1)+' d'+h.distance.toFixed(1)+(h.object.isInstancedMesh?' inst':'')+' '+(m.name||'')+' '+(m.color?m.color.getHexString():'')+(m.map?' tela':'')+(k?' c'+[k.getX(h.face.a),k.getY(h.face.a),k.getZ(h.face.a)].map(x=>(+x).toFixed(2)).join('/'):'')+y}).join('\n     '))}return out.join('\n')}"""
def apri(g,c):
    g.goto('http://127.0.0.1:8161/mantova/?'+str(time.time()));g.wait_for_function('window._m',timeout=200000)
    g.add_style_tag(content='#passi>*,header,#tools,#time,#scx,#sco,#labs,#card{visibility:hidden!important}')
    g.evaluate("()=>{const o=_m.R.render.bind(_m.R);window._r=o;_m.R.render=(s,c)=>{if(s.isScene&&s.children.length>20)window._s=s;return o(s,c)}}");c['e']=None;c['n']=False
try:
  with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':832,'height':518});g.set_default_timeout(200000);O=[];g.context.new_cdp_session(g).send('Network.setCacheDisabled',{'cacheDisabled':True});g.on('pageerror',lambda e:O.append('ERR '+str(e)[:400]));g.on('console',lambda m:m.type=='error' and O.append('CON '+m.text[:300]));c={};apri(g,c)
    while 1:
      if not os.path.exists(J):g.wait_for_timeout(150);continue
      a=json.load(open(J));os.remove(J);f=a.pop(0);I=[];t0=time.time()
      try:
        if '-r' in a:a.remove('-r');apri(g,c)
        n='-n' in a
        if n:a.remove('-n')
        if n!=c['n']:
          g.evaluate("k=>_m.setLuce(k)",'notte' if n else 'giorno');c['n']=n;g.wait_for_timeout(3500)
        for v in a:
          if v[0]=='=':O.append(str(g.evaluate(v[1:])));continue
          q=v[0]=='?';v=v.lstrip('?').split(':');e=v[0];n=[float(x) for x in v[1].split(',')]
          if e!=c['e']:
            g.evaluate("e=>{const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))}",e);g.wait_for_timeout(4500);c['e']=e
          if len(n)==4:g.evaluate("v=>_m.vai(...v)",n)
          else:g.evaluate("v=>_m.vai(v[0],v[2],v[3],v[5])",n)
          g.wait_for_timeout(1700)
          if q:O.append(v[1]+'\n'+g.evaluate(RAY,[[list(map(float,k.split(','))) for k in v[2].split(';')]]));continue
          if len(n)==4:u=g.evaluate("new Promise(ok=>{let n=0;const f=()=>{n++;if(n>4)ok(_m.R.domElement.toDataURL('image/jpeg',.9));else requestAnimationFrame(f)};requestAnimationFrame(f)})")
          else:u=g.evaluate("q=>{const s=window._s,C=_m.C,Y=_m.HT(q[0],q[2]),Z=_m.HT(q[3],q[5]);_m.minori.oriz&&_m.minori.oriz.tutte&&_m.minori.oriz.tutte();C.position.set(q[0],Y+q[1],q[2]);C.lookAt(q[3],Z+q[4],q[5]);C.updateMatrixWorld();window._r(s,C);return _m.R.domElement.toDataURL('image/jpeg',.9)}",n)
          I.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'))
        if I:
          w,h=I[0].size;k=1 if len(I)==1 else 2;M=Image.new('RGB',(k*w,h*((len(I)+k-1)//k)))
          for i,x in enumerate(I):M.paste(x,(i%k*w,i//k*h))
          M.save(f)
      except Exception as e:O.append('ECCEZIONE '+str(e)[:600])
      open(E+'.t','w').write('\n'.join(O)+f'\n{len(I)} viste, {time.time()-t0:.0f} s');os.rename(E+'.t',E);O.clear()
finally:S.kill()
