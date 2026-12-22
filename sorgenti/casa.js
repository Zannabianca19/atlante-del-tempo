// Pagina principale: menu, dodici voci illustrate, voce a caso, "riprendi la lettura". Testi in due lingue qui dentro.
{
const EN=document.documentElement.lang==='en',$=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PORTE=['la-porta-di-ishtar-leoni-tori-e-draghi','hokusai-stampa-la-grande-onda','le-chiese-scavate-nella-roccia-di-lalibela','pachacutec-crea-l-impero-inca','i-moai-di-rapa-nui','botticelli-dipinge-la-nascita-di-venere','il-taj-mahal','la-corte-dei-leoni-dell-alhambra','il-labirinto-della-cattedrale-di-chartres','torre-eiffel-van-gogh-dipinge-la-notte-stellata','la-citta-proibita-di-pechino','sputnik-il-primo-satellite-artificiale'];
$('porte').innerHTML=PORTE.map(k=>VSL.indexOf(k)).filter(i=>i>=0).map(i=>`<a href="voce/${VSL[i]}.html" style="--c:var(--${EVALL[i][4]})">${mini(i)}<small>${esc(EVALL[i][2])}</small><b>${esc(EVALL[i][3])}</b></a>`).join('');
const st=d=>()=>$('porte').scrollBy({left:d*$('porte').clientWidth*.8,behavior:'smooth'});$('pprev').onclick=st(-1);$('pnext').onclick=st(1);
document.querySelectorAll('[data-caso]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();location.href='voce/'+VSL[Math.floor(Math.random()*VSL.length)]+'.html'}));
const m=$('menu'),b=$('menub'),tog=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>tog(!m.classList.contains('open'));m.addEventListener('click',e=>{if(e.target.closest('a'))tog(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.nav'))tog(false)});
document.querySelectorAll('[data-segnala]').forEach(a=>a.addEventListener('click',()=>$('fbb').click()));
const keep=()=>{const h=location.hash.slice(1).split('/')[0];if(h.startsWith('leggi-')&&READ[h.slice(6)])try{localStorage.setItem('atl-ultimo',h.slice(6))}catch(e){}};
const back=()=>{try{const k=localStorage.getItem('atl-ultimo'),d=k&&READ[k],a=$('riprendi');if(d){a.hidden=false;a.href='#leggi-'+k;a.textContent=(EN?'Continue: ':'Riprendi: ')+d.lab+', '+d.t}}catch(e){}};
keep();back();window.addEventListener('hashchange',()=>{keep();back()});
}
