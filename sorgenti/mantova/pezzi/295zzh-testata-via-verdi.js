// ---- PIAZZA MANTEGNA, LA TESTATA DI VIA VERDI accanto a Sant'Andrea, guardando una foto libera su Commons: Zairon (2 ottobre 2018, CC BY-SA 4.0)
// Veri: le due case giallo chiaro col balcone lungo di ferro, le portefinestre grigie al primo piano, le persiane verdi ai piani alti con le ringhierine basse, il piano attico, le tende grigie dei negozi. Verosimili: misure, l'arco del portico a sinistra (nella foto lo copre un furgone)
{const K=minori.facciate(8.6,1),{PI,bx}=K,{int,fas,plu,muroC}=minori.ATT,FE='#3b3836',faccia=minori.faccia(K),w=faccia([27.3,-242.2],[16,-232],.1),L=w.L,m=5.05,
GA=int('#e6cd9c','#d8bd8a','#f0dbae',.16,180),GB=int('#e3ca98','#d4b985','#eed8aa',.16,160),VE='#1f5a48',GR='#8f9490',CO='#f1e7d2';
w.par(m,L,16.2,GA,[[L-1.15,1.68,2.75,1.45]],5);muroC(w,0,m,-.6,14.3,GB,.45);
const gro=(s,y,A)=>{w.p(bx(A,.14,.3),'#b7a079',s,y,.14);w.p(bx(A-.2,.1,.2),'#cdb68c',s,y-.12,.1)};
for(const s of[14.2,11.45,9.4,5.9,4.15,1.2]){const al=s>m;
/* primo piano: portefinestre grigie sul balcone */w.p(bx(1.2,2.75,.05),CO,s,5.65,.03);w.fin(s,4.3,.98,2.55,'c',GR,'');gro(s,7.35,1.6);
/* secondo piano */w.p(bx(1.15,2.6,.05),CO,s,9.25,.03);w.fin(s,8,.95,2.4,'c',VE,'');w.ring(s,8,1.15,.14);
/* terzo piano: persiane verdi rialzate a meta' */w.p(bx(1.1,2.15,.05),CO,s,12.05,.03);w.fin(s,11.05,.92,1.95,'v','','',{le:'#e8e0cf'});for(const e of[-1,1]){w.p(bx(.42,1.2,.06),VE,s+e*.24,12.4,.2);for(let k=1;k<8;k++)w.p(bx(.36,.02,.02),'#123a2e',s+e*.24,11.85+k*.15,.235)}w.ring(s,11.05,1.1,.12);
if(al){w.p(bx(.95,1.15,.05),CO,s,15.05,.03);w.fin(s,14.6,.75,.9,s<10?'c':'a',s<10?'#5f8a68':'#4a4038','')}}
// balcone lungo di ferro battuto, su mensoline di pietra
{const y=4.22,A=L-.25;w.p(bx(A,.13,1),'#cfc4ae',A/2,y-.07,.5);for(let k=0;k<10;k++)w.p(bx(.2,.24,.6),'#bdb19a',.6+k*(A-1.2)/9,y-.25,.3);for(const h of[.08,.3,.98])w.p(bx(A,.035,.04),FE,A/2,y+h,.97);const n=Math.round(A/.2);for(let k=0;k<=n;k++)w.p(bx(.02,.95,.02),FE,k*A/n,y+.5,.97);for(let k=0;k<n/2;k++)w.p(new T.TorusGeometry(.085,.012,4,9),FE,(k+.5)*A/(n/2),y+.64,.97);for(const e of[.02,A-.02])for(let k=0;k<5;k++)w.p(bx(.02,.95,.02),FE,e,y+.5,.1+k*.2)}
// negozi con le tende grigie
for(const[s,W]of[[2.55,4],[7.7,4],[11.3,2.2]]){w.p(bx(W+.3,3.2,.08),'#d8cdb6',s,1.45,.06);w.p(bx(W,2.85,.06),'#232628',s,1.35,.11);for(let k=1;k<4;k++)w.p(bx(.06,2.85,.06),'#585b5b',s-W/2+k*W/4,1.35,.15);w.p(bx(W,.06,.06),'#585b5b',s,2.25,.15);if(W>3){w.p(bx(W+.1,.05,1.45).rotateX(.62),'#8d9092',s,2.95,.72);w.p(bx(W+.1,.22,.04),'#7c7f81',s,2.43,1.3)}}
w.p(bx(L-2.5,.5,.1),'#a59a86',(L-2.5)/2,-.05,.07);
// cornici, gronde, pluviali, tetto dell'attico
fas(w,m,L,13.75,'#e9d6ab',.16,.34);w.p(bx(L-m,.1,.6),'#3f3a36',(L+m)/2,13.9,.2);w.p(bx(L-m+.2,.12,.8),'#55605c',(L+m)/2,16.2,.25);w.p(new T.CylinderGeometry(.08,.08,L-m,8).rotateZ(PI/2),'#4a5350',(L+m)/2,16.15,.66);
w.p(bx(m+.1,.12,.95),'#9a5a42',m/2,14.3,.3);w.p(bx(m,.16,.6),'#4b3a30',m/2,14.15,.2);plu(w,m+.06,14,'#5a3c2e',4.6);plu(w,8.1,13.7,'#5a3c2e',4.6);
for(const s of[7,12])w.p(bx(.45,.9,.45),'#a5573c',s,16.7,-1.2)
K.chiudi()}
