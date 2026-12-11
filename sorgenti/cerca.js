// Ricerca globale: voci (da voce/cerca.json, caricato alla prima apertura), racconto, percorsi e Summa (da READ).
(()=>{
const M=document.getElementById('csm'),Q=document.getElementById('csq'),O=document.getElementById('csr');
if(!M)return;
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// testo per il confronto: solo lettere e cifre, separate da spazi; si cerca l'inizio delle parole ("leone" non trova "Napoleone")
const cl=s=>' '+norm(s).replace(/[^a-z0-9]/g,' ');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LN={S:'Storia e potere',A:'Arte e architettura',P:'Idee, fedi e parole',T:'Scienza e scoperte',Y:'Simboli'};
let VOCI=null,SEZ=null,loading=null;
// voci: prima solo titoli (già nella pagina), poi i testi completi
function voci0(){return EV.map((e,i)=>({k:(window.VSL||[])[i]||'',t:e[3],q:e[2],l:e[4],x:''}))}
function load(){
 if(loading)return loading;
 VOCI=voci0();
 loading=fetch('voce/cerca.json').then(r=>r.ok?r.json():null).then(d=>{if(d)VOCI=d.map(r=>({k:r[0],t:r[1],q:r[2],l:r[3],x:r[4]}));if(!M.hidden)run()}).catch(()=>{});
 return loading;
}
function sezioni(){
 if(SEZ)return SEZ;SEZ=[];
 const div=document.createElement('div');
 for(const [key,d] of Object.entries(READ)){
  div.innerHTML=d.html;
  let cur={id:'',h:'',x:[]};const push=()=>{const x=cur.x.join(' ').replace(/\s+/g,' ').trim();if(x||cur.h)SEZ.push({key,lab:d.lab,t:d.t,id:cur.id,h:cur.h,x})};
  for(const n of div.children){
   if(n.tagName==='H3'){push();cur={id:n.id,h:n.textContent.trim(),x:[]}}
   else if(!n.matches('figure,.zoom,script,style'))cur.x.push(n.textContent)
  }
  push();
 }
 for(const s of SEZ){s.n=cl(s.x);s.nh=cl(s.h+' '+s.t)}
 return SEZ;
}
function snip(txt,ws){
 const n=cl(txt).slice(1);let p=-1;for(const w of ws){p=(' '+n).indexOf(' '+w);if(p>=0)break}
 if(p<0)return esc(txt.slice(0,160))+(txt.length>160?'…':'');
 const a=Math.max(0,txt.lastIndexOf(' ',Math.max(0,p-70))),b=Math.min(txt.length,p+130);
 return (a>0?'…':'')+hl(txt.slice(a,b),ws)+(b<txt.length?'…':'');
}
function hl(s,ws){
 // evidenzia ogni parola cercata (ignorando gli accenti): si lavora sulla versione normalizzata, che ha la stessa lunghezza
 const n=cl(s);if(n.length!==s.length+1)return esc(s);
 const marks=[];for(const w of ws){let i=n.indexOf(' '+w);while(i>=0&&w){marks.push([i,i+w.length]);i=n.indexOf(' '+w,i+1)}}
 marks.sort((a,b)=>a[0]-b[0]);let out='',at=0;
 for(const [a,b] of marks){if(a<at)continue;out+=esc(s.slice(at,a))+'<mark>'+esc(s.slice(a,b))+'</mark>';at=b}
 return out+esc(s.slice(at));
}
const LIM=12;let shown={};
function group(id,title,items,fmt){
 if(!items.length)return '';
 const n=shown[id]||LIM;
 return `<h4>${title} · ${items.length}</h4><ul>${items.slice(0,n).map(fmt).join('')}</ul>${items.length>n?`<button class="more" data-g="${id}">Mostra altri ${Math.min(items.length-n,40)}</button>`:''}`;
}
function run(){
 const raw=Q.value.trim();const ws=cl(raw).trim().split(/\s+/).filter(w=>w.length>1||/\d/.test(w));
 if(!ws.length){O.innerHTML='<p class="tip">Scrivi una o più parole: per esempio <i>peste</i>, <i>Giotto</i>, <i>leone</i>, <i>1789</i>. Si cercano tutte le parole, anche senza accenti.</p>';return}
 const has=(s)=>ws.every(w=>s.includes(' '+w));
 const V=[];
 for(const v of VOCI){if(!v.n){v.nt=cl(v.t+' '+v.q);v.n=v.nt+cl(v.x)}const inT=has(v.nt);if(inT||has(v.n))V.push([inT?0:1,v])}
 V.sort((a,b)=>a[0]-b[0]);
 const S=sezioni(),Rc=[],Ps=[],Sm=[];
 for(const s of S){const inH=has(s.nh);if(!inH&&!has(s.nh+' '+s.n))continue;const r=[inH?0:1,s];(s.key.startsWith('summa')?Sm:s.key.startsWith('perc')?Ps:Rc).push(r)}
 for(const a of [Rc,Ps,Sm])a.sort((x,y)=>x[0]-y[0]);
 const vf=([,v])=>`<li><a href="voce/${esc(v.k)}.html"><span class="m" style="--x:var(--${v.l})"><i></i>${esc(v.q)} · ${esc(LN[v.l]||'')}</span><b>${hl(v.t,ws)}</b>${v.x?`<p>${snip(v.x,ws)}</p>`:''}</a></li>`;
 const sf=([,s])=>`<li><a href="#leggi-${s.key}${s.id?'/'+s.id:''}" data-close><span class="m">${esc(s.lab)}: ${esc(s.t)}</span><b>${hl(s.h||s.t,ws)}</b><p>${snip(s.x,ws)}</p></a></li>`;
 const html=group('v','Voci della linea del tempo',V,vf)+group('r','Il racconto',Rc,sf)+group('p','Percorsi',Ps,sf)+group('s','Summa dei simboli',Sm,sf);
 O.innerHTML=html||`<p class="tip">Nessun risultato per «${esc(raw)}». Prova con meno parole o con un sinonimo.</p>`;
 if(VOCI.length&&!VOCI[0].x&&loading)O.insertAdjacentHTML('afterbegin','<p class="tip">Sto caricando i testi delle voci…</p>');
}
let tm;Q.addEventListener('input',()=>{shown={};clearTimeout(tm);tm=setTimeout(run,120)});
O.addEventListener('click',e=>{const b=e.target.closest('.more');if(b){shown[b.dataset.g]=(shown[b.dataset.g]||LIM)+40;run();return}if(e.target.closest('a[data-close]'))close()});
let back=null;
function open(){back=document.activeElement;M.hidden=false;document.body.style.overflow='hidden';load();Q.focus();Q.select();run()}
function close(){M.hidden=true;document.body.style.overflow='';back&&back.focus&&back.focus()}
document.getElementById('csx').onclick=close;
M.addEventListener('click',e=>{if(e.target===M)close()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!M.hidden){close();return}
 const t=e.target;if(e.key==='/'&&M.hidden&&!(t.closest&&t.closest('input,textarea,select,[contenteditable]'))){e.preventDefault();open()}
});
document.querySelectorAll('[data-cerca]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open()}));
window.apriCerca=open;
if(location.hash==='#cerca')open();
window.addEventListener('hashchange',()=>{if(location.hash==='#cerca')open()});
})();
