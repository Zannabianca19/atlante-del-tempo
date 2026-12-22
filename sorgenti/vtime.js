{
const LN=[['S','Storia e potere'],['A','Arte e architettura'],['P','Idee, fedi e parole'],['T','Scienza e scoperte'],['Y','Simboli']];
const ROM=["I","II","III","IV","V","VI","VII","VIII","IX"];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fy=y=>{if(y<=-10000){const a=-y;return a>=1e6?(a/1e6).toLocaleString('it-IT',{maximumFractionDigits:1})+' milioni di anni fa':a.toLocaleString('it-IT')+' anni fa'}return y<0?(-y)+' a.C.':y>=2026?'oggi':String(y)};
const rng=t=>t[0]<=-10000&&t[1]<=-10000?`${fy(t[0])} – ${fy(t[1])}`:t[0]<0&&t[1]<=0?`${-t[0]} – ${-t[1]} a.C.`:t[0]<0?`${-t[0]} a.C. – ${t[1]} d.C.`:`${t[0]} – ${fy(t[1])}`;
let cur=12;try{const g=localStorage.getItem('vt-tappa');if(g!==null&&+g>=0&&+g<TAPPE.length)cur=+g}catch(e){}
const rail=document.getElementById('rail');
rail.innerHTML=TAPPE.map((t,i)=>`<button data-t="${i}">${esc(t[4])}</button>`).join('');
function show(i,scroll){cur=Math.max(0,Math.min(TAPPE.length-1,i));try{localStorage.setItem('vt-tappa',cur)}catch(e){}
 const t=TAPPE[cur];document.getElementById('viaggio').style.setProperty('--p',cur/(TAPPE.length-1)*100);
 rail.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',j===cur));
 const rb=rail.children[cur];if(rb&&scroll!==false)rail.scrollTo({left:rb.offsetLeft-rail.clientWidth/2+rb.clientWidth/2,behavior:'smooth'});
 document.getElementById('vhead').innerHTML=`<p class="when2">${esc(rng(t))}</p><h3>${esc(t[4])}</h3><p>${esc(t[5])}</p>`;
 document.getElementById('vlinks').innerHTML=`<a href="#leggi-cap-${t[2]}">Leggi il capitolo ${t[2]} →</a><a href="#leggi-summa-${t[3]}">I simboli: Summa, volume ${ROM[t[3]-1]} →</a><button id="vzoom">Apri sulla linea del tempo</button>`;
 const evs=EVALL.map((e,i)=>({e,i})).filter(o=>o.e[1]>=t[0]&&o.e[0]<t[1]).sort((a,b)=>a.e[0]-b.e[0]);
 document.getElementById('vcols').innerHTML=LN.map(([k,n])=>{const L=evs.filter(o=>o.e[4]===k);const im=L.find(o=>MINI[o.i]);return `<div class="colx" style="--c:var(--${k})">${im?mini(im.i):''}<h4>${n}<span>${L.length}</span></h4><div class="li2">${L.length?L.map(o=>`<a class="it" href="voce/${VSL[o.i]}.html"><span class="dd">${esc(o.e[2].replace(/^circa /,'c. '))}</span><span class="tt">${esc(o.e[3])}</span></a>`).join(''):'<p class="none">Ancora nessuna data in questo periodo.</p>'}</div></div>`}).join('');document.getElementById('vcols').scrollLeft=0;
 window.mappaMostra(evs.map(o=>o.i),t[1]);
 document.getElementById('vprev').disabled=cur===0;document.getElementById('vnext').disabled=cur===TAPPE.length-1;
}
window.vtShow=i=>show(i);window.vtCur=()=>cur;
rail.onclick=e=>{window.mappaFerma();const b=e.target.closest('[data-t]');if(b)show(+b.dataset.t)};
document.getElementById('vprev').onclick=()=>{window.mappaFerma();show(cur-1)};document.getElementById('vnext').onclick=()=>{window.mappaFerma();show(cur+1)};
document.getElementById('viaggio').addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key==='ArrowLeft'){show(cur-1);e.preventDefault()}if(e.key==='ArrowRight'){show(cur+1);e.preventDefault()}});
document.getElementById('viaggio').addEventListener('click',e=>{
 if(e.target.id==='vzoom'){const t=TAPPE[cur];window.tlRange&&window.tlRange(t[0],t[1]);document.getElementById('linea').scrollIntoView({behavior:'smooth'})}});
show(cur,false);
}
