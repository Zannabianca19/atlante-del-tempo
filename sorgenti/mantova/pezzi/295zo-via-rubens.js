// ---- VIA RUBENS, la lunga schiera davanti al giardino alberato, guardando una foto libera su Commons : Ben Bender (luglio 2015, CC BY-SA 3.0)
// Veri: numero 9 e casa accanto: intonaco caduto coi mattoni in vista, piede di graniglia ruvida, androni ad arco coi portoni a doghe, grate sporgenti, persiane di legno stinto, finestrelle basse sotto la gronda, comignoli di mattoni. Lo stesso disegno e' ripetuto su tutta la schiera (i civici dal 5 al 19 hanno lo stesso passo): il resto e' verosimile, come le misure
{const K=minori.facciate(9.2,1),{PI,bx,muro,tela,macchie}=K,{int,muroC,fin,grata,ar,cima,plu,fas,casa}=minori.ATT,NE='#35302d',LE='#8a8472',CO='#b5a892',GN=int('#8b8880','#6f6c65','#a3a098',.45,420),
SC=tela(1536,1024,(q,W,h)=>{q.fillStyle='#a3917f';q.fillRect(0,0,W,h);for(let r=0;r<128;r++)for(let k=-1;k<49;k++){q.fillStyle=['#96705c','#a67f69','#86604e','#b08d77','#9a7864'][hsh(k+2,r,240)*5|0];q.fillRect(k*32+(r%2)*16+1+hsh(r,k+2,241)*3,r*8+1,28,5.6)}
// lembi di intonaco rimasti: piu' fitti in basso
for(let i=0;i<520;i++){const x=hsh(i,1,242)*W,y=Math.pow(hsh(i,2,242),.8)*h,r=12+hsh(i,3,242)*46;q.fillStyle=['#b9ad99','#c4b8a4','#ada08c','#c2ab90','#b6a795'][i%5];q.globalAlpha=.86;q.beginPath();for(let k=0;k<=22;k++){const t=k/22*PI*2,d=.6+.6*hsh(i,k%22,243);q[k?'lineTo':'moveTo'](x+Math.cos(t)*r*d*1.5,y+Math.sin(t)*r*d)}q.fill()}q.globalAlpha=1;macchie(q,W,h,['#8f8472','#cabfab','#7d6f60'],160,.13)});
const schiera=(a,b,H,u)=>{const w=muro(a,b),L=w.L,m=Math.round(L/u),p=L/m;muroC(w,0,L,-.6,H,SC,.16,11);muroC(w,0,L,-.6,1.75,GN,.24,2);fas(w,0,L,H-2.6,CO,.16,.24);fas(w,0,L,9.9,CO,.08,.2);
for(let i=0;i<m;i++){const o=i*p,d=o+1.6;// androne
w.p(new T.ExtrudeGeometry(ar(2.1,3.9),{depth:.18,bevelEnabled:false}),i%2?'#b7aa96':'#b98f74',d,-.1,.06);w.p(new T.ShapeGeometry(ar(1.75,3.7),12),'#4a342b',d,-.1,.26);for(let k=0;k<9;k++)w.p(bx(1.7,.03,.02),'#33231d',d,.2+k*.36,.28);w.p(bx(2.2,.14,.5),'#cfc8ba',d,-.02,.3);
for(const s of[o+p*.45,o+p*.8]){w.p(bx(1.25,2.3,.05),'#6f5842',s,3.05,.1);w.p(bx(.4,2.1,.06),'#2c2a28',s,3.05,.12);grata(w,s,1.95,1.2,2.25)}
for(const[j,f]of[[0,.16],[1,.5],[2,.84]]){const s=o+p*f,ap=hsh(i,j,244)<.4;fin(w,s,6.5,1.1,2.1,ap?'a':'c',ap?LE:hsh(i,j,245)<.5?'#7d6a58':'#8f8674',{cor:CO});w.p(bx(1.15,.85,.05),'#8d8271',s,H-1.75,.1);w.p(bx(.95,.65,.05),j===1?'#4b3a30':'#48535a',s,H-1.75,.13)}
plu(w,o+p*.33,H,NE,i%2?3.6:.3);w.p(bx(1.3,2,1),'#a5735b',o+p*.55,H+1.5,-2.2);w.p(bx(1.55,.2,1.2),'#7f4f3e',o+p*.55,H+2.5,-2.2);for(const e of[-.35,.35])w.p(bx(.3,.45,.9),'#3a2c26',o+p*.55+e,H+2.2,-2.15)}
w.p(bx(L+.1,.34,.5),CO,L/2,H-.5,.2);cima(w,0,L,H,CO,NE);w.p(new T.CylinderGeometry(.025,.025,L,5).rotateZ(PI/2),'#2b2b2b',L/2,9.5,.2)};
schiera([336.6,-252.6],[402.3,-329.5],14.5,9.3);
{const w=muro([402.3,-329.5],[416.9,-317.1]),L=w.L,H=14.5;muroC(w,0,L,-.6,H,SC,.16,11);muroC(w,0,L,-.6,1.75,GN,.24,2);for(let i=0;i<5;i++){const s=(i+.5)*L/5;grata(w,s,1.95,1.1,2.1);fin(w,s,6.5,1.05,2,i%2?'c':'a',LE,{cor:CO});w.p(bx(.95,.65,.05),'#48535a',s,H-1.75,.11)}fas(w,0,L,H-2.6,CO,.16,.24);cima(w,0,L,H,CO,NE)}
casa([346.6,-277.8],[339.4,-268.8],15.2,{K,n:4,c:int('#d6bf98','#c5ad85','#e4d1b0',.24,170),p:'#5f6b5a',po:-1,y1:5.2,y2:9.6,f2:1,cg:1,z:GN,pl:[.2]});casa([339.4,-268.8],[330.3,-258],15.2,{K,n:5,c:int('#cfa98a','#be9778','#dfbfa4',.24,170),p:'#5d463a',po:2,y1:5.2,y2:9.6,f2:1,cg:1,z:GN,pl:[.2]});
K.chiudi()}
