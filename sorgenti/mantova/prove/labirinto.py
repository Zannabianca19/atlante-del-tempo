# risolve il labirinto e lo percorre col controllo delle pareti
import subprocess,time
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8142','--bind','127.0.0.1','-d',__import__('os').path.abspath(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../../..')],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':390,'height':700});E=[];g.on('pageerror',lambda e:E.append(str(e)));g.goto('http://127.0.0.1:8142/mantova/');g.wait_for_function('window._m',timeout=90000)
    g.evaluate("(()=>{const r=document.getElementById('yr');r.value=5;r.dispatchEvent(new Event('input',{bubbles:true}))})()");g.wait_for_timeout(1500)
    print(g.evaluate("""()=>{const L=_m.minori.lab,N=L.N,ok=(a,b)=>L.ap.has(Math.min(a,b)*4096+Math.max(a,b)),f=c=>[L.X0+(Math.floor(c/N)+.5)*L.P,L.Z0+(c%N+.5)*L.P],s=(N-1)*N+19,t=19*N+19,rad=c=>Math.max(Math.abs(Math.floor(c/N)-19),Math.abs(c%N-19))<=3,pr=new Map([[s,-1]]),q=[s];while(q.length){const c=q.shift(),i=Math.floor(c/N),j=c%N;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,z=j+b,d=x*N+z;if(x<0||z<0||x>=N||z>=N||pr.has(d)||!(ok(c,d)||rad(c)&&rad(d)))continue;pr.set(d,c);q.push(d)}}let c=t,n=0,bl=0;while(c!==s){const p=pr.get(c),A=f(c),B=f(p);for(let k=0;k<5;k++)if(_m.occ(A[0]+(B[0]-A[0])*k/5,A[1]+(B[1]-A[1])*k/5,.5))bl++;c=p;n++}return{raggiunte:pr.size,di:N*N,passiMin:n*L.P+' m',bloccati:bl,muri:L.muri,totale:N*N*L.P}}"""));
    g.evaluate("_m.vai(-797,1481.5,-797,1500)");g.wait_for_timeout(2500);print(g.evaluate("document.getElementById('pas-via').textContent"),E);b.close()
finally:S.kill()
