{
const BOOK1=['prologo',...Array.from({length:9},(_,i)=>'cap-'+(i+1)),'epilogo',...Array.from({length:21},(_,i)=>'perc-'+(i+1))];const BOOK2=Array.from({length:9},(_,i)=>'summa-'+(i+1));const ROMN=['I','II','III','IV','V','VI','VII','VIII','IX'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=document.getElementById('reader'),homes=[...document.querySelectorAll('.homeonly')];
const SPAN={'cap-1':'Da 3,2 milioni di anni fa al 3500 a.C.','cap-2':'Dal 3500 all\'800 a.C.','cap-3':'Dall\'800 a.C. al I secolo','cap-4':'Dal I al XV secolo','cap-5':'Dal 1400 al 1650 circa','cap-6':'Dalla metà del Cinquecento al 1815','cap-7':'Dal 1815 al 1914','cap-8':'Dal 1914 al 1991','cap-9':'Dal 1945 a oggi'};
const BOX=[[/^Leggere da vicino|^Ascoltare da vicino/,'vicino'],[/^Miti da sfatare/,'miti'],[/^Da sapere/,'sapere'],[/^Per approfondire/,'appro']];
const gL=y=>-Math.log(2176-y);
let obs=null;
function sky(key){
 const el=document.getElementById('rskysvg');if(!el)return;
 const m=key.match(/^(cap|perc|summa)-(\d+)$/);if(!m)return;
 const re=m[1]==='summa'?{test:s=>/summa/.test(s)&&s.replace(/summa/,'').split(/[\s,]+/).includes(ROMN[m[2]-1])}:new RegExp('(^|[ ,])'+(m[1]==='cap'?'cap\\.':'perc\\.')+'\\s*(\\d+\\s*e\\s*)?'+m[2]+'\\b|'+(m[1]==='cap'?'cap\\.':'perc\\.')+'\\s*'+m[2]+'\\s*e');
 const evs=EV.filter(e=>re.test(e[7])).map(e=>({s:e[0],e:e[1],q:e[2],t:e[3],l:e[4]}));
 const draw=()=>{const W=el.clientWidth,H=el.clientHeight;
  if(!evs.length){el.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="#a9adbf" font-size="13">Nessuna data della cronologia rimanda qui</text>`;return}
  const ys=evs.map(e=>(e.s+e.e)/2),a=gL(Math.min(...evs.map(e=>e.s))),b=gL(Math.max(...evs.map(e=>e.e))),pad=Math.max((b-a)*.08,.02);
  const X=y=>28+(gL(y)-(a-pad))/((b+pad)-(a-pad))*(W-56);let s='',r=7;
  for(let i=0;i<60;i++){r=r*16807%2147483647;const x=(r%1000)/1000*W;r=r*16807%2147483647;const y=(r%1000)/1000*(H-30);s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r=".8" fill="#fff" opacity=".35"/>`}
  s+=`<path d="M20 ${H-26}H${W-20}" stroke="rgba(255,255,255,.18)"/>`;
  evs.forEach((e,i)=>{const x=X((e.s+e.e)/2),y=30+((i*37)%Math.max(H-74,20));const c=`var(--${e.l})`;
   s+=`<g><title>${esc(e.q+' · '+e.t)}</title><circle cx="${x}" cy="${y}" r="7" fill="${c}" opacity=".3"/><circle cx="${x}" cy="${y}" r="3" fill="${c}"/><path d="M${x} ${y+5}V${H-26}" stroke="${c}" stroke-opacity=".25"/></g>`});
  const lo=evs.reduce((p,e)=>e.s<p.s?e:p),hi=evs.reduce((p,e)=>e.e>p.e?e:p);
  s+=`<text x="20" y="${H-8}" fill="#a9adbf" font-size="12">${esc(lo.q.replace(/^circa /,'c. '))}</text><text x="${W-20}" y="${H-8}" text-anchor="end" fill="#a9adbf" font-size="12">${esc(hi.q.replace(/^circa /,'c. '))}</text>`;
  el.innerHTML=s};
 if(obs)obs.disconnect();obs=new ResizeObserver(draw);obs.observe(el);
 return evs.length;
}
function render(key){
 const ORDER=key.startsWith('summa')?BOOK2:BOOK1;const d=READ[key],i=ORDER.indexOf(key),num=(key.match(/\d+/)||[''])[0];
 const p=key.startsWith('summa-')?(+num-1)/8*100:key.startsWith('cap-')?(+num-1)/8*100:key==='epilogo'?100:key==='prologo'?0:60;
 const rh=document.getElementById('rhead');rh.style.setProperty('--p',p);
 const isCap=key.startsWith('cap-'),isPerc=key.startsWith('perc-'),isS=key.startsWith('summa-');
 rh.innerHTML=`<div class="rbig" aria-hidden="true">${esc(num||(key==='prologo'?'I':'∞'))}</div><div class="wrap" style="padding-inline:max(5vw,16px)"><div><a class="back" href="${isS?'#summa':isPerc?'#percorsi':'#racconto'}">← ${isS?'Tutti i volumi della Summa':isPerc?'Tutti i percorsi':'Tutti i capitoli'}</a><p class="kicker">${esc(d.lab)}${isCap?' · Parte prima':isPerc?' · Parte seconda':''}</p><h1>${esc(d.t)}</h1><div class="rmeta">${SPAN[key]?`<span>${SPAN[key]}</span>`:d.span?`<span>${esc(d.span)}</span>`:''}<span>Circa ${d.min} minuti di lettura</span><span>${d.toc.length} sezioni</span></div></div>${isCap||isPerc||isS?`<div class="rsky"><span class="cap2">Le date della cronologia in questa pagina</span><svg id="rskysvg" aria-hidden="true"></svg></div>`:''}</div>`;
 document.getElementById('toc').innerHTML='<p>In questa pagina</p>'+d.toc.map(t=>`<a href="#leggi-${key}" data-s="${t[0]}">${esc(t[1])}</a>`).join('');
 const tx=document.getElementById('rtext');tx.innerHTML=d.html;
 for(const h of [...tx.querySelectorAll(':scope>h3')]){const b=BOX.find(x=>x[0].test(h.textContent));if(!b)continue;const box=document.createElement('section');box.className='box '+b[1];h.before(box);let n=h;const mv=[];while(n&&!(n!==h&&n.tagName==='H3')){mv.push(n);n=n.nextElementSibling}mv.forEach(x=>box.appendChild(x))}
 const pv=ORDER[i-1],nx=ORDER[i+1];
 document.getElementById('rnav').innerHTML=(pv?`<a href="#leggi-${pv}"><small>← Precedente</small><span>${esc(READ[pv].lab+': '+READ[pv].t)}</span></a>`:'')+(nx?`<a class="nx" href="#leggi-${nx}"><small>Successivo →</small><span>${esc(READ[nx].lab+': '+READ[nx].t)}</span></a>`:'');
 if(isCap||isPerc||isS)sky(key);
 document.getElementById('rsrc').innerHTML=isS?'Testo dal documento <a href="https://claude.ai/artifact/YKuyJ96AMpxdseXoBkw1BA" target="_blank" rel="noopener">Summa del simbolismo</a>, con le revisioni del 10 dicembre 2026; le note numerate rimandano alle fonti in fondo a ogni volume, le tavole disegnate sono nel documento.':'Testo dal compendio <a href="https://claude.ai/artifact/JDcLJRC67oojRRnjmNW1Tu" target="_blank" rel="noopener">Da ciò che eravamo a ciò che siamo</a>: i grafici interattivi e le voci di approfondimento si trovano lì. Immagini con licenze libere, crediti in didascalia.';
 document.title=d.t+' · Da ciò che eravamo a ciò che siamo';
}
document.getElementById('toc').addEventListener('click',e=>{const a=e.target.closest('a[data-s]');if(!a)return;e.preventDefault();const h=document.getElementById(a.dataset.s);h&&h.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
const lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbc=document.getElementById('lbc');
document.getElementById('rtext').addEventListener('click',e=>{const z=e.target.closest('.zoom');if(!z)return;const im=z.querySelector('img');lbi.src=im.src;lbi.alt=im.alt;lbc.textContent=im.alt;lb.hidden=false;document.getElementById('lbx').focus()});
const closeLb=()=>{lb.hidden=true;lbi.removeAttribute('src')};
lb.addEventListener('click',closeLb);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)closeLb()});
const T0=document.title;
function route(){
 const h=decodeURIComponent(location.hash.slice(1));
 const hk=h.slice(6).split('/');if(h.startsWith('leggi-')&&READ[hk[0]]){homes.forEach(x=>x.hidden=true);R.hidden=false;render(hk[0]);window.scrollTo(0,0);if(hk[1]){const t=document.getElementById(hk[1]);t&&setTimeout(()=>t.scrollIntoView(),30)}return}
 const wasReader=!R.hidden;R.hidden=true;homes.forEach(x=>x.hidden=false);document.title=T0;
 if(wasReader){const t=h&&document.getElementById(h);setTimeout(()=>{t?t.scrollIntoView():window.scrollTo(0,0)},0);window.dispatchEvent(new Event('resize'))}
}
window.addEventListener('hashchange',route);route();
const prog=document.getElementById('prog');
window.addEventListener('scroll',()=>{if(R.hidden){prog.style.width=0;return}const t=document.getElementById('rtext').getBoundingClientRect(),v=innerHeight;const k=Math.min(1,Math.max(0,(v*.3-t.top)/(t.height-v*.5)));prog.style.width=(k*100)+'%';
 let cur=null;for(const h of document.querySelectorAll('#rtext h3'))if(h.getBoundingClientRect().top<120)cur=h.id;document.querySelectorAll('.toc a').forEach(a=>a.classList.toggle('on',a.dataset.s===cur))},{passive:true});
}
