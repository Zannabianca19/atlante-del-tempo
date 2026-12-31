// ---- FORTE DI PIETOLE (dal 1808) e monte di Virgilio (prima): tracciato e quote. Posizione vera: la macchia d'alberi nella foto aerea. Forma indicativa: corona asimmetrica, terrapieni su tre lati, quattro bastioni, fossato, due porte (fonti in SEGRETI.md). Il disegno e' in 289h
const FORTE=(()=>{const A=[1272,2872],C1=[[1082,3022],[1218,3206],[1662,3112],[1668,2944]],E=[1612,2868],N=[A,...C1,E],P=[];
for(let i=1;i<N.length;i++){const a=N[i-1],b=N[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[u[1],-u[0]],q=(p,s,d)=>[p[0]+u[0]*s+n[0]*d,p[1]+u[1]*s+n[1]*d],m=L<200?50:60;// n guarda dentro
if(i===1)P.push(q(a,0,24));else P.push(a,q(a,m,9),q(a,m-7,32));if(i<N.length-1)P.push(q(b,-m+7,32),q(b,-m,9));else P.push(q(b,0,24))}
const box=[1010,2790,1740,3270],T0=[];P.forEach((p,i)=>{if(i)T0.push([P[i-1],p])});
// porte nelle due cortine: asse della strada che taglia il terrapieno
const mezzo=(k)=>{const a=P[k],b=P[k+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return{x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,u:[(b[0]-a[0])/L,(b[1]-a[1])/L]}},lun=T0.map(([a,b],k)=>[Math.hypot(b[0]-a[0],b[1]-a[1]),k]);
const dentro=(x,z)=>inP(x,z,P),dist=(x,z)=>{let d=1e9,k0=0;T0.forEach(([a,b],k)=>{const e=seg(x,z,a,b);if(e<d){d=e;k0=k}});return[d,k0]},sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const G=[];const F={P,T0,box,dentro,dist,G,H:(x,z,y)=>{if(x<box[0]||x>box[2]||z<box[1]||z>box[3])return 0;if(y<1808)return 5.2*Math.exp(-(((x-1395)/62)**2+((z-2985)/46)**2));const[d]=dist(x,z),i=dentro(x,z);for(const g of G){const ex=x-g.x,ez=z-g.z;if(Math.abs(ex*g.u[0]+ez*g.u[1])<3.4&&Math.abs(ex*g.u[1]-ez*g.u[0])<70)return 0}
if(i){return d<10?5.6:5.6*(1-sm((d-10)/13))}if(z<2874&&(x>1240&&x<1650))return 0;return d<17?0:2.6*(1-sm((d-21)/30))*sm((d-17)/2)}};
// si scelgono le due cortine piu' lunghe
lun.sort((a,b)=>b[0]-a[0]).slice(0,2).forEach(([,k])=>G.push(mezzo(k)));
F.zona=(x,z,m=0)=>x>box[0]+20-m&&x<box[2]-20+m&&z>box[1]+10-m&&z<box[3]-10+m;F.fosso=(x,z)=>{if(!F.zona(x,z)||dentro(x,z)||z<2874&&x>1240&&x<1650)return false;const d=dist(x,z)[0];return d<18};F.gola=[P[P.length-1],P[0]];return F})();
{const v=minori.alto;minori.alto=(x,z)=>FORTE.H(x,z,annoV)||v(x,z)}
