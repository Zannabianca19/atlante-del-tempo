// Mappa del mondo del "Viaggio nel tempo". LUOGO[i] = [x, y, nome] nel disegno 1000x480 (vedi mappa.py), oppure 0.
// Testi in due lingue qui dentro: non servono coppie in en_ui.py.
{
const EN=document.documentElement.lang==='en',BASE=EN?'../':'';
const T=EN?{in:'Zoom in',out:'Zoom out',w:'Whole world',play:'▶ Play the centuries',stop:'❚❚ Stop',all:'All of history',n:(a,b)=>`${a} places, ${b} entries. Tap a point.`,no:k=>k?` ${k} ${k===1?'entry has':'entries have'} no single place.`:'',close:'Close',more:'and nearby',map:'Map of the places'}
:{in:'Ingrandisci',out:'Riduci',w:'Tutto il mondo',play:'▶ Scorri i secoli',stop:'❚❚ Ferma',all:'Tutta la storia',n:(a,b)=>`${a} luoghi, ${b} voci. Tocca un punto.`,no:k=>k?` ${k} ${k===1?'voce non ha':'voci non hanno'} un luogo solo.`:'',close:'Chiudi',more:'e dintorni',map:'Mappa dei luoghi'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// miniatura di una voce: se non c'è o non si carica resta il colore del tema
window.mini=(i,big)=>`<span class="th" style="--c:var(--${EVALL[i][4]})">${MINI[i]?`<img src="${BASE}img/t/${VSL[i]}.webp" alt="" loading="lazy" decoding="async" width="400" height="300" onerror="this.remove()">`:''}</span>`;
const B=document.getElementById('mapw'),C=document.getElementById('mapt');
B.setAttribute('role','group');B.setAttribute('aria-label',T.map);
B.innerHTML=`<img src="${BASE}img/mappa.svg" alt="" width="1000" height="480"><canvas></canvas><div id="pts"></div><div class="mapb"><button id="mz1" aria-label="${T.in}">+</button><button id="mz0" aria-label="${T.out}">−</button><button id="mzw" aria-label="${T.w}">⤢</button></div><div class="mcard" id="mcard" hidden></div>`;
C.innerHTML=`<button id="mplay" aria-pressed="false">${T.play}</button><button id="mall" aria-pressed="false">${T.all}</button><span id="mn"></span>`;
const img=B.firstChild,cv=B.querySelector('canvas'),P=document.getElementById('pts'),K=document.getElementById('mcard');
const css=getComputedStyle(document.documentElement),COL={};for(const k of 'SAPTY')COL[k]=css.getPropertyValue('--'+k).trim();
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let v={x:500,y:215,k:1},idx=[],until=1e9,cl=[],raf=0,all=false;
const W=()=>B.clientWidth,H=()=>B.clientHeight,k0=()=>W()<700?W()/1000:Math.max(W()/1000,H()/480);
function clamp(o){const m=k0();o.k=Math.min(Math.max(o.k,m),14);const hw=W()/2/o.k,hh=H()/2/o.k;o.x=Math.min(Math.max(o.x,hw),1000-hw);o.y=2*hh>=480?235:Math.min(Math.max(o.y,hh),480-hh);return o}
const px=q=>[(q[0]-v.x)*v.k+W()/2,(q[1]-v.y)*v.k+H()/2];
// il nome del gruppo è quello del luogo con più voci
const nome=c=>{const n={};let b='';for(const i of c.i){const k=LUOGO[i][2];n[k]=(n[k]||0)+1;if(!b||n[k]>n[b])b=k}return b};
function draw(){
 clamp(v);const w=W(),h=H(),[ox,oy]=px([0,0]);
 img.style.width=1000*v.k+'px';img.style.height=480*v.k+'px';img.style.transform=`translate(${ox}px,${oy}px)`;
 // tracce delle epoche precedenti
 const d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.globalAlpha=.45;
 const now=new Set(idx);LUOGO.forEach((q,i)=>{if(!q||now.has(i)||EVALL[i][0]>=until)return;const [x,y]=px(q);if(x<0||y<0||x>w||y>h)return;g.fillStyle=COL[EVALL[i][4]];g.beginPath();g.arc(x,y,2.2,0,7);g.fill()});
 // punti dell'epoca scelta, riuniti quando si toccano
 cl=[];for(const i of idx){const q=LUOGO[i];if(!q)continue;const [x,y]=px(q);let c=cl.find(c=>Math.hypot(c.x-x,c.y-y)<26);c?c.i.push(i):cl.push({x,y,i:[i]})}
 cl=cl.filter(c=>c.x>-20&&c.y>-20&&c.x<w+20&&c.y<h+20);
 const boxes=cl.map(c=>[c.x-13,c.y-13,c.x+13,c.y+13]);boxes.push(w<700?[w-160,h-60,w,h]:[w-64,0,w,160]);
 const free=b=>b[0]>2&&b[2]<w-2&&boxes.every(o=>b[2]<o[0]||b[0]>o[2]||b[3]<o[1]||b[1]>o[3]);
 P.innerHTML=cl.map((c,n)=>{const m=c.i.length,r=m>1?Math.min(24+m*1.2,38):15,ls=[...new Set(c.i.map(i=>EVALL[i][4]))],nm=nome(c);
  const bg=ls.length>1?`conic-gradient(${ls.map((l,j)=>`${COL[l]} ${j/ls.length*360}deg ${(j+1)/ls.length*360}deg`).join(',')})`:COL[ls[0]];
  const tw=nm.length*7.3+8,R=[c.x+r/2+3,c.y-9,c.x+r/2+3+tw,c.y+9],L=[c.x-r/2-3-tw,c.y-9,c.x-r/2-3,c.y+9];let s='';if(free(R)){boxes.push(R);s='r'}else if(free(L)){boxes.push(L);s='l'}
  return `<button class="pt" data-n="${n}" style="left:${c.x.toFixed(1)}px;top:${c.y.toFixed(1)}px;--r:${r}px;--c:${bg};--c0:${COL[ls[0]]}" aria-label="${esc(nm)}: ${m}"><i>${m>1?`<u>${m}</u>`:''}</i>${s?`<span class="${s}">${esc(nm)}</span>`:''}</button>`}).join('');
}
const ask=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)};
function fly(o){clamp(o);cancelAnimationFrame(raf);if(still()){v=o;draw();return}
 const a={...v},t0=performance.now(),st=t=>{const z=Math.min(1,(t-t0)/650),e=z<.5?4*z**3:1-((-2*z+2)**3)/2;v={x:a.x+(o.x-a.x)*e,y:a.y+(o.y-a.y)*e,k:a.k*(o.k/a.k)**e};draw();if(z<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
function fit(){const q=idx.map(i=>LUOGO[i]).filter(Boolean);if(!q.length||all)return fly({x:500,y:215,k:0});
 const xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
 fly({x:(a+b)/2,y:(c+d)/2,k:Math.min((W()-(W()<700?70:110))/Math.max(b-a,60),(H()-90)/Math.max(d-c,40),5)})}
function info(){const q=idx.filter(i=>LUOGO[i]);document.getElementById('mn').textContent=T.n(new Set(q.map(i=>LUOGO[i][2])).size,q.length)+T.no(idx.length-q.length)}
let first=true;
window.mappaMostra=(ids,fine)=>{idx=ids;until=fine;all=false;document.getElementById('mall').setAttribute('aria-pressed',false);K.hidden=true;info();if(first){first=false;v.k=k0();fit();return}fit()};
function card(c){const names=[...new Set(c.i.map(i=>LUOGO[i][2]))];const L=[...c.i].sort((a,b)=>EVALL[a][0]-EVALL[b][0]);
 K.innerHTML=`<header><h4>${esc(nome(c))}${names.length>1?' '+T.more:''}</h4><button aria-label="${T.close}">×</button></header>`+L.map(i=>`<a href="voce/${VSL[i]}.html" style="--c:var(--${EVALL[i][4]})">${mini(i)}<span><small>${esc(EVALL[i][2])}${names.length>1?' · '+esc(LUOGO[i][2]):''}</small><b>${esc(EVALL[i][3])}</b></span></a>`).join('');K.hidden=false;K.scrollTop=0;K.querySelector('button').onclick=()=>{K.hidden=true;P.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))}}
let moved=false;
P.addEventListener('click',e=>{const b=e.target.closest('.pt');if(!b||moved)return;P.querySelectorAll('.on').forEach(o=>o.classList.remove('on'));b.classList.add('on');stop();card(cl[+b.dataset.n])});
const zoom=(f,cx=W()/2,cy=H()/2)=>{const k=Math.min(Math.max(v.k*f,k0()),14),X=v.x+(cx-W()/2)/v.k,Y=v.y+(cy-H()/2)/v.k;return{k,x:X-(cx-W()/2)/k,y:Y-(cy-H()/2)/k}};
document.getElementById('mz1').onclick=()=>fly(zoom(1.8));document.getElementById('mz0').onclick=()=>fly(zoom(1/1.8));document.getElementById('mzw').onclick=()=>fly({x:500,y:215,k:0});
document.getElementById('mall').onclick=e=>{stop();if(all){window.vtShow(window.vtCur());return}all=true;e.target.setAttribute('aria-pressed',true);idx=EVALL.map((_,i)=>i);until=1e9;K.hidden=true;info();fit()};
// trascinare e pizzicare
const D=new Map();let s=null;
B.addEventListener('pointerdown',e=>{if(e.target.closest('.mcard,.mapb'))return;D.set(e.pointerId,[e.clientX,e.clientY]);moved=false;s={v:{...v},p:[...D.values()]};cancelAnimationFrame(raf)});
B.addEventListener('pointermove',e=>{if(!D.has(e.pointerId)||!s)return;D.set(e.pointerId,[e.clientX,e.clientY]);const p=[...D.values()];
 if(p.length>1&&s.p.length>1){const d=q=>Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])||1,r=B.getBoundingClientRect(),cx=(s.p[0][0]+s.p[1][0])/2-r.left,cy=(s.p[0][1]+s.p[1][1])/2-r.top;moved=true;v={...s.v};v=clamp(zoom(d(p)/d(s.p),cx,cy));ask();return}
 const dx=p[0][0]-s.p[0][0],dy=p[0][1]-s.p[0][1];if(!moved&&Math.hypot(dx,dy)>6){moved=true;B.classList.add('drag');try{B.setPointerCapture(e.pointerId)}catch(_){}}
 if(moved){v=clamp({k:s.v.k,x:s.v.x-dx/s.v.k,y:s.v.y-dy/s.v.k});ask()}});
const up=e=>{D.delete(e.pointerId);if(D.size)s={v:{...v},p:[...D.values()]};else{s=null;B.classList.remove('drag');setTimeout(()=>{moved=false},0)}};
B.addEventListener('pointerup',up);B.addEventListener('pointercancel',up);
B.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const r=B.getBoundingClientRect();v=clamp(zoom(Math.exp(-e.deltaY*.004),e.clientX-r.left,e.clientY-r.top));ask()},{passive:false});
// scorrere i secoli da soli
let tm=0;const pl=document.getElementById('mplay');
function stop(){clearInterval(tm);tm=0;pl.textContent=T.play;pl.setAttribute('aria-pressed',false)}
pl.onclick=()=>{if(tm)return stop();pl.textContent=T.stop;pl.setAttribute('aria-pressed',true);const last=TAPPE.length-1;window.vtShow(window.vtCur()>=last?0:window.vtCur()+1);tm=setInterval(()=>{if(window.vtCur()>=last)return stop();window.vtShow(window.vtCur()+1)},3200)};
window.mappaFerma=stop;
let lw=0;const mro=new ResizeObserver(()=>{if(!W())return;if(W()!==lw){lw=W();fit()}else ask()});mro.observe(B);
}
