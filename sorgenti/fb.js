{
const $=id=>document.getElementById(id);
const m=$('fbm'),msg=$('fbmsg');let db=null,user=null;
(async()=>{try{if(window.claude&&window.claude.use){db=await window.claude.use("db");user=await window.claude.use("user")}}catch(e){}})();
let vsel='';
const where=()=>{if(vsel)return vsel;const h=location.hash.slice(1);if(h.startsWith('leggi-')&&READ[h.slice(6)]){const d=READ[h.slice(6)];return d.lab+': '+d.t}const sel=document.querySelector('#card h3');const vt=document.querySelector('#vhead h3');return sel&&sel.textContent&&!/Tocca un punto/.test(sel.textContent)?'Linea del tempo: '+sel.textContent:(vt?'Viaggio nel tempo: '+vt.textContent:'Pagina principale')};
const open=()=>{msg.textContent='';$('fbctx').textContent='Riguarda: '+where();m.hidden=false;$('fbx').focus()};
const fromH=()=>{const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith('segnala-')&&window.VSL){const i=VSL.indexOf(h.slice(8));if(i>=0){vsel='Voce: '+EV[i][3]+' ('+EV[i][2]+')';open()}}};window.addEventListener('hashchange',fromH);setTimeout(fromH,0);
$('fbb').onclick=()=>{vsel='';msg.textContent='';$('fbctx').textContent='Riguarda: '+where();m.hidden=false;$('fbx').focus()};
const close=()=>{m.hidden=true;if(vsel){vsel='';try{history.replaceState(null,'',location.pathname)}catch(e){}}};$('fbc').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)close()});
$('fbf').addEventListener('submit',async e=>{e.preventDefault();
 const it={dove:where(),tipo:$('fbk').value,testo:$('fbx').value.trim().slice(0,4000),fonte:$('fbs').value.trim().slice(0,500),nome:$('fbn').value.trim().slice(0,80),quando:new Date().toISOString()};
 if(!it.testo)return;
 if(db&&user){$('fbsend').disabled=true;msg.textContent='Invio in corso…';
  try{const id=await user.id();const ref=db.doc('segnalazioni/'+id);const snap=await ref.get();const old=snap.exists?((snap.data()||{}).voci||[]):[];await ref.set({voci:[...old,it].slice(-200)});
   msg.textContent='Grazie! La segnalazione è arrivata.';$('fbx').value='';$('fbs').value='';setTimeout(close,1600)}
  catch(err){fallback(it)}finally{$('fbsend').disabled=false}}
 else fallback(it)});
function fallback(it){const t=`Segnalazione per l'Atlante del tempo\nRiguarda: ${it.dove}\nTipo: ${it.tipo}\n${it.testo}${it.fonte?'\nFonte: '+it.fonte:''}${it.nome?'\nDa: '+it.nome:''}`;
 msg.innerHTML='';const p=document.createElement('p');p.textContent='L\'invio diretto è riservato ai collaboratori del sito. Copia il testo qui sotto e conservalo: presto potrai inviarlo da questo stesso modulo.';const ta=document.createElement('textarea');ta.value=t;ta.readOnly=true;const b=document.createElement('button');b.type='button';b.className='ok';b.textContent='Copia il testo';b.style.marginTop='8px';
 b.onclick=async()=>{try{await navigator.clipboard.writeText(t);b.textContent='Copiato'}catch(e){ta.select()}};msg.append(p,ta,b)}
}
