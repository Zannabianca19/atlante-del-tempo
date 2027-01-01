// ---- PIAZZA CASTELLO, l'arredo di oggi, guardando due foto libere su Commons: Giorgio Galeotti (2014) (CC BY 4.0) e Sailko (30 dicembre 2017, CC BY 3.0)
// Veri: telo rosso nell'arco d'ingresso al Castello (nella foto porta scritte e marchio, qui no), dissuasori di ferro davanti ai portici, panca di pietra, colonnina rossa dei biglietti, pennone con due drappi, cestino. Verosimili: numero e posto esatto
{const K=minori.facciate(0),{PI,bx,M,l}=K,cy=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n),FE='#33363a',p=(g,c,x,y,z,r=0,rx=0,rz=0)=>l.push([g,c,M(x,HT(x,z)+.16+y,z,r,rx,rz)]),
fila=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];return{L,r:Math.atan2(-u[1],u[0]),q:(s,e)=>[a[0]+u[0]*s-u[1]*e,a[1]+u[1]*s+u[0]*e]}},
diss=(x,z)=>{p(cy(.08,.08,.8,10),FE,x,.4,z);p(cy(.105,.105,.05,10),FE,x,.72,z);p(new T.SphereGeometry(.09,10,6,0,PI*2,0,PI/2),FE,x,.8,z)};
{const f=fila([469.9,-475.4],[468.7,-467.8]),w=Math.min(3.5,f.L-1.2),[x,z]=f.q(f.L/2,-.45);l.push([new T.CircleGeometry(w/2-.05,24,0,PI),'#a8322e',M(x,8.2+4.75-w/2+.02,z,f.r)])}
const N=fila([409.7,-492.8],[451.3,-504.5]),E2=fila([451.3,-504.5],[457.9,-483.8]);for(let k=0;k<9;k++)diss(...N.q((k+.5)*N.L/9,.75));for(let k=0;k<4;k++)diss(...E2.q((k+.5)*E2.L/4,.75));
{const q=N.q(N.L/9*1.5+.2,-4.55);p(bx(2.6,.1,.5),'#b9b2a5',q[0],.55,q[1],N.r);for(const e of[-1,0,1]){const k=N.q(N.L/9*1.5+.2+e*1.05,-4.55);p(bx(.16,.5,.44),'#a8a195',k[0],.28,k[1],N.r)}}
{const q=E2.q(E2.L-3.2,-1.2);p(bx(.75,1.95,.3),'#b2302b',q[0],1,q[1],E2.r);const k=E2.q(E2.L-3.2,-1.04);p(bx(.5,.62,.03),'#2c3338',k[0],1.4,k[1],E2.r);p(bx(.5,.3,.03),'#e9e4da',k[0],.75,k[1],E2.r)}
{const x=456.5,z=-470.5;p(cy(.3,.36,.16),'#8f8a82',x,.08,z);p(cy(.045,.06,5.2,8),'#dfe3e6',x,2.7,z);for(const[e,c]of[[-1,'#3f7d4a'],[1,'#b0362f']])for(let k=0;k<6;k++)p(bx(.3,.34,.02),c,x+e*(.2+.06*Math.sin(k*1.2)),4.95-k*.32,z+.05*Math.sin(k*1.9),.25*Math.sin(k),0,e*.12)}
{const q=E2.q(1.6,-1.2);p(cy(.3,.28,1,12),'#3d4a42',q[0],.5,q[1]);p(cy(.33,.33,.08,12),'#2e3832',q[0],1.04,q[1])}
K.chiudi()}
