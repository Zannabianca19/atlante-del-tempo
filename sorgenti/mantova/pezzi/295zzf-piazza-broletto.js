// ---- PIAZZA BROLETTO guardando due foto libere su Commons: Sebi1 (2007, pubblico dominio) e Qasinka (28 maggio 2022, CC0)
// Veri: il palazzo ocra con il balcone di pietra, i tre archi, i cantonali a bugne chiare e il pianterreno piu' scuro; la casa giallo chiara accanto all'arengario; le due case gialle a nord coi comignoli alti, il portoncino ad arco, la bottega con la tenda bianca; l'edificio basso ai piedi della torre, con le arcate cieche e le finestrelle in alto; i tavoli sotto gli ombrelloni color panna. Finestre messe dove le mostra la foto, misurate in pianta. Verosimili: la parte del palazzo verso il vicolo, nascosta nella foto
{const K=minori.facciate(8,1),{PI,bx,muro,tela,macchie,l,M}=K,{int,fas,cima,plu,muroC}=minori.ATT,FE='#26282a',faccia=minori.faccia(K),PB='#4a3026',CP='#e6d5a8',
OC=int('#d2a660','#c39650','#deb674',.18,170),OS=int('#b8935c','#a8834d','#c6a26c',.18,150),GC=int('#e2cd9d','#d4bc89','#ecdab0',.18,170),GO=int('#dab675','#caa562','#e6c58a',.18,160),GP=int('#e3cf9b','#d5c08a','#eddcb0',.16,140),SA=int('#d5bd9a','#c6ad88','#e2ccac',.2,150),ZG=int('#9c9484','#8b8374','#ada594',.3,120),
arco=(w,s,y,W,H,c,o,co,t=.22)=>{const f=(a,b)=>{const q=new T.Shape(),r=a/2;q.moveTo(-r,0);q.lineTo(r,0);q.lineTo(r,b-r);q.absarc(0,b-r,r,0,PI);q.lineTo(-r,0);return new T.ShapeGeometry(q,12)};if(co)w.p(f(W+2*t,H+t),co,s,y,o);w.p(f(W,H),c,s,y,o+.03)},
// persiane alla veneta aperte o chiuse, finestra scura
f2=(w,s,y,W,H,t)=>w.fin(s,y,W,H,t,PB,'',{le:'#cbb58a',da:'#d8c79c'}),
com=(w,s,H,h,o=-1.5)=>{w.p(bx(.85,h,.7),'#d9b674',s,H+h/2,o);w.p(bx(1.1,.16,.95),'#a87850',s,H+h+.05,o);w.p(bx(.95,.2,.8),'#c9a05f',s,H+h-.15,o)};
// ======== palazzo ocra
{const w=faccia([183.2,-270.4],[207.9,-292.5],.1),L=w.L,H=12.7,X=21.2;muroC(w,0,L,-.6,5.35,OS);muroC(w,0,L,5.35,H,OC);
const WX=[2.3,5.2,7.4,10.5,14.1,17.5,20.3,23.9,27.3,30.9];
WX.forEach((s,i)=>{const c=s===10.5;w.p(bx(1.25,2.75,.05),CP,s,7.95,.07);f2(w,s,c?5.9:6.75,1,c?2.9:2.25,i===0||i===1||i===5?'a':'c');w.p(bx(1.5,.12,.2),CP,s,9.38,.1);w.p(bx(1.15,.5,.05),CP,s,6.2,.07);w.p(bx(.95,.34,.05),'#c99c56',s,6.2,.1);f2(w,s,10.75,.75,.85,'c')});
// balcone di pietra coi pilastrini sulle due mensole, sopra l'arco di mezzo
{const s=10.5,y=5.75;w.p(bx(3.1,.18,1.05),'#cfc5b0',s,y-.09,.52);for(const e of[-1,1]){w.p(bx(.3,.55,.85),'#c3b8a2',s+e*1.15,y-.42,.4);w.p(bx(.3,.3,.45),'#b8ad97',s+e*1.15,y-.78,.24);w.p(bx(.26,.95,.26),'#d3c9b4',s+e*1.42,y+.47,.9)}for(let k=0;k<11;k++)w.p(new T.CylinderGeometry(.06,.085,.7,7),'#d3c9b4',s-1.15+k*.23,y+.4,.9);w.p(bx(3.05,.14,.3),'#dcd3bf',s,y+.9,.9);for(const e of[-1,1])w.p(bx(.16,.12,.85),'#dcd3bf',s+e*1.45,y+.9,.45)}
for(const s of[6,10.5,15.3]){arco(w,s,0,2.3,4.15,'#2c211c',.08,s===10.5?'#dcb75c':'#c9ab74',s===10.5?.34:.24);for(let k=1;k<6;k++)w.p(bx(.035,1.05,.03),'#57483c',s+Math.cos(k*PI/6)*.55,3+Math.sin(k*PI/6)*.55,.13,k*PI/6-PI/2);w.p(bx(2.3,.08,.05),'#57483c',s,2.95,.13);w.p(bx(.05,2.9,.04),'#120d0b',s,1.45,.13)}
for(const s of[2.3,12.9,18.2,22.4,25.9,29.6]){w.p(bx(1.5,2.5,.06),'#8c6d43',s,1.45,.07);w.p(bx(1.25,2.3,.06),'#262a2d',s,1.45,.1);w.p(bx(.06,2.3,.05),'#6a5136',s,1.45,.14);w.p(bx(1.25,.06,.05),'#6a5136',s,2,.14)}
fas(w,0,L,5.45,CP,.2,.3);fas(w,0,L,5.05,'#a07c48',.1,.24);fas(w,0,X,9.95,CP,.1,.22);
// cantonali a bugne alternate
for(const s0 of[0,X-.9])for(let k=0;k<9;k++)w.p(bx(k%2?.62:.95,.52,.12),CP,s0+(k%2?.31:.475),5.95+k*.56,.08);
cima(w,0,L,H,'#dfcb98',FE);for(const s of[4.1,8.9,X])plu(w,s,H,'#6a4a34',.3);com(w,5.5,H,2,-2.4);com(w,13.8,H,1.3,-2);com(w,24,H,1.8,-2);w.p(bx(3.2,1.7,3),'#a5715a',8.6,H+1.1,-5)}
// ======== casa giallo chiara accanto all'arengario, con la fascia scura dei locali
{const w=faccia([170.6,-259.3],[183.2,-270.4],.1),L=w.L,H=12.7;muroC(w,0,L,-.6,H,GP);for(const d of[2.2,6.3,10.4,14.5]){const s=L-d;f2(w,s,5.7,1.25,2.35,'a');f2(w,s,9.5,1,1.15,'c')}
for(const[c,W]of[[L-4.2,6.4],[4.2,6.4]]){w.p(bx(W,3.1,.08),'#2b2a2a',c,1.5,.08);w.p(bx(W,.55,.12),'#3c3531',c,3.25,.12);for(let k=0;k<4;k++){const s=c-W/2+(k+.5)*W/4;w.p(bx(W/4-.28,2.45,.05),k%2?'#54493c':'#6e5f4b',s,1.35,.13);w.p(bx(.05,2.45,.06),'#1a1919',s,1.35,.16)}}
for(const s of[L-6.1,L-1.7,3]){w.p(new T.CylinderGeometry(.42,.42,.09,22).rotateX(PI/2),'#26262a',s,3.6,.22);w.p(new T.CylinderGeometry(.33,.33,.11,22).rotateX(PI/2),'#ece9e0',s,3.6,.22)}
w.p(bx(.05,.05,.9),FE,L-7.9,4.9,.45);w.p(new T.CylinderGeometry(.17,.1,.4,6),'#e9e4cf',L-7.9,4.6,.85);w.p(new T.ConeGeometry(.22,.16,6),FE,L-7.9,4.88,.85);cima(w,0,L,H,'#d9c594',FE);plu(w,L-.15,H,'#4a3a30',.3);
const v=faccia([173.8,-255.9],[170.6,-259.3],.1);muroC(v,0,v.L,-.6,H,GP);f2(v,v.L/2,5.7,1.1,2.35,'c');f2(v,v.L/2,9.5,1,1.15,'c');cima(v,0,v.L,H,'#d9c594',FE)}
// ======== lato nord: casa giallo chiara col cornicione a dentelli
{const w=faccia([185.2,-291.2],[172.9,-302],.1),L=w.L,H=13.8;muroC(w,0,L,-.6,H,GC);muroC(w,0,4.9,-.6,1.25,ZG,.2,3);for(const[s,a,b]of[[1.1,'c','c'],[4.6,'c','c'],[6,'v','c'],[9.6,'v','c'],[13.4,'c','c']]){f2(w,s,9.05,.95,1.85,a);f2(w,s,5.1,.95,1.85,b);if(a==='v')w.p(bx(.95,.75,.1),'#d8a24e',s,10.45,.14);w.p(bx(.5,.28,.05),'#3b3026',s,12.35,.1)}
arco(w,3,0,1.15,2.95,'#33231b',.08,'#c9ab6c',.16);w.p(bx(.04,2.5,.03),'#150d0a',3,1.3,.13);
w.p(bx(2.6,3,.08),'#ded2ae',7.7,1.4,.07);w.p(bx(2.1,2.6,.06),'#2a221e',7.7,1.3,.12);for(const e of[-.5,.5])w.p(bx(.75,2.2,.05),'#7d5f38',7.7+e,1.25,.15);
// tenda bianca bombata
{const q=new T.Shape();q.moveTo(0,0);q.quadraticCurveTo(.05,-.95,.95,-1.05);q.lineTo(.95,-1.25);q.lineTo(.9,-1.25);q.lineTo(.88,-1);q.quadraticCurveTo(.1,-.85,0,-.1);const g=new T.ExtrudeGeometry(q,{depth:2.9,bevelEnabled:false});g.translate(0,0,-1.45);g.rotateY(-PI/2);w.p(g,'#f1eee6',7.7,3.7,.1)}
w.p(bx(1.8,2.8,.07),'#c9b88c',13,1.3,.07);w.p(bx(1.5,2.5,.06),'#2a2826',13,1.25,.11);w.p(bx(.05,2.5,.05),'#6d5a40',13,1.25,.15);
fas(w,0,L,12.85,'#efe0b4',.14,.24);for(let k=0;k<L/.42;k++)w.p(bx(.2,.26,.24),'#c9ab6c',(k+.5)*.42,13.2,.16);w.p(bx(L+.1,.14,.7),'#e9d9ac',L/2,13.45,.25);w.p(bx(L+.2,.12,1),'#8a5a42',L/2,13.62,.38);w.p(new T.CylinderGeometry(.08,.08,L,8).rotateZ(PI/2),FE,L/2,13.55,.88);plu(w,.15,H,'#4a3528',.3);plu(w,11.4,H,'#4a3528',.3);com(w,3.2,H,2.1);com(w,8.3,H,2.4);com(w,13.5,H,1.8);
w.p(bx(.05,.05,.9),FE,2,4.7,.45);w.p(new T.CylinderGeometry(.17,.1,.4,6),'#e9e4cf',2,4.4,.85);w.p(new T.ConeGeometry(.22,.16,6),FE,2,4.68,.85)}
// ======== casa ocra chiara fino al vicolo
{const w=faccia([193,-284.4],[185.2,-291.2],.1),L=w.L,H=11.6;muroC(w,0,L,-.6,H,GO);muroC(w,0,L,-.6,1.2,ZG,.2,3);for(const d of[.75,4,5.6,9.2]){f2(w,L-d,8,.95,1.65,'c');f2(w,L-d,4.95,.95,1.75,'c')}for(const d of[2.3,7.6]){const s=L-d;w.p(bx(1.7,2.7,.08),'#d3bd86',s,1.3,.12);w.p(bx(1.35,2.5,.06),'#26201c',s,1.25,.17);w.p(bx(1.9,.08,1),'#f0ede5',s,3,.55,0);w.p(bx(1.9,.22,.04),'#f0ede5',s,2.9,1.05)}cima(w,0,L,H,'#e2cb92',FE);plu(w,.15,H,'#4a3528',.3);com(w,2.6,H,2.1);com(w,7.9,H,2.3);com(w,9.1,H-.2,1.9);
const v=faccia([196.9,-288.8],[193,-284.4],.1);muroC(v,0,v.L,-.6,H,GO);for(const s of[1.5,4.3]){f2(v,s,8,.9,1.65,'c');f2(v,s,4.95,.9,1.75,'c')}cima(v,0,v.L,H,'#e2cb92',FE)}
// ======== edificio basso ai piedi della torre: due ordini, arcate cieche, attico con le finestrelle
{const giu=(w,A,C,sh)=>{const L=w.L,H=9.4;muroC(w,0,L,-.6,3.55,int('#ddd6c8','#cbc4b5','#ebe5d9',.25,140));muroC(w,0,L,3.55,H,SA);muroC(w,0,L,-.6,.5,ZG,.2,3);fas(w,0,L,3.7,'#c9b28e',.34,.36);fas(w,0,L,3.45,'#b9a27e',.12,.28);for(const s of C){const r=.72;w.p(bx(1.9,.1,.1),'#c3aa84',s,4.15,.07);arco(w,s,4.3,1.44,2.35,'#c9b08a',.07,'#e0cba9',.16)}for(const s of A){w.p(bx(1.2,1.95,.05),'#e0cba9',s,5.25,.07);w.fin(s,4.4,.9,1.65,'v','','',{le:'#6d5a48',da:'#cdb793'});w.p(bx(.85,.85,.05),'#dfcba8',s,7.55,.07);w.fin(s,7.2,.6,.68,'v','','',{le:'#6d5a48',da:'#cdb793'})}fas(w,0,L,6.9,'#e0cba9',.14,.26);for(const s of[.3,L-.3])w.p(bx(.5,3.1,.1),'#dfcba8',s,5.35,.08);fas(w,0,L,8.35,'#e3cfae',.18,.3);w.p(bx(L+.5,.14,.95),'#b59c78',L/2,8.95,.3);w.p(bx(L+.7,.12,1.25),'#6e4a38',L/2,9.1,.42);w.p(new T.CylinderGeometry(.07,.07,L+.5,8).rotateZ(PI/2),FE,L/2,9.05,1.05);for(const[s,W]of sh){w.p(bx(W,2.75,.08),'#26272a',s,1.45,.1);w.p(bx(W,.4,.14),'#3b2a24',s,3,.14);w.p(bx(W-.3,2.2,.05),'#6f6554',s,1.25,.15);w.p(bx(.06,2.2,.06),'#1d1d1f',s,1.25,.18)}};
{const w=faccia([148,-276.8],[155.4,-269.4],.1),L=w.L;giu(w,[L-1.4,L-4.7,L-6.7,L-9.3],[L-3.1,L-8],[[L-8.7,2.2],[L-5.2,1.9]]);plu(w,L-5.7,9,'#3a3532',.3)}
{const w=faccia([155.4,-269.4],[151.6,-265.6],.1),L=w.L;giu(w,[L/2],[],[]);w.ring(L/2,4.35,1.3,.4);w.p(bx(1,2.4,.08),'#4a3a30',L*.3,1.2,.1)}
{const w=faccia([145.3,-274.1],[148,-276.8],.1),L=w.L;giu(w,[L/2],[],[[L/2,1.7]])}}
// ======== tavoli all'aperto con gli ombrelloni quadrati color panna
{const PN='#efe6cf',SD='#2b2c2e',A=[183.2,-270.4],u=[.7452,-.6668],n=[-.6668,-.7452],P=(s,o)=>[A[0]+u[0]*s+n[0]*o,A[1]+u[1]*s+n[1]*o],r=Math.atan2(-u[1],u[0]);
const sedia=(x,z,a)=>{const y=HT(x,z)+.06,c=Math.cos(a),s=Math.sin(a),q=(g,h,d)=>l.push([g,SD,M(x+s*d,y+h,z+c*d,a)]);q(bx(.44,.05,.44),.45,0);q(bx(.44,.42,.05),.72,-.2);for(const e of[-.18,.18])for(const d of[-.18,.18])l.push([bx(.035,.45,.035),SD,M(x+c*e+s*d,y+.22,z-s*e+c*d,a)])};
for(const s of[-11.5,-7.6,-3.7,2.6,13,16.9]){const[x,z]=P(s,4.6),y=HT(x,z)+.06;l.push([new T.CylinderGeometry(.045,.045,2.75,8),'#8a6a48',M(x,y+1.37,z,0)],[bx(.6,.12,.6),'#8f8c86',M(x,y+.06,z,r)],[new T.ConeGeometry(2.55,.75,4,1,true).rotateY(PI/4),PN,M(x,y+2.85,z,r)],[new T.ConeGeometry(.2,.2,4).rotateY(PI/4),PN,M(x,y+3.28,z,r)]);for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]])l.push([bx(a?.03:3.6,.22,a?3.6:.03),'#e6dbc0',M(x+u[0]*a*1.8+n[0]*b*1.8,y+2.4,z+u[1]*a*1.8+n[1]*b*1.8,r)]);
for(const e of[-1,1]){const[tx,tz]=P(s+e*1.05,4.6);l.push([bx(1,.04,.8),'#f3f1ec',M(tx,y+.74,tz,r)],[bx(1.04,.24,.84),'#e9e6df',M(tx,y+.62,tz,r)],[bx(.08,.6,.08),SD,M(tx,y+.3,tz,r)]);for(const d of[-1,1]){const[a,b]=P(s+e*1.05,4.6+d*.72);sedia(a,b,Math.atan2(-n[0]*d,-n[1]*d))}}
griglia([[P(s-1.7,3.5),P(s+1.7,3.5),P(s+1.7,5.7),P(s-1.7,5.7)]],1.1,1950,{})}}
K.chiudi()}
