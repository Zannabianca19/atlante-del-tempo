// ---- ARCATE DEL DUOMO e CASE SULLA ROTONDA
// Corridoio curvo su archi fra Palazzo Ducale e il Duomo: si vede nella veduta di Bertazzolo (1628) e in una foto del 1901, quando fu demolito
// (Lombardia Beni Culturali, scheda IMM-2s020-0001902). Data d'inizio ignota: qui dal 1600. Misure e numero degli archi stimati
{const nasce=(x,z,y,f)=>{g=new T.Group();g.position.set(x,HT(x,z),z);g.userData={y,f};return g},chiudi=()=>{FR=null;S.add(g);minori.push(g);uni(g)};
{const c=[344,-453.7],K=8,P=(t,r)=>{const a=Math.cos(t)*(12+r),b=Math.sin(t)*(13+r);return[c[0]+a*.785+b*.62,c[1]+a*.62-b*.785]},F0=1600,F1=1901;nasce(c[0],c[1],F0,F1);
for(let i=0;i<K;i++){const t0=Math.PI*i/K,t1=Math.PI*(i+1)/K;for(const e of[1,-1]){let a=P(t0,2*e),b=P(t1,2*e);if(e<0)[a,b]=[b,a];let L=lato0(a,b);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],n=[FR[0]+L/2*Math.cos(FR[2])+Math.sin(FR[2]),FR[1]-L/2*Math.sin(FR[2])+Math.cos(FR[2])],o=P((t0+t1)/2,3*e);if(Math.hypot(n[0]-o[0],n[1]-o[1])>1.2)L=lato0(b,a);FR[3]=HT(...m)-g.position.y;
const w=L-1.35,r=w/2,ys=3.9,p=[[0,-1],[0,10.4],[L,10.4],[L,-1],[L/2+r,-1],[L/2+r,ys]];for(let k=1;k<12;k++){const q=Math.PI*k/12;p.push([L/2+Math.cos(q)*r,ys+Math.sin(q)*r*1.18])}p.push([L/2-r,ys],[L/2-r,-1]);spes(p,.5,'cotL',0,0,-.5);
B(L/2,.06,L,.2,.28,'rosso',7.2);B(L/2,.1,L+.1,.4,.35,'rosso',10.2);RQ(L/2,8,.03,1.15,1.35,0,'rosso');RQ(L/2,8.12,.06,.85,1.1,0,'dark');for(const x of[0,L])B(x,.02,.75,.24,.3,'stone',ys-.25)}
const a=P(t0,0),b=P(t1,0),L=lato0(a,b);FR[3]=HT((a[0]+b[0])/2,(a[1]+b[1])/2)-g.position.y;B(L/2,0,L+.9,3.4,.45,'cotL',6.7);F(L/2,0,L+1.3,5.1,1.6,10.35,0,'coppo')}
for(let i=0;i<=K;i++)for(const e of[1,-1]){const q=P(Math.PI*i/K,1.75*e);griglia([[[q[0]-.7,q[1]-.7],[q[0]+.7,q[1]-.7],[q[0]+.7,q[1]+.7],[q[0]-.7,q[1]+.7]]],9,F0,{f:F1})}chiudi()}
// Case attorno alla Rotonda di San Lorenzo, chiusa nel 1579: davanti due piani sopra le botteghe con la tettoia, come nelle foto del 1907 (schede IMM-2s020-0001904 e 0001905);
// dietro e di fianco verosimili. La chiesa, senza tetto, era diventata un cortile
{const A=[94,-194.6],q=.70711,W=(u,v)=>[A[0]-q*u+q*v,A[1]+q*u+q*v],y=1579,f=1908;nasce(...W(11,8),y,f);const Q=()=>{FR=[A[0],A[1],Math.atan2(-q,-q),HT(...W(11,-6))-g.position.y]},sol=(u0,u1,v0,v1,h)=>griglia([[W(u0,v0),W(u1,v0),W(u1,v1),W(u0,v1)]],h,y,{f});Q();
B(10.5,2.9,21.4,4.6,9.2,'intonaco',-1);F(10.5,2.7,22,5.7,1.7,8.05,0,'coppo');sol(-.2,21.2,-5.2,-.6,9.5);
B(11.2,-19.3,20.4,4.4,9.4,'intonaco',-1);F(11.2,-19.3,20.9,5.3,1.6,8.3,0,'coppo');sol(1,21.4,17.1,21.5,9.5);
B(1.1,-8.8,2.8,17,8.4,'antico',-1);F(1.1,-8.8,17.4,3.6,1.1,7.3,Math.PI/2,'coppo');sol(-.3,2.5,.3,17.3,8);B(22.2,-8.6,2.5,18.5,8.8,'intonaco',-1);F(22.2,-8.6,18.9,3.3,1.1,7.7,Math.PI/2,'coppo');sol(20.95,23.45,-.6,17.9,8);
for(let k=0;k<7;k++){const x=1.75+k*2.92;for(const[yy,h]of[[4.05,1.5],[6.35,1.3]]){RQ(x,yy-.12,5.23,1.2,h+.24,0,'stone');RQ(x,yy,5.26,.9,h,0,'dark');if((k*3+(yy>5?1:0))%4){for(const e of[-1,1])B(x+e*.72,5.27,.46,.07,h,'persiana',yy)}}
RQ(x,0,5.23,2.45,2.85,0,'wood');RQ(x,.05,5.26,2.15,2.6,0,'dark');B(x,5.36,2.1,.3,.8,'wood',0)}
B(10.5,6.35,21.5,2.3,.1,'coppo',3.05);B(10.5,7.48,21.5,.12,.28,'wood',2.85);for(let k=0;k<8;k++)B(.25+k*2.92,7.42,.14,.14,3.1,'wood',0);
for(const[z,e]of[[-21.53,Math.PI]])for(let k=0;k<6;k++)for(const yy of[1.2,3.9,6.1]){const x=3+k*3.3;RQ(x,yy-.1,z,1.15,1.5,e,'stone');RQ(x,yy,z-.03,.85,1.3,e,'dark')}
for(let k=0;k<5;k++)for(const yy of[1.3,4.6]){const z=-1.6-k*3.6;RQ(23.48,yy-.1,z,1.1,1.5,Math.PI/2,'stone');RQ(23.51,yy,z,.8,1.3,Math.PI/2,'dark')}
const cx=12,cz=-7.8,giu=new T.CylinderGeometry(7.5,7.5,8,28,1,true);{const i=giu.index.array;for(let k=0;k<i.length;k+=3){const t=i[k];i[k]=i[k+1];i[k+1]=t}const n=giu.attributes.normal.array;for(let k=0;k<n.length;k++)n[k]*=-1}ad(giu.translate(0,3.6,0),'cotL',cx,0,cz);ad(new T.CylinderGeometry(8.55,8.55,8,28,1,true).translate(0,3.6,0),'cotL',cx,0,cz);ad(new T.RingGeometry(7.5,8.55,28).rotateX(-Math.PI/2).translate(0,7.6,0),'cotto',cx,0,cz);
chiudi()}
minori.rotCasa=y=>y>=1579&&y<1908}
