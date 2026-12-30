// ---- PIAZZA SANTA BARBARA: il recinto curvo attorno alla basilica, dalla litografia di Marco Moro (1852, scheda M0230-00208, Lombardia Beni Culturali):
// piano terra a bugne con archi e botteghe chiuse da portoni, finestrelle nella lunetta, finestre incorniciate fra due fasce, balaustra di pietra. Misure verosimili
{const P=[[457.2,-384.2],[444.3,-376.4],null,[442.9,-376.6],[430.25,-387.5],[424.15,-402.6],[424.1,-413.4],[424.05,-421]];
g=new T.Group();g.position.set(436,HT(436,-398),-398);g.userData={y:1572};mt.sbB=mt.bugnaR.clone();mt.sbB.color.set('#e0cda8').convertSRGBToLinear();if(mt.bugnaR.onBeforeCompile)mt.sbB.onBeforeCompile=mt.bugnaR.onBeforeCompile;mt.sbM=M('#cdbfa4');mt.sbC=M('#d9cfba');mt.sbW=M('#5d4631');
const arco=(w,k=10)=>Array.from({length:k+1},(_,i)=>{const t=Math.PI*(1-i/k);return[Math.cos(t)*w/2,Math.sin(t)*w/2]});
for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];if(!a||!b)continue;const L=lato0(a,b),n=i===6?2:i===7?1:Math.max(1,Math.round(L/4.2)),p=L/n,w=Math.min(2.7,p-1.1),ys=2.35,H0=4.55,z=.16,aperto=i===1;
const q=[[0,-1],[0,H0],[L,H0],[L,-1]];for(let k=n-1;k>=0;k--){const c=(k+.5)*p;q.push([c+w/2,-1],...arco(w).reverse().map(t=>[c+t[0],ys+t[1]]),[c-w/2,-1])}spes(q,z,'sbB',0,0,0);
for(let k=0;k<n;k++){const c=(k+.5)*p,big=i===4&&k===0;
spes([...arco(w+.55),...arco(w).reverse()],.08,'sbM',c,ys,z);for(const e of[-1,1])B(c+e*w/2,z/2+.03,.5,z+.14,.2,'sbM',ys-.2);B(c,z+.05,.42,.22,.75,'sbM',ys+w/2-.1);
if(!aperto){spes([[-w/2,-1],...arco(w).map(t=>[t[0],ys+t[1]]),[w/2,-1]],.02,'sbC',c,0,.01);if(big){spes([[-w/2,-1],...arco(w).map(t=>[t[0],ys+t[1]]),[w/2,-1]],.03,'sbW',c,0,.03);for(const e of[-.25,.25])RQ(c+e*w,.4,.075,w*.36,1.6,0,'wood')}
else{RQ(c,-.4,.045,w-.55,2.65,0,'sbW');B(c,.07,.05,.06,2.6,'dark',-.4);B(c,.07,w-.3,.12,.18,'sbM',2.25);RQ(c,2.75,.045,1.05,.62,0,'dark');for(const e of[-.3,0,.3])B(c+e,.07,.03,.03,.62,'iron',2.75)}}
// cornice liscia attorno alle finestre alte
for(const e of[-1,1])B(c+e*.93,.06,.2,.14,2.75,'sbC',5.4);B(c,.07,2.1,.16,.22,'sbC',8.12);B(c,.12,2.35,.3,.12,'sbM',8.34);B(c,.1,2.2,.26,.16,'sbM',5.2)}
B(L/2,.12,L+.1,.34,.26,'sbM',H0);B(L/2,.07,L,.2,.14,'sbC',H0+.26);
for(let k=0;k<=n;k++){const x=Math.min(L-.3,Math.max(.3,k*p));B(x,.05,.6,.13,4.5,'sbC',H0+.4)}
B(L/2,.1,L,.26,.4,'sbC',9.15);B(L/2,.3,L+.2,.72,.2,'sbM',9.95);
// balaustra
const Y=10.35;B(L/2,.25,L,.34,.16,'sbM',Y);B(L/2,.25,L,.34,.14,'sbM',Y+.86);for(let k=0;k<=n;k++){const x=Math.min(L-.25,Math.max(.25,k*p));B(x,.25,.46,.42,1.08,'sbM',Y)}
const m=Math.round(L/.38);for(let k=0;k<m;k++){const x=(k+.5)*L/m;if(Math.abs((x/p)%1-.0)<.06||Math.abs((x/p)%1-1)<.06)continue;CY(x,.25,.085,.7,Y+.16,'sbC')}
FR=null}
S.add(g);minori.push(g)}
