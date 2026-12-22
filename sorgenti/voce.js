// Pagine delle voci: voce letta, frecce da tastiera, condividi, voce a caso; nell'indice, ricerca e filtri.
{
const EN=document.documentElement.lang==='en';
let L=[];try{L=JSON.parse(localStorage.getItem('atl-lette')||'[]')}catch(e){}
const here=location.pathname.split('/').pop().replace(/\.html$/,''),list=document.querySelector('.all');
if(!list){
 if(here&&!L.includes(here)){L.push(here);try{localStorage.setItem('atl-lette',JSON.stringify(L))}catch(e){}}
 document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea'))return;const a=e.key==='ArrowLeft'?document.querySelector('.pn a:not(.r)'):e.key==='ArrowRight'?document.querySelector('.pn a.r'):0;if(a)location.href=a.href});
 const c=document.querySelector('[data-cond]');
 if(c)c.onclick=async()=>{const u=(document.querySelector('link[rel=canonical]')||location).href,n=c.textContent;try{if(navigator.share)await navigator.share({title:document.querySelector('h1').textContent,url:u});else{await navigator.clipboard.writeText(u);c.textContent=EN?'Link copied':'Link copiato';setTimeout(()=>c.textContent=n,1800)}}catch(e){}};
 const r=document.querySelector('[data-caso]');
 if(r)r.onclick=async e=>{e.preventDefault();try{const d=await(await fetch('cerca.json')).json();location.href=d[Math.floor(Math.random()*d.length)][0]+'.html'}catch(x){location.href='index.html'}};
}else{
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),I=[...document.querySelectorAll('.all li')].map(li=>({li,t:norm(li.textContent),l:li.dataset.l}));
 const q=document.getElementById('fq'),fc=document.getElementById('fc'),n=document.getElementById('fn');let on='',read=0;
 for(const o of I){const a=o.li.firstElementChild;if(L.includes(a.getAttribute('href').replace(/\.html$/,''))){a.classList.add('letta');read++}}
 const run=()=>{const w=norm(q.value.trim()).split(/\s+/).filter(Boolean);let k=0;for(const o of I){const s=(!on||o.l===on)&&w.every(x=>o.t.includes(x));o.li.hidden=!s;k+=s}
  document.querySelectorAll('.idx section').forEach(s=>s.hidden=!s.querySelector('li:not([hidden])'));
  n.textContent=on||w.length?(EN?`${k} entries`:`${k} ${k===1?'voce':'voci'}`):read?(EN?`You have read ${read} of ${I.length}`:`Ne hai ${read===1?'letta':'lette'} ${read} su ${I.length}`):''};
 q.oninput=run;fc.onclick=e=>{const b=e.target.closest('button');if(!b)return;on=on===b.dataset.l?'':b.dataset.l;fc.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.l===on));run()};run();
}
}
