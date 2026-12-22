{
const BASEU=document.documentElement.lang==='en'?'../':'';
const DOC='https://claude.ai/artifact/JDcLJRC67oojRRnjmNW1Tu',RAC=DOC+'#c31e6f6c-d91d';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SP=[['da 3,2 milioni di anni fa','al 3500 a.C.'],['dal 3500','all\'800 a.C.'],['dall\'800 a.C.','al I secolo'],['dal I','al XV secolo'],['dal 1400','al 1650 circa'],['dalla metà del Cinquecento','al 1815'],['dal 1815','al 1914'],['dal 1914','al 1991'],['dal 1945','a oggi']];
const RANGE=[[-13000,-3500],[-3500,-800],[-800,30],[30,1450],[1450,1650],[1650,1815],[1815,1914],[1914,1991],[1991,2026]];
const g=y=>-Math.log(2176-y),G0=g(-13000),G1=g(2030),pct=y=>(g(y)-G0)/(G1-G0)*100;
document.getElementById('caps').innerHTML=SITE.caps.map((c,i)=>{const r=RANGE[i],a=pct(r[0]),b=pct(r[1]);
 const im=EV.findIndex((e,j)=>VSL[j]===COPERTINE[i]);
 return `<article class="cap" id="cap-${c.n}"><div><a class="cov" href="#leggi-cap-${c.n}" aria-hidden="true" tabindex="-1"><img src="${BASEU}img/cap/${c.n}.webp" alt="" loading="lazy" width="900" height="600"><span class="num">${c.n}</span></a>${im>=0?`<a class="cred" href="voce/${VSL[im]}.html">Nell'immagine: ${esc(EV[im][3])}</a>`:''}</div><div><h3>${esc(c.t)}</h3><p class="span">${SP[i][0]} ${SP[i][1]}</p><div class="track" aria-hidden="true"><i style="left:${a}%;width:${Math.max(b-a,1.5)}%"></i></div><p class="read">${esc(c.lead)}</p><div class="acts"><a href="#leggi-cap-${c.n}">Leggi il capitolo →</a><button data-cap="${i}">Vedi sulla linea del tempo</button></div><details><summary>Nel capitolo: ${c.sub.length} sezioni, circa ${c.min} minuti</summary><ul>${c.sub.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details></div></article>`}).join('');
document.getElementById('caps').addEventListener('click',e=>{const b=e.target.closest('[data-cap]');if(!b)return;document.getElementById('linea').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});window.tlCap&&window.tlCap(+b.dataset.cap)});
const LN={S:'Storia e potere',A:'Arte e architettura',P:'Idee, fedi e parole',T:'Scienza e scoperte'};
let pf='';
const first=s=>{const p=s.split(/(?<=[.!?])\s+(?=[A-ZÈ"«])/);return p[0].length<110&&p[1]?p[0]+' '+p[1]:p[0]};
function percs(){document.getElementById('pgrid').innerHTML=SITE.percs.filter(p=>!pf||p.l===pf).map(p=>`<a class="pc" style="--c:var(--${p.l})" href="#leggi-perc-${p.n}"><span class="n">${p.n}</span><h3>${esc(p.t)}</h3><p>${esc(first(p.lead))}</p><span class="f"><b>${LN[p.l]}</b><span>${p.min} min</span></span></a>`).join('')}
const pfEl=document.getElementById('pfilt');
pfEl.innerHTML=`<button class="chip" data-p="" aria-pressed="true">Tutti</button>`+Object.entries(LN).map(([k,n])=>`<button class="chip" data-p="${k}" style="--c:var(--${k})" aria-pressed="true"><i></i>${n}</button>`).join('');
const pfSync=()=>pfEl.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',!pf||b.dataset.p===pf||(!b.dataset.p&&!pf)?'true':'false'));
pfEl.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;pf=b.dataset.p===pf?'':b.dataset.p;pfSync();percs()};
percs();
const V0=-600,V1=1960,vp=y=>(y-V0)/(V1-V0)*100,VT=[-500,1,500,1000,1500,1900];
document.getElementById('vscale').innerHTML=[[-500,'500 a.C.'],[1,'anno 1'],[500,'500'],[1000,'1000'],[1500,'1500'],[1900,'1900']].map(t=>`<span style="left:${vp(t[0])}%">${t[1]}</span>`).join('');
let vs=5;
function vite(){document.getElementById('vlist').innerHTML=SITE.vite.map((v,i)=>`<button class="vr${i===vs?' on':''}" data-v="${i}" aria-pressed="${i===vs}"><span class="nm">${esc(v.n)}</span><span class="tk">${VT.map(t=>`<u style="left:${vp(t)}%"></u>`).join('')}<i style="left:${vp(v.a)}%;width:${vp(v.b)-vp(v.a)}%"></i></span></button>`).join('');
 const v=SITE.vite[vs];document.getElementById('vcard').innerHTML=`<p class="kicker">Vita ${vs+1} di 20</p><h3>${esc(v.n)}</h3><p class="y">${esc(v.y)}, ${v.b-v.a} anni circa</p><p class="read"><b>Perché conta.</b> ${esc(v.p)}</p><div class="cap acts" style="display:flex;padding:0;border:0"><a href="#leggi-perc-21" style="color:var(--dawn);font-weight:600;text-decoration:none">Leggi tutte le venti vite →</a></div>`}
document.getElementById('vlist').onclick=e=>{const b=e.target.closest('.vr');if(!b)return;vs=+b.dataset.v;vite()};
vite();
const FC=['S','T','A','P','dawn'];
document.getElementById('fgrid').innerHTML=SITE.fili.map((f,i)=>`<div class="fi" style="--c:var(--${FC[i]})"><span class="n">Filo ${['primo','secondo','terzo','quarto','quinto'][i]}</span><h3>${esc(f.t[0].toUpperCase()+f.t.slice(1))}</h3><p>${esc(f.p)}</p></div>`).join('');
const th=document.getElementById('threads');
const drawT=()=>{const W=th.clientWidth,H=th.clientHeight;let s='';FC.forEach((c,i)=>{let d=`M0 ${H/2}`;const n=6,ph=i*1.25;for(let k=0;k<=n*8;k++){const x=k/(n*8)*W,y=H/2+Math.sin(k/8*Math.PI+ph)*(H*.36)*(0.35+0.65*Math.sin(k/(n*8)*Math.PI));d+=` L${x.toFixed(1)} ${y.toFixed(1)}`}s+=`<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>`});th.innerHTML=s};
const tro=new ResizeObserver(drawT);tro.observe(th);

const ROM2=['I','II','III','IV','V','VI','VII','VIII','IX'];
document.getElementById('sgrid').innerHTML=Array.from({length:9},(_,i)=>{const d=READ['summa-'+(i+1)];return `<a class="sv" href="#leggi-summa-${i+1}"><span class="n">${ROM2[i]}</span><h3>${esc(d.t)}</h3><p>${esc(d.span||'')}</p><small>${d.toc.length} capitoli · circa ${d.min} minuti</small></a>`}).join('');
}
