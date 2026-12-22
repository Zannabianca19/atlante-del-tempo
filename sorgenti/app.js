{
const DOC='https://claude.ai/artifact/JDcLJRC67oojRRnjmNW1Tu';
const TAB={r:DOC+'#c31e6f6c-d91d',a:DOC+'#dd2ac2c1-1021',c:DOC+'#30a6998e-891a'};
const LANES=[['S','Storia e potere'],['A','Arte e architettura'],['P','Idee, fedi e parole'],['T','Scienza e tecnica']];
const LN=Object.fromEntries(LANES);
const AREAS=[['eu','Europa'],['mo','Medio Oriente'],['af','Africa'],['as','Asia'],['am','Americhe'],['mn','Mondo e Oceania']];
const CAP=[[-3.3e6,-3500,'Le origini'],[-3500,-800,'Le prime civiltà'],[-800,30,"L'età assiale e il mondo classico"],[30,1450,'Il millennio delle fedi'],[1450,1650,'Il mondo si allarga'],[1650,1815,'La ragione e le rivoluzioni'],[1815,1914,'Il secolo delle macchine e delle nazioni'],[1914,1991,'Il secolo breve'],[1991,2026,'Ciò che siamo oggi']];
const PERC=['Religioni','Miti','Filosofia','Musica','Scienza',"Come si guarda un'opera d'arte",'Letteratura',"L'Italia in breve",'Geografia','Le donne nella storia','La vita quotidiana','La lingua italiana','Architettura e città','Fotografia e cinema',"L'arte del mondo",'Denaro, commercio e crisi','La tecnica','Le idee politiche','La medicina','Il mondo islamico e gli Ottomani'];
const N=2026,K=150,f=y=>-Math.log(N+K-y),fi=u=>N+K-Math.exp(-u);
const U0=f(-3.4e6),U1=f(2032);
const E=EV.map((r,i)=>({i,s:r[0],e:r[1],q:r[2],t:r[3],l:r[4],ar:r[5].split(' '),a:r[6],d:r[7],m:(r[0]+r[1])/2}));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=y=>{y=Math.round(y);if(y<=-10000){const a=-y;return a>=1e6?(a/1e6).toLocaleString('it-IT',{maximumFractionDigits:1})+' milioni di anni fa':a.toLocaleString('it-IT')+' anni fa'}return y<0?(-y)+' a.C.':y<1000?y+' d.C.':String(y)};
const $=id=>document.getElementById(id);
const tl=$('tl'),lanesEl=$('lanes'),axis=$('axis'),eras=$('eras'),bg=$('bg');
let open1=false,v=[f(-13000),U1],sel=null,onL=new Set(LANES.map(x=>x[0])),onA=new Set(),q='';
try{const s=JSON.parse(localStorage.getItem('tl-filtri')||'null');if(s){onL=new Set(s.l);onA=new Set(s.a)}}catch(e){}
const save=()=>{try{localStorage.setItem('tl-filtri',JSON.stringify({l:[...onL],a:[...onA]}))}catch(e){}};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const pass=e=>onL.has(e.l)&&(!onA.size||e.ar.some(a=>onA.has(a)));
const hit=e=>!q||norm(e.t+' '+e.q+' '+e.a).includes(q);
const capOf=y=>Math.max(0,CAP.findIndex(c=>y<c[1])===-1?8:CAP.findIndex(c=>y<c[1]));
const cv=document.createElement('canvas').getContext('2d');
const tw=s=>{cv.font='13px Inter, system-ui, sans-serif';return cv.measureText(s).width};
function W(){return tl.clientWidth}
function X(y){return (f(y)-v[0])/(v[1]-v[0])*W()}
function where(d){const out=[];for(const p of d.split(/,\s*/)){const s=p.trim();let m;
 if(m=s.match(/^cap\.\s*([\d\s]+(?:e\s*\d+)?)/))for(const n of m[1].split(/\s*e\s*/).map(Number))out.push([`Capitolo ${n}`,CAP[n-1]?.[2]||'',TAB.r]);
 else if(m=s.match(/^perc\.\s*(\d+)(?:\s*e\s*(\d+))?/))for(const n of [m[1],m[2]].filter(Boolean).map(Number))out.push([`Percorso ${n}`,PERC[n-1]||'',TAB.r]);
 else if(/approfond/i.test(s))out.push(['Approfondimenti','voce di approfondimento',TAB.a]);}
 return out}
function draw(){
 const w=W(),narrow=w<600,R=narrow?3:4,RH=26,top=22,s=w/(v[1]-v[0]);
 const y0=fi(v[0]),y1=fi(v[1]);
 eras.innerHTML=CAP.map((c,i)=>{const a=Math.max(-2,X(c[0])),b=Math.min(w+2,X(c[1]));if(b<0||a>w)return'';const wd=b-a,lab=wd>tw(c[2])+40?`${i+1}. ${c[2]}`:wd>tw(c[2].split(' ').slice(-1)[0])+30?`${i+1}. ${c[2].split(' ').slice(-1)[0]}`:wd>22?String(i+1):'';return `<button class="era" data-c="${i}" style="left:${a}px;width:${wd}px" title="Capitolo ${i+1}: ${esc(c[2])}">${esc(lab)}</button>`}).join('');
 const MIN=narrow?96:118,acc=[];
 for(const L of [1e6,5e5,1e5,5e4,1e4,5000,2000,1000,500,200,100,50,20,10,5,1]){
  const lo=Math.max(y0,N+K-s*L/MIN);if(lo>y1)continue;let n=0;
  for(let y=Math.ceil(lo/L)*L;y<=y1&&n<300;y+=L,n++){if(y===0)continue;const x=X(y);if(x<30||x>w-30)continue;if(acc.every(t=>Math.abs(t[1]-x)>=MIN))acc.push([y,x])}}
 axis.innerHTML=acc.map(t=>`<span class="tick" style="left:${t[1]}px">${fmt(t[0])}</span>`).join('');
 bg.innerHTML=CAP.map((c,i)=>i%2?`<div class="shade" style="left:${X(c[0])}px;width:${X(c[1])-X(c[0])}px"></div>`:'').join('')+acc.map(t=>`<div class="grid" style="left:${t[1]}px"></div>`).join('');
 let html='';
 for(const [k,name] of LANES){
  if(!onL.has(k))continue;
  const ends=Array(R).fill(-1e9),items=[];
  const list=E.filter(e=>e.l===k&&pass(e)).sort((a,b)=>a.s-b.s);
  for(const e of list){
   const x0=X(e.s),x1=Math.max(X(e.e),x0+10);if(x1<-200||x0>w+10)continue;
   const lw=tw(e.t)+18,full=x1+Math.min(lw,narrow?150:260)+10;
   let r=ends.findIndex(z=>z<x0-2),lab=true;
   if(r<0){lab=false;r=R}else ends[r]=Math.max(full,x1+6);
   items.push({e,x0,x1,r,lab,lw:lab?Math.min(lw,narrow?150:260):0});
  }
  html+=`<div class="lane" style="height:${top+R*RH+20}px;--c:var(--${k})"><span class="lname">${esc(name)}</span>`+items.map(o=>{const e=o.e,bw=o.x1-o.x0;
   return `<button class="ev${sel===e.i?' sel':''}${hit(e)?'':' dim'}" data-i="${e.i}" style="left:${o.x0-(bw<=10?5:0)}px;top:${o.r===R?top+R*RH-4:top+o.r*RH}px;max-width:${bw+o.lw+4}px" title="${esc(e.q+' · '+e.t)}" aria-label="${esc(e.q+': '+e.t)}"><b style="width:${bw}px"></b>${o.lab?`<span>${esc(e.t)}</span>`:''}</button>`}).join('')+'</div>';
 }
 lanesEl.innerHTML=html||'<p class="empty" style="padding:20px">Nessun tema attivo: riaccendine uno qui sopra.</p>';
 list(y0,y1);
}
function list(y0,y1){
 const vis=E.filter(e=>pass(e)&&hit(e)&&e.e>=y0&&e.s<=y1);
 const c0=capOf(Math.max(y0,-3.2e6)),c1=capOf(Math.min(y1,2025));
 $('lt').textContent=c0===c1?`In questa finestra: capitolo ${c0+1}, ${CAP[c0][2]}`:'In questa finestra';
 $('ls').textContent=`${vis.length} ${vis.length===1?'data':'date'}, da ${fmt(Math.max(y0,-3.2e6))} a ${fmt(Math.min(y1,2026))}.`;
 const cut=open1?vis.length:12;$('vis').innerHTML=vis.length?vis.slice(0,cut).map(e=>row(e)).join(''):'<p class="empty">Nessuna data qui con i filtri scelti.</p>';
 let mb=$('vmore');if(!mb){mb=document.createElement('button');mb.id='vmore';mb.className='btn more1';mb.onclick=()=>{open1=!open1;draw();if(!open1)$('tlist').scrollIntoView({block:'start'})};$('vis').after(mb)}
 mb.hidden=vis.length<=12;mb.style.display=mb.hidden?'none':'';mb.textContent=document.documentElement.lang==='en'?(open1?'Show fewer':'Show all '+vis.length+' dates'):(open1?'Mostra meno':'Mostra tutte le '+vis.length+' date');
 $('hits').textContent=q?`${E.filter(e=>pass(e)&&hit(e)).length} risultati`:'';
}
const row=e=>`<button class="li${sel===e.i?' sel':''}" data-i="${e.i}" style="--c:var(--${e.l})"><span class="d">${esc(e.q.replace(/^circa /,'c. '))}</span><span class="t">${esc(e.t)}</span></button>`;
function card(){
 const c=$('card');c.parentNode.hidden=sel==null;
 if(sel==null){c.style.setProperty('--c','var(--ink)');c.innerHTML='<p class="when">Scegli una data</p><h2>Tocca un punto sulla linea del tempo o una voce dell\'elenco qui sotto.</h2><p class="meta">Le barre indicano periodi, i punti momenti precisi. I numeri sulla fascia in alto sono i capitoli del racconto: toccali per ingrandire su quell\'epoca.</p>';$('same').innerHTML='';return}
 const e=E[sel],w=where(e.d),ci=capOf(e.m);
 c.style.setProperty('--c',`var(--${e.l})`);
 c.innerHTML=`<p class="when">${esc(e.q)}</p><h2>${esc(e.t)}</h2><div class="meta"><span class="lab">${esc(LN[e.l])}</span><span>${esc(e.a)}</span><span>Epoca: capitolo ${ci+1}, ${esc(CAP[ci][2])}</span></div>
 ${window.VSL&&VSL[e.i]?`<a class="vlink" href="voce/${VSL[e.i]}.html">Leggi la voce completa →</a>`:''}<ul class="links">${w.map(x=>`<li><a href="${x[2]}" target="_blank" rel="noopener">${esc(x[0])}${x[1]?': '+esc(x[1]):''} ↗</a><small>${x[2]===TAB.a?'scheda Approfondimenti':'scheda Il racconto'}</small></li>`).join('')}<li><a href="${TAB.c}" target="_blank" rel="noopener">Cronologia generale ↗</a><small>tutte le date in tabella</small></li></ul>`;
 const fu=f(e.m),near=E.filter(o=>o.i!==e.i&&o.l!==e.l).map(o=>[o,Math.abs(f(o.m)-fu)]).filter(p=>p[1]<0.09).sort((a,b)=>a[1]-b[1]).slice(0,7).map(p=>p[0]).sort((a,b)=>a.s-b.s);
 $('same').innerHTML=near.length?near.map(row).join(''):'<p class="empty">Nella cronologia non ci sono altre date vicine.</p>';
}
let anim=0;
function go(a,b){
 const span=Math.max(b-a,.004),pad=(U1-U0)*.04;
 if(span>U1-U0+2*pad){a=U0-pad;b=U1+pad}else{if(a<U0-pad){b+=U0-pad-a;a=U0-pad}if(b>U1+pad){a-=b-U1-pad;b=U1+pad}}
 cancelAnimationFrame(anim);const s=[...v],t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?0:380;
 const st=t=>{const k=D?Math.min(1,(t-t0)/D):1,z=1-(1-k)**3;v=[s[0]+(a-s[0])*z,s[1]+(b-s[1])*z];draw();if(k<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st);
}
function set(a,b){const pad=(U1-U0)*.04;const sp=Math.min(Math.max(b-a,.004),U1-U0+2*pad);if(a<U0-pad){a=U0-pad;b=a+sp}if(b>U1+pad){b=U1+pad;a=b-sp}v=[a,b];draw()}
const zoom=(k,cx)=>{const w=W(),c=v[0]+(cx??w/2)/w*(v[1]-v[0]);set(c-(c-v[0])*k,c+(v[1]-c)*k)};
const toCap=i=>{const c=CAP[i],a=f(c[0]),b=f(c[1]),p=(b-a)*.04;go(a-p,b+p);try{history.replaceState(null,'','#capitolo-'+(i+1))}catch(e){}};
const curCap=()=>{const m=fi((v[0]+v[1])/2);return capOf(m)};
const pick=(i,fly)=>{sel=i;card();if(fly){const e=E[i],u=f(e.m),x=X(e.m);if(x<40||x>W()-40){const h=(v[1]-v[0])/2;go(u-h,u+h)}else draw()}else draw()};
$('in').onclick=()=>zoom(.6);$('out').onclick=()=>zoom(1/.6);$('all').onclick=()=>{go(U0,U1);try{history.replaceState(null,'',' ')}catch(e){}};
$('prev').onclick=()=>toCap(Math.max(0,curCap()-1));$('next').onclick=()=>toCap(Math.min(8,curCap()+1));
$('lanechips').innerHTML=LANES.map(([k,n])=>`<button class="chip" data-l="${k}" style="--c:var(--${k})" aria-pressed="${onL.has(k)}"><i></i>${n}</button>`).join('');
$('areachips').innerHTML=AREAS.map(([k,n])=>`<button class="chip" data-a="${k}" aria-pressed="${onA.has(k)}">${n}</button>`).join('');
$('lanechips').onclick=ev=>{const b=ev.target.closest('.chip');if(!b)return;const k=b.dataset.l;onL.has(k)?onL.delete(k):onL.add(k);b.setAttribute('aria-pressed',onL.has(k));save();draw()};
$('areachips').onclick=ev=>{const b=ev.target.closest('.chip');if(!b)return;const k=b.dataset.a;onA.has(k)?onA.delete(k):onA.add(k);b.setAttribute('aria-pressed',onA.has(k));save();draw()};
$('q').oninput=ev=>{q=norm(ev.target.value.trim());draw()};
$('q').onkeydown=ev=>{if(ev.key==='Enter'){const m=E.filter(e=>pass(e)&&hit(e));if(m.length&&q){const a=f(m[0].s),b=f(m[m.length-1].e),p=Math.max((b-a)*.08,.02);go(a-p,b+p);if(m.length===1)pick(m[0].i)}}};
document.addEventListener('click',ev=>{if(moved)return;const b=ev.target.closest('.ev,.li');if(b){const i=+b.dataset.i;if(window.VSL&&VSL[i]){location.href='voce/'+VSL[i]+'.html';return}pick(i,b.classList.contains('li'))}const c=ev.target.closest('.era');if(c)toCap(+c.dataset.c)});
const P=new Map();let moved=false,startX=0,startV=null,pinch=null;
tl.addEventListener('pointerdown',ev=>{P.set(ev.pointerId,ev.clientX);moved=false;startX=ev.clientX;startV=[...v];cancelAnimationFrame(anim);if(P.size===2){const xs=[...P.values()];pinch={d:Math.abs(xs[0]-xs[1])||1,c:(xs[0]+xs[1])/2-tl.getBoundingClientRect().left,v:[...v]}}});
tl.addEventListener('pointermove',ev=>{if(!P.has(ev.pointerId))return;P.set(ev.pointerId,ev.clientX);
 if(P.size===2&&pinch){const xs=[...P.values()],d=Math.abs(xs[0]-xs[1])||1,k=pinch.d/d,w=W(),c=pinch.v[0]+pinch.c/w*(pinch.v[1]-pinch.v[0]);moved=true;set(c-(c-pinch.v[0])*k,c+(pinch.v[1]-c)*k);return}
 const dx=ev.clientX-startX;if(!moved&&Math.abs(dx)>5){moved=true;tl.classList.add('drag');try{tl.setPointerCapture(ev.pointerId)}catch(e){}}
 if(moved){const du=dx/W()*(startV[1]-startV[0]);set(startV[0]-du,startV[1]-du)}});
const up=ev=>{P.delete(ev.pointerId);if(P.size<2)pinch=null;if(!P.size){tl.classList.remove('drag');setTimeout(()=>{moved=false},0)}else{startX=[...P.values()][0];startV=[...v]}};
tl.addEventListener('pointerup',up);tl.addEventListener('pointercancel',up);
tl.addEventListener('wheel',ev=>{const r=tl.getBoundingClientRect();if(Math.abs(ev.deltaX)>Math.abs(ev.deltaY)){const du=ev.deltaX/W()*(v[1]-v[0]);set(v[0]+du,v[1]+du)}else zoom(Math.exp(ev.deltaY*.0016),ev.clientX-r.left);ev.preventDefault()},{passive:false});
tl.addEventListener('keydown',ev=>{const sp=v[1]-v[0];if(ev.key==='ArrowLeft'){set(v[0]-sp*.15,v[1]-sp*.15);ev.preventDefault()}else if(ev.key==='ArrowRight'){set(v[0]+sp*.15,v[1]+sp*.15);ev.preventDefault()}else if(ev.key==='+'||ev.key==='=')zoom(.7);else if(ev.key==='-')zoom(1/.7)});
const ro=new ResizeObserver(()=>draw());ro.observe(tl);
const fromHash=()=>{const m=location.hash.match(/^#capitolo-(\d)$/);if(m){const i=+m[1]-1,c=CAP[i];if(c){const a=f(c[0]),b=f(c[1]),p=(b-a)*.04;v=[a-p,b+p]}}};
const fromVoce=()=>{const m=location.hash.match(/^#voce-(.+)$/);if(m&&window.VSL){const i=VSL.indexOf(decodeURIComponent(m[1]));if(i>=0){pick(i,true);setTimeout(()=>tl.scrollIntoView({block:'center'}),60)}}};
fromHash();window.addEventListener('hashchange',()=>{fromHash();fromVoce();draw()});setTimeout(fromVoce,0);
card();draw();
document.fonts?.ready.then(draw);
}
