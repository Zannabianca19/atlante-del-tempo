import os;os.makedirs('/tmp/prove',exist_ok=True);BASE_=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
# demone: tiene aperta la mappa, la ricarica solo se i file cambiano; lavori in /tmp/oc/*.job
import io,base64,subprocess,time,json,os,glob,math
from playwright.sync_api import sync_playwright
from PIL import Image
D=BASE_;os.makedirs('/tmp/oc',exist_ok=True)
S=subprocess.Popen(['python3','-m','http.server','8140','--bind','127.0.0.1','-d',D],stdout=-3,stderr=-3);time.sleep(.6)
F=[D+'/mantova/'+f for f in('mappa.js','dati.js','index.html','case_antiche.json','edifici.json','passeggiate.json')]
with sync_playwright() as p:
  b=None;ver=None;er=None;E=[]
  def apri():
    global g,b,er
    if b:b.close()
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport=dict(zip(('width','height'),map(int,os.environ.get('OCC','832x518').split('x')))));g.set_default_timeout(90000);E.clear();g.on('pageerror',lambda e:E.append(str(e)[:300]));g.on('console',lambda m:E.append(m.text[:600]) if m.type=='error' else None)
    g.goto('http://127.0.0.1:8140/mantova/');g.wait_for_function('window._m',timeout=120000);g.add_style_tag(content='#passi>*,header,#tools,#time,#scx,#sco,#labs,#card{visibility:hidden!important}');er=None
  while True:
    J=sorted(glob.glob('/tmp/oc/*.job'))
    if not J:time.sleep(.15);continue
    q=json.load(open(J[0]));os.remove(J[0]);t=time.time();R=[];MS=[]
    try:
      m=[os.path.getmtime(f) for f in F]
      if m!=ver:ver=None;apri();ver=m
      ta=time.time()-t;V=q['v']
      # giro 8 = la Mantova di oggi: cinque vie rifatte dalle foto (si possono cambiare)
      if V[0]=='--giro' and len(V)>1 and V[1]=='8':V=['8:-366,103.5,-345,121','8:316,-63,350,-43','8:366,-129.5,412,-106','8:408,-109,430,-99.5','8:-32,-196.5,20,-223','8:-229,198,-160,233']
      elif V[0]=='--giro':V=[f'{e}#{k}' for e in (range(8) if len(V)<2 else map(int,V[1])) for k in range(5)]
      for v in V:
        e,a=v.split('#') if '#' in v else v.split(':');e=int(e)
        if e!=er:
          g.evaluate("(e=>{if(document.body.classList.contains('pas'))document.getElementById('pesci').click();const r=document.getElementById('yr');r.value=e;r.dispatchEvent(new Event('input',{bubbles:true}))})("+str(e)+")");er=e;g.wait_for_timeout(2600)
        if '#' in v:
          if g.evaluate(f"(()=>{{_m.minori.vaiA({a});const c=_m.C.position;return _m.occ(c.x,c.z,.5)}})()"):E.append(v+' dentro un muro')
        elif a.count(',')==3:g.evaluate(f"_m.vai({a})")
        else:
          a=a.split(',')
          if g.evaluate("document.body.classList.contains('pas')"):g.evaluate("document.getElementById('pesci').click()");g.wait_for_timeout(1700)
          g.evaluate(f"(()=>{{const e=document.getElementById('pesci');if(document.body.classList.contains('pas'))e.click();_m.C.position.set({a[0]},{a[1]},{a[2]});_m.O.target.set({a[3]},0,{a[4]});_m.O.update()}})()")
        ms,u=g.evaluate("new Promise(ok=>{let n=0;const t=performance.now(),f=()=>{n++;const d=performance.now()-t;if((n>3&&d>500)||d>8000)ok([Math.round(d/n),_m.R.domElement.toDataURL('image/jpeg',.9)]);else requestAnimationFrame(f)};requestAnimationFrame(f)})")
        MS.append(ms);R.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'))
      c=5 if len(R)>8 else 2;w=380 if c==5 else 750;h=int(w*560/900);I=Image.new('RGB',(c*w,h*math.ceil(len(R)/c)))
      for i,x in enumerate(R):I.paste(x.resize((w,h)),(i%c*w,i//c*h))
      I.save(q['o']);r=f'{len(R)} viste, apertura {ta:.0f} s, totale {time.time()-t:.0f} s, ms per fotogramma {MS[:8]}, errori {E[:5]}'
    except Exception as x:r=f'FALLITO {str(x)[:300]} errori {E[:5]}';ver=None
    open(q['r'],'w').write(r)
