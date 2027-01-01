// ---- PIAZZA CONCORDIA, i portici davanti alla Rotonda, guardando due foto libere su Commons (autori nei crediti)
// Veri: la casa arancio coi portici a colonne di marmo, le portefinestre ad arco coi balconcini e le persiane grigie; la casa macchiata di umido con il grande arco murato a mattoni, la trave di legno, le griglie di mattoni e i balconcini verdi; la casa giallina coi balconi di ferro; le piante in vaso, la fermata, il lampione a braccio. Verosimili: misure e larghezza delle campate
{const K=minori.facciate(8.2,1),{PI,bx,muro,tela,macchie}=K,{int,fas,cima,plu}=minori.ATT,FE='#26282a',GR='#4b4650',BR='#5a342b',CO='#e8cfa8',MR='#e2dbcd',w=muro([72.2,-178.8],[88.4,-153.1],.07),L=w.L,
AR=int('#e5a878','#d89a6a','#efb98c',.16,170),
// intonaco macchiato: colature scure, muffa giallo-verde, chiazze cadute
UM=(b,c,n,sd)=>tela(1024,1024,(q,W,h)=>{q.fillStyle=b;q.fillRect(0,0,W,h);macchie(q,W,h,c,260,.2,2);for(let i=0;i<n*5;i++){const C=hsh(i%n,1,sd)*W+(hsh(i,7,sd)-.5)*70,x=C,y=hsh(i%n,2,sd)*h*.75+hsh(i,8,sd)*60,l=60+hsh(i,3,sd)*330,g=q.createLinearGradient(0,y,0,y+l),k=['122,106,74','98,90,76','152,126,62','112,102,88'][i%4];g.addColorStop(0,`rgba(${k},.13)`);g.addColorStop(1,`rgba(${k},0)`);q.fillStyle=g;q.fillRect(x,y,3+hsh(i,4,sd)**2*26,l)}for(let i=0;i<n/5;i++){q.globalAlpha=.55;q.fillStyle=i%2?'#d9cdb4':'#b6a78d';q.beginPath();const x=hsh(i,5,sd)*W,y=h*(.55+.42*hsh(i,6,sd));for(let k=0;k<9;k++){const a=k*.7,r=8+26*hsh(i,k,sd+1);q.lineTo(x+Math.cos(a)*r*1.5,y+Math.sin(a)*r)}q.fill()}q.globalAlpha=1}),
ST=UM('#d8c69c',['#c7b384','#e3d4b0','#b5a47c','#a79a6e'],150,530),BE=UM('#e0cfa6',['#d2bf93','#eadbb8','#c4b288'],46,540),
MA=tela(512,512,(q,W,h)=>{q.fillStyle='#b9a493';q.fillRect(0,0,W,h);for(let r=0;r<40;r++)for(let k=-1;k<11;k++){q.fillStyle=['#a5644c','#b87357','#96583f','#ae6e55','#c08468'][hsh(k+2,r,541)*5|0];q.fillRect(k*51.2+(r%2)*25.6+1.5,r*12.8+1.5,48,10)}}),
// parete con luci ad arco: A = [centro, larghezza, imposta, freccia]; senza freccia la luce e' rettangolare
par=(s0,s1,H,mat,A,o0=-.45,d=.5,u=5,z0=-.6)=>{/* z0: dove finisce il muro fra un arco e l'altro (sopra le colonne) */const q=new T.Shape();q.moveTo(-s1,z0);q.lineTo(-s1,H);q.lineTo(-s0,H);q.lineTo(-s0,z0);for(const[c,W,y,f]of A){const R=W/2;q.lineTo(-(c-R),z0);if(f)for(let k=0;k<=16;k++){const t=PI-k*PI/16;q.lineTo(-(c+Math.cos(t)*R),y+Math.sin(t)*f)}else{q.lineTo(-(c-R),y);q.lineTo(-(c+R),y)}q.lineTo(-(c+R),z0)}const g=new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:false}),t=g.attributes.uv,v=g.attributes.position;for(let i=0;i<t.count;i++)t.setXY(i,-v.getX(i)/u,v.getY(i)/u);w.m(g,mat,0,0,o0)},
col=(s,h)=>{w.p(bx(.72,.42,.72),'#cfc7b7',s,.12,-.17);w.p(new T.CylinderGeometry(.33,.36,.14,16),MR,s,.4,-.17);w.p(new T.CylinderGeometry(.235,.275,h-.95,16),MR,s,.45+(h-.95)/2,-.17);w.p(new T.CylinderGeometry(.27,.27,.07,16),'#cfc6b5',s,h-.52,-.17);w.p(new T.CylinderGeometry(.42,.25,.3,8),'#d8d0c0',s,h-.33,-.17);for(const e of[-1,1])w.p(new T.SphereGeometry(.1,8,6),'#d8d0c0',s+e*.28,h-.26,.1);w.p(bx(.82,.16,.78),MR,s,h-.09,-.17)},
ferro=(s,y,W,P,c=FE,gon=0)=>{w.p(gon?new T.CylinderGeometry(W/2,W/2-.16,.2,20,1,false,-PI/2,PI).scale(1,1,P*2/W):bx(W,.14,P),'#b9ad98',s,y-.09,gon?0:P/2);const N=Math.round(W/.12);for(let k=0;k<=N;k++){const x=-W/2+k*W/N,z=gon?P*Math.sqrt(Math.max(0,1-(2*x/W)**2)):P-.04;w.p(bx(.02,.95,.02),c,s+x,y+.48,Math.max(.03,z))}if(gon){for(const h of[.1,.95])w.p(new T.TorusGeometry(W/2,.022,5,20,PI).rotateX(PI/2).scale(1,1,P*2/W),c,s,y+h,0)}else{for(const h of[.1,.95]){w.p(bx(W,.035,.04),c,s,y+h,P-.04);for(const e of[-1,1])w.p(bx(.03,.035,P),c,s+e*W/2,y+h,P/2)}for(const e of[-1,1])for(let k=1;k<4;k++)w.p(bx(.02,.95,.02),c,s+e*W/2,y+.48,k*P/4)}},
// finestra: t 'a' persiane aperte, 'c' chiuse, 'v' solo vetro
fin=(s,y,W,H,t,c,cor)=>{if(cor)w.p(bx(W+.24,H+.24,.06),cor,s,y+H/2,.03);w.p(bx(W,H,.05),'#2b3138',s,y+H/2,.05);if(t!=='c'){w.p(bx(.06,H,.05),'#8a5a3c',s,y+H/2,.08);for(const e of[-1,1])w.p(bx(.06,H,.05),'#8a5a3c',s+e*(W/2-.03),y+H/2,.08);w.p(bx(W,.05,.05),'#8a5a3c',s,y+H*.68,.08)}w.p(bx(W+.3,.1,.22),'#d9cfbc',s,y-.06,.1);const an=x=>{w.p(bx(W/2-.02,H,.05),c,x,y+H/2,.1);for(let k=1;k<H/.15;k++)w.p(bx(W/2-.12,.022,.02),'#1f1a1c',x,y+k*.15,.135)};if(t==='a')for(const e of[-1,1])an(s+e*(W*.75+.03));if(t==='c')for(const e of[-1,1])an(s+e*W/4)},
pfa=(s,y,W,H)=>{const f=(a,b,c,o)=>{const q=new T.Shape(),r=a/2;q.moveTo(-r,0);q.lineTo(r,0);q.lineTo(r,b-r);q.absarc(0,b-r,r,0,PI);q.lineTo(-r,0);w.p(new T.ShapeGeometry(q,12),c,s,y,o)};f(W+.3,H+.15,'#c98a5e',.05);f(W,H,'#2b3138',.07);w.p(bx(.06,H-.1,.05),'#6a4431',s,y+H/2,.1);for(const e of[-1,1])w.p(bx(.06,H-W/2,.05),'#6a4431',s+e*(W/2-.04),y+(H-W/2)/2,.1);for(const h of[.9,H-W/2])w.p(bx(W,.06,.05),'#6a4431',s,y+h,.1)},
a1=9.8,a2=15,a3=18.7,a4=25.9,H=13.35;
// ======== casa giallina coi tre archi
{const p=a1/3;par(0,a1,H,BE,[0,1,2].map(j=>[(j+.5)*p,p-.62,2.79,1.25]),-.45,.5,5,2.78);for(const j of[1,2])col(j*p,2.8);w.p(bx(.5,3,.55),'#d9ceb4',.25,1.3,-.17);
fin(1.9,5.35,1,2.35,'c',GR);ferro(1.9,5.3,2.3,.85);fin(5,5.6,.95,1.95,'c',GR);fin(7.9,5.35,1.05,2.5,'c',GR);ferro(7.5,5.3,3.5,.95);for(const[s,b]of[[1.9,1.9],[7.5,3]])for(const e of[-1,1]){w.p(bx(.22,.34,.7),'#c9bda6',s+e*b*.38,5.0,.35);w.p(bx(.2,.25,.35),'#c9bda6',s+e*b*.38,4.75,.18)}
for(const s of[1.6,4.3,8.3])fin(s,10.1,.85,1.55,'c','#6d4a3c');cima(w,0,a1,H,'#e6d8b6',FE);plu(w,3.1,H,'#3a3c3e',3.1);plu(w,a1-.05,H,'#3a3c3e',.2);
// lampione a braccio
w.p(bx(.05,.05,1.1),FE,9.2,4.55,.6);w.p(new T.TorusGeometry(.28,.018,5,14,PI),FE,9.2,4.3,.1);w.p(new T.CylinderGeometry(.17,.1,.38,6),'#e9e4cf',9.2,4.25,1.1);w.p(new T.ConeGeometry(.22,.16,6),FE,9.2,4.52,1.1)}
// ======== casa macchiata con l'arco murato
{const c=(a1+a2)/2,W=a2-a1;par(a1,a2,H+.25,ST,[[c,W-.75,2.5,1.75]]);par(a1+.3,a2-.3,4.3,MA,[[c,3.15,2.62,0]],-.42,.44,3.2);w.p(bx(W-.7,.2,.5),'#4a2f24',c,2.72,-.15);
w.p(bx(.04,1.5,.02),'#c9b48a',c,4.9,.01);
for(const[s,y,A,h]of[[c+1.35,5.35,1,.85],[c-1.45,5.45,.75,.8]]){w.p(bx(A+.16,h+.16,.05),'#cbb993',s,y+h/2,.02);w.p(bx(A,h,.05),'#3a2420',s,y+h/2,.04);for(let r=0;r<5;r++)for(let k=0;k<4;k++)if((r+k)%2)w.p(bx(A/4-.02,h/5-.02,.05),'#a8644d',s-A/2+(k+.5)*A/4,y+(r+.5)*h/5,.06)}
fin(c+1.3,7,1.05,2.35,'v',BR);ferro(c+1.3,6.95,1.5,.45,'#2f6b57',1);w.p(bx(1.05,.7,.06),BR,c+1.3,9,.11);fin(c-1.5,7.35,.9,1.6,'c','#7a3b32');fin(c-1.4,10.05,.9,2.2,'v',BR);ferro(c-1.4,10,1.35,.42,'#2f6b57',1);fin(c+1.35,10.7,1,1.45,'c','#6d4a3c');
w.p(bx(1.9,.16,.14),'#5d4636',c-.15,8.85,.06,-.05);w.p(bx(1.05,.2,.16),'#6a5040',c-.1,6.5,.07,.5);cima(w,a1,a2,H+.25,'#cfc09a',FE)}
// ======== case arancio
{const q=(a3-a2),p=(a4-a3)/2;par(a2,a4,H,AR,[[a2+q/2,q-.66,2.79,1.35],[a3+p/2,p-.62,2.79,1.35],[a3+1.5*p,p-.62,2.79,1.35]],-.45,.5,5,2.78);for(const s of[a2+.1,a3,a3+p])col(s,2.8);w.p(bx(.75,.28,.06),'#b3a896',a2+.1,3.25,.08);
// nell'ultimo tratto la casa e' piu' alta e il portico e' quello misurato
const R=L-a4;par(a4,L,18.1,AR,[[a4+R/2,R-.84,2.75,1.43]],-.06,.13);w.p(bx(.45,3,.6),'#cbc2b0',L-.22,1.35,-.18);
for(const[a,b]of[[a2,a3],[a3,a4],[a4,L]])fas(w,a,b,4.75,'#d6996b',.08,.14);
// pianterreno alto: portefinestre ad arco coi balconcini
for(const s of[a3+p*.5,a3+p*1.5]){pfa(s,5.3,1.15,2.75);ferro(s,5.28,1.45,.2)}fin(a2+1,5.5,1,1.9,'a',GR);pfa(a2+2.75,5.3,1,2.5);ferro(a2+2.75,5.28,1.5,.6,FE,1);
for(const s of[a2+1,a2+2.75,a3+p*.5,a3+p*1.5])fin(s,8.7,.95,1.75,'a',GR);for(const s of[a2+1,a2+2.75,a3+p*.4,a3+p*1.5])fin(s,11.15,.85,1.25,s>a3?'a':'c',GR);ferro(a3+p*.5,8.66,1.3,.35,FE,1);
for(const[y,h,t]of[[5.5,2.1,'a'],[8.9,1.85,'a'],[12.1,1.7,'a'],[15,1.15,'v']])for(const s of[a4+1.15,L-1.15])fin(s,y,.95,h,t,GR);ferro(a4+R/2,5.25,3.3,.85);ferro(a4+1.15,12.05,1.5,.4);
cima(w,a2,a4,H,CO,FE,{mo:1});cima(w,a4,L,18.1,CO,FE,{mo:1});plu(w,a3,H,'#6b4a3c',3.4);plu(w,a4-.1,H,'#6b4a3c',3.4);
// targa ovale senza scritte
w.p(new T.CylinderGeometry(.62,.62,.08,24).rotateX(PI/2).scale(1.25,.85,1),'#c9b27a',a3+p,8.05,.08);w.p(new T.CylinderGeometry(.54,.54,.1,24).rotateX(PI/2).scale(1.25,.83,1),'#aeb9bd',a3+p,8.05,.1)}
// ======== vasi con le piante, sotto i portici
{const vaso=(s,o,r,h,c,n,a)=>{w.p(new T.CylinderGeometry(r,r*.66,h,14),c,s,h/2+.12,o);w.p(new T.CylinderGeometry(r*.9,r*.9,.04,14),'#4a3a2c',s,h+.11,o);for(let k=0;k<n;k++){const t=k*2.4,i=.25+.5*hsh(k,s*10|0,550),l=a*(.6+.4*hsh(k,s*10|0,551)),x=Math.cos(t)*i*l*.45,z=Math.sin(t)*i*l*.3;w.p(new T.CylinderGeometry(.02,.03,l*.6,5),'#5d7a3e',s+x*.35,h+l*.3,o+z*.35,-x*.25);w.p(new T.SphereGeometry(.5,8,5).scale(.26*a*.55,l*.5,.05).rotateX(z*.7).rotateY(t),['#4f7d3b','#639247','#3f6a34'][k%3],s+x,h+l*.72,o+z,-x*.55)}};
vaso((a1+a2)/2+1,.05,.42,.75,'#3f7a72',9,1.9);vaso(a1*.667+.75,.0,.4,.72,'#e4dfd3',8,1.9);vaso(a1/3+.55,.1,.24,.45,'#4d6b5f',7,.9);vaso(a2+.7,-.9,.25,.8,'#8d9294',8,.9);vaso(a3-.7,-.9,.25,.8,'#8d9294',7,1);
// fermata dell'autobus: palo arancio con due cartelli, senza scritte
const s=a2+.1,o=.95;w.p(new T.CylinderGeometry(.045,.045,2.9,10),'#e08a2c',s,1.45,o);w.p(new T.CylinderGeometry(.24,.24,.05,20).rotateX(PI/2),'#f1eee6',s,2.72,o+.02);w.p(bx(.46,.34,.05),'#e9a13a',s,2.38,o+.02);for(const y of[1.95,1.55])w.p(bx(.3,.34,.05),'#e6e8ea',s,y,o+.04)}
K.chiudi()}
