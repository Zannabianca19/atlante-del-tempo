// ---- PIAZZA SORDELLO, l'arredo di oggi, guardando una foto libera su Commons: Paolo Bean (29 aprile 2012, CC BY-SA 3.0)
// Veri: lampioni alti col collo a pastorale, paracarri di pietra, panche di blocchi bianchi, marciapiede di lastre scure davanti ai palazzi, bandiere sul balcone del Capitano. Verosimili: numero e posto esatto
{const K=minori.facciate(0),{PI,bx,M,l}=K,FE='#2f3331',ST='#c3b9a8',cy=(a,b,h,n=10)=>new T.CylinderGeometry(a,b,h,n),
p=(g,c,x,y,z,r=0,rx=0,rz=0)=>l.push([g,c,M(x,y,z,r,rx,rz)]),
fila=(a,b,d)=>{/* asse lungo il fronte, d metri verso la piazza */const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];return{L,u,r:Math.atan2(-u[1],u[0]),q:(s,e=d)=>[a[0]+u[0]*s-u[1]*e,a[1]+u[1]*s+u[0]*e]}},
ost=(x,z,r,h)=>griglia([[[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]]],h,1950,{}),
para=(x,z)=>{const y=HT(x,z)+.2;p(cy(.17,.2,.85,10),ST,x,y+.4,z);p(cy(.1,.17,.07,10),'#d2c9b9',x,y+.86,z);ost(x,z,.2,.9)},
panca=(x,z,r)=>{const y=HT(x,z)+.2;p(bx(1.9,.5,.6),'#d9d2c5',x,y+.22,z,r);p(bx(2.02,.09,.7),'#e6e0d4',x,y+.5,z,r);p(bx(1.9,.03,.62),'#a79f92',x,y+.3,z,r);ost(x,z,.6,.55)},
lamp=(x,z,r)=>{const y=HT(x,z)+.2,Y=(g,c,h,o=0)=>p(g,c,x+Math.sin(r)*o,y+h,z+Math.cos(r)*o,r);/* il collo sporge verso +z ruotato di r */
Y(bx(.8,.22,.8),'#d9d2c5',.09);Y(cy(.24,.33,.5,8),FE,.45);Y(cy(.27,.27,.1,8),FE,.72);Y(cy(.15,.22,.7,8),FE,1.1);Y(cy(.18,.18,.08,8),FE,1.48);Y(cy(.06,.11,5.6,8),FE,4.3);Y(cy(.12,.12,.1,8),FE,3.2);Y(cy(.1,.1,.1,8),FE,5.6);
Y(new T.TorusGeometry(.48,.045,6,18,PI).rotateY(-PI/2),FE,7.1,.48);for(const[h,o,R]of[[6.75,.22,.17],[6.95,.3,.1]])Y(new T.TorusGeometry(R,.022,5,12).rotateY(PI/2),FE,h,o);
Y(cy(.03,.03,.35,6),FE,6.95,.96);Y(cy(.07,.24,.2,12),FE,6.72,.96);Y(new T.SphereGeometry(.2,12,8),'#f2ecd8',6.52,.96);ost(x,z,.4,7)},
marc=(f,s0,s1,d0,d1)=>{const n=Math.ceil((s1-s0)/2),D=(s1-s0)/n;for(let k=0;k<n;k++)for(let j=0;j<2;j++){const W=(d1-d0)/2,q=f.q(s0+(k+.5)*D,d0+(j+.5)*W);p(bx(D-.03,.1,W-.03),['#8b8781','#96918a','#827e79'][(k*7+j*3)%3],q[0],HT(...q)+.14,q[1],f.r)}};
// lato dei palazzi: Bonacolsi, poi vescovado
const A=fila([218.1,-373.2],[242.9,-406.4],3.6),B1=fila([256.5,-423.5],[281.5,-456],3.4);
for(const f of[A,B1]){marc(f,.5,f.L-.5,.35,3.1);for(let s=2.2;s<f.L;s+=5.4)para(...f.q(s))}
for(const[f,s]of[[A,30],[B1,2],[B1,30]]){const q=f.q(s,4.3);lamp(...q,Math.atan2(-f.u[1],f.u[0]))}
for(const[f,s]of[[A,35],[A,23.4],[B1,7]])panca(...f.q(s,4.3),f.r);
// lato del Palazzo Ducale: davanti alla casa gialla, sotto gli alberi
const C=fila([281.5,-368],[262,-344.5],2.6);for(let s=1;s<C.L;s+=4.6)para(...C.q(s));for(const s of[3.4,12.4,21.6])panca(...C.q(s),C.r);{const q=C.q(.2,4.6);lamp(...q,Math.atan2(-C.u[1],C.u[0]))}
// bandiere sul primo balcone del Palazzo del Capitano
{const F=fila([324.7,-413.3],[285.1,-367.2],0),s=F.L*(1-7.18/11)-1.7,y=HT(305,-390)+9.5;for(const[e,c]of[[0,['#3c7a4c','#ece8de','#b23a3a']],[.75,['#2f4a8c','#2f4a8c','#2f4a8c']]]){const a=F.q(s+e,1.3),b=F.q(s+e,2.5),r=Math.atan2(-F.u[1],F.u[0]);p(cy(.02,.025,2.1,6),'#8a7a5c',(a[0]+b[0])/2,y+.75,(a[1]+b[1])/2,r,.62);for(let k=0;k<3;k++){const q=F.q(s+e,1.85+k*.24);p(bx(.03,1.05,.25),c[k],q[0],y+.25+k*.3,q[1],r)}}}
K.chiudi()}
