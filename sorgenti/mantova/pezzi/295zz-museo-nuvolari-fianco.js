// ---- EX CHIESA DEL CARMELINO, oggi museo Nuvolari: il fianco lungo la via. Foto libera su Commons: Tournasol7 (4 novembre 2023, CC BY 4.0). La facciata e' in 170
// Veri: intonaco ocra consumato, zoccolo piu' chiaro rappezzato fino a 2,4 m, finestre senza cornice molto incassate, nicchie murate, capochiave di ferro, cinque lunette, tre pluviali scuri, grondaia grigia, ringhiera con siepe e cedro dalla parte del giardino. Verosimili: misure (calcolate dalla prospettiva), retro, punto esatto del cedro
{const K=minori.facciate(6.4,1),{PI,bx,muro,tela,macchie}=K,{muroC,int}=minori.ATT,FE='#26282a',VE='#2b3238',SG='#b5946e',
OC=tela(1024,512,(q,W,h)=>{q.fillStyle='#dcbd99';q.fillRect(0,0,W,h);macchie(q,W,h,['#cba67f','#e3c8a6','#c09d78','#d3b08a'],420,.15,1.9);for(let i=0;i<60;i++){q.globalAlpha=.09;q.fillStyle='#7d5f40';q.fillRect(hsh(i,1,295)*W,hsh(i,2,295)*h*.6,3+hsh(i,3,295)*12,40+hsh(i,4,295)*170)}q.globalAlpha=1}),
ZO=tela(1024,256,(q,W,h)=>{q.fillStyle='#e5cfb4';q.fillRect(0,0,W,h);macchie(q,W,h,['#ecd9c0','#dcc2a2','#e2cbae'],240,.22,1.5);/* umido grigio in basso */for(let i=0;i<260;i++){q.globalAlpha=.07;q.fillStyle=i%3?'#a99a88':'#8f8678';q.beginPath();q.ellipse(hsh(i,5,295)*W,h-hsh(i,6,295)**2*h*.42,10+hsh(i,7,295)*40,5+hsh(i,8,295)*16,0,0,7);q.fill()}q.globalAlpha=1}),
plu=(w,s,H)=>{w.p(new T.CylinderGeometry(.065,.065,H-2.5,8),FE,s,2.45+(H-2.5)/2,.24);w.p(bx(.1,.1,.4),FE,s,H-.1,.36);w.p(new T.CylinderGeometry(.065,.065,.3,8),FE,s+.08,2.38,.24,.7)},
// vano incassato: spalle in ombra e finestra in fondo
vano=(w,s,y,W,h)=>{w.p(bx(W,h,.04),SG,s,y+h/2,.09);w.p(bx(W*.62,h-.22,.04),VE,s+W*.17,y+h/2+.05,.11);w.p(bx(W,.16,.05),'#8c6b48',s,y+h-.08,.12);for(const k of[.2,.4,.6,.8])w.p(bx(W*.62,.04,.04),'#8d8a82',s+W*.17,y+h*k,.14);for(const k of[-.31,0,.31])w.p(bx(.04,h-.22,.04),'#8d8a82',s+W*.17+W*k,y+h/2+.05,.14);w.p(bx(W+.06,.07,.14),'#d9bd98',s,y-.03,.13)},
lun=(w,s,y,r,t)=>{const q=new T.Shape();q.moveTo(-r,0);q.lineTo(r,0);q.lineTo(r,t);q.absarc(0,t,r,0,PI,false);w.p(new T.ShapeGeometry(q,16),SG,s,y,.1);const z=new T.Shape(),a=r-.14;z.moveTo(-a,.06);z.lineTo(a,.06);z.lineTo(a,t);z.absarc(0,t,a,0,PI,false);w.p(new T.ShapeGeometry(z,16),'#3a3129',s,y,.12);for(let k=-3;k<4;k++){const x=k*a/4,g=t+Math.sqrt(a*a-x*x)-.06;w.p(bx(.035,g,.035),'#1d1a17',s+x,y+.06+g/2,.14)}w.p(bx(a*2,.04,.035),'#1d1a17',s,y+t,.14)},
gronda=(w,L,H)=>{w.p(bx(L,.16,.3),'#a58468',L/2,H-.4,.14);for(let s=.12;s<L;s+=.3)w.p(bx(.15,.13,.34),'#96735a',s,H-.27,.18);w.p(bx(L,.1,.46),'#8b6a52',L/2,H-.16,.22);w.p(bx(L+.1,.15,.17),'#5f6a66',L/2,H-.06,.5)};
// fianco: d si misura dall'angolo della facciata, come nella foto
{const w=muro([-243.4,456.5],[-228,421.4],.12),L=w.L,H=9.9,S=d=>L-d;muroC(w,0,L-.05,2.35,H,OC,.16,9);muroC(w,0,L-.05,-.7,2.4,ZO,.2,7);
vano(w,S(4),6.7,1.6,2.15);vano(w,S(12.6),6.7,1.5,2.15);vano(w,S(17.4),6.7,1.6,2.15);
for(const d of[3.35,12.4]){const q=new T.Shape(),r=.52;q.moveTo(-r,0);q.lineTo(r,0);q.lineTo(r,2.2);q.quadraticCurveTo(0,2.62,-r,2.2);w.p(new T.ShapeGeometry(q,10),'#b98f61',S(d),3.1,.1);w.p(bx(.1,2.2,.03),'#8c6b48',S(d)-r+.05,4.2,.11);w.p(bx(1.15,.07,.12),'#c9a67b',S(d),3.07,.12)}
for(const d of[6.3,10.5,15,20.1,24.1,27.4,31,34.6]){w.p(bx(.07,1.35,.07),FE,S(d),7,.13);w.p(bx(.15,.15,.12),FE,S(d),7.02,.15)}
for(let k=0;k<5;k++)lun(w,S(22+k*3.6),6.15,.95,.3);for(const d of[5.8,24.6,35.2])plu(w,S(d),H);gronda(w,L,H);
w.p(bx(.95,.42,.03),'#ded6c6',S(1.3),4.25,.11)}
// retro, non visibile nella foto
{const w=muro([-236.6,459.6],[-243.4,456.5],.12),L=w.L;muroC(w,0,L,2.35,9.9,OC,.16,9);muroC(w,0,L,-.7,2.4,ZO,.2,7);lun(w,L/2,6.15,.95,.3);gronda(w,L,9.9)}
// lato del giardino, non visibile: stesso intonaco, senza aperture inventate
for(const[a,b]of[[[-220.8,426.2],[-225.2,433.6]],[[-225.2,433.6],[-236.6,459.6]]]){const w=muro(a,b,.1),L=w.L;muroC(w,0,L,2.35,9.9,OC,.14,9);muroC(w,0,L,-.7,2.4,ZO,.18,7);gronda(w,L,9.9)}
// giardino: muretto, ringhiera e siepe; cedro
{const a=[-220,427.4],b=[-196,441],L=Math.hypot(24,13.6),u=[24/L,13.6/L],r=-Math.atan2(u[1],u[0]),P=(g,c,s,y,o,e=0)=>{const x=a[0]+u[0]*s-u[1]*o,z=a[1]+u[1]*s+u[0]*o;K.l.push([g,c,K.M(x,HT(x,z)+y,z,r+e)])},n=10;
for(let k=0;k<n;k++){const s=(k+.5)*L/n,l=L/n;P(bx(l+.02,.5,.3),'#bdb4a4',s,.05,0);for(const y of[.5,1.5])P(bx(l,.05,.05),FE,s,y,0);for(let i=0;i<2;i++)for(let j=0;j<2;j++)P(new T.IcosahedronGeometry(.62,1).scale(1.25,1.05,.75),['#3f5a2c','#4a6633','#375026'][(k+i+j)%3],s-l/4+i*l/2,.55+j*.5,.75,hsh(k,i,296)*3)}for(let s=.1;s<L;s+=.16)P(bx(.025,1.3,.025),FE,s,.95,0);
griglia([[a,b,[b[0]-.5,b[1]+.9],[a[0]-.5,a[1]+.9]]],1.6,1950,{});
const x=-214.5,z=436,y=HT(x,z),H=14.5;K.l.push([new T.CylinderGeometry(.14,.42,H,9),'#5d5148',K.M(x,y+H/2-.3,z,0)]);/* rami larghi e cadenti, a piani */
for(let k=0;k<78;k++){const t=(k+.5)/78,h=2.6+t*(H-2.6),R=(1-t)**.75*4.6+.35,d=R*(.3+.7*hsh(k,1,297)),g=k*2.4,px=x+Math.cos(g)*d,pz=z+Math.sin(g)*d,e=new T.IcosahedronGeometry(1,1),p=e.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),f=1+.35*(hsh(Math.round(X*50)+k,Math.round(Z*50),Math.round(p.getY(i)*50))-.5);p.setXYZ(i,X*f*(.75+R*.24),p.getY(i)*f*.5-.28*(X*X+Z*Z),Z*f*(.6+R*.16))}e.computeVertexNormals();K.l.push([e,['#4b5d48','#42543f','#566a53','#3b4b3a'][k%4],K.M(px,y+h-d*.16,pz,-g)])}}
K.chiudi()}
