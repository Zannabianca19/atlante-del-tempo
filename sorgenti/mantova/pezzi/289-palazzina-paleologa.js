// ---- PALAZZINA DI MARGHERITA PALEOLOGA e capitello di San Giovanni Nepomuceno
// Palazzina: Giulio Romano, dal 1531, sopra un rivellino del castello, verso il lago, con un giardino pensile; demolita nel 1898-99.
// Dalle foto IMM-2s020-0001907 e IMM-2s010-0003130 (Lombardia Beni Culturali); misure e posizione stimate sulla foto, giardino verosimile
{const nasce=(x,z,y,f)=>{g=new T.Group();g.position.set(x,HT(x,z),z);g.userData={y,f};return g},chiudi=()=>{FR=null;S.add(g);minori.push(g);uni(g)},cop=(x,z,w,d,h,y)=>ad(cone,'coppo',x,y,z,0,[w,h,d]);
{const O=[535.6,-481.2],a=[-.546,-.837],n=[.837,-.546],W=(u,v)=>[O[0]+a[0]*u+n[0]*v,O[1]+a[1]*u+n[1]*v],y=1531,f=1899,C=W(16,7.6);nasce(C[0],C[1],y,f);const q=HT(...W(16,16))-g.position.y,lato=(p,r)=>{const L=lato0(p,r);FR[3]=q;return L},u0=9.5,u1=24.5,v0=1.2,v1=14.2,H=13.6;
const N=[[W(u0,v1),W(u1,v1),15,1],[W(u1,v1),W(u1,v0),13,2],[W(u0,v0),W(u0,v1),13,3]];
// giro giusto: verso l'esterno
for(let[p,r,,t]of N){let L=lato(p,r);const m=[(p[0]+r[0])/2-C[0],(p[1]+r[1])/2-C[1]];if(Math.sin(FR[2])*m[0]+Math.cos(FR[2])*m[1]<0){[p,r]=[r,p];L=lato(p,r)}
B(L/2,-.35,L,.7,H-1.9,'iSebB',1.9);B(L/2,-.35,L+.5,1.2,7.5,'antico',-5.6);B(L/2,.12,L+.7,.3,.22,'stone',1.85);for(const yy of[10.4,10.95])B(L/2,.12,L+.2,.24,.14,'cornice',yy);B(L/2,.25,L+.6,.55,.35,'cornice',H-.3);
for(const x of[.3,L-.3])B(x,.06,.6,.16,H-2,'cornice',2);
const k=t===1?4:3;for(let i=0;i<k;i++){const x=L*(i+.5)/k;if(t===2&&i===1){apre(x,4.3,.03,1.5,4.2,.75,'cornice');apre(x,4.4,.06,1.1,3.95,.55)}else{RQ(x,4.6,.03,1.5,2.9,0,'cornice');RQ(x,4.75,.06,1.1,2.5);for(const k of[0,.75,1.6])B(x,.09,1.1,.05,.06,'stone',5+k);B(x,.09,.06,.05,2.5,'stone',4.75);B(x,.12,1.8,.3,.16,'cornice',7.7)}RQ(x,11.4,.03,.95,1.25,0,'cornice');RQ(x,11.5,.06,.65,1)}
if(t===2){RQ(L*.75,2,.03,1.3,2.2,0,'cornice');RQ(L*.75,2,.06,1,2,0,'pBruna')}}
let L=lato(W(u0,v0),W(u1,v0));{const s=Math.sin(FR[2])*n[0]+Math.cos(FR[2])*n[1]>0?1:-1;cop(L/2,s*6.5,L+1.7,14.7,2.5,H+.05);B(L/2,s*6.5,L-.4,12.4,.3,'wood',H-.3);B(L*.3,s*9,.9,.9,2.2,'iSebB',H+.6);B(L*.3,s*9,1.15,1.15,.2,'cotto',H+2.7);B(L*.72,s*4,.9,.9,2.4,'iSebB',H+.6);B(L*.72,s*4,1.15,1.15,.2,'cotto',H+2.9);
// giardino pensile verso il ponte, sopra il muro del rivellino
}
{const p=[W(u0,v0+1),W(u0,v1),W(1.5,v1),W(1.5,v0+1)];for(let i=1;i<4;i++){let A=p[i],D2=p[(i+1)%4];if(i===3)break;let l=lato(A,D2);const m=[(A[0]+D2[0])/2-W(5.5,7)[0],(A[1]+D2[1])/2-W(5.5,7)[1]];if(Math.sin(FR[2])*m[0]+Math.cos(FR[2])*m[1]<0)l=lato(D2,A);B(l/2,-.3,l+.4,.7,8.6,'antico',-5.6);B(l/2,-.3,l+.6,.9,.18,'stone',2.95);if(i===1){apre(l/2,-.3,.1,2.6,2.6,1.3,'stone');apre(l/2,-.3,.13,2.1,2.35,1.05)}}
FR=null;const c=W(5.5,7.7);const e=new T.BoxGeometry(8,.3,12.4);ad(e,'bosso',c[0]-g.position.x,q+1.8,c[1]-g.position.z,Math.atan2(n[0],n[1]));for(let i=0;i<3;i++)for(const s of[-1,1]){const w=W(5.5+s*2.2,4+i*3.6);ad(new T.SphereGeometry(.95,8,6),'bosso',w[0]-g.position.x,q+2.7,w[1]-g.position.z)}}
griglia([[W(1.2,v0),W(u1+.2,v0),W(u1+.2,v1+.3),W(1.2,v1+.3)]],H,y,{f});chiudi()}
// capitello
{const D=(s,o)=>[754.7+.9437*s+.3308*o,-524.1-.3308*s+.9437*o],c=D(-92,6.6);nasce(c[0],c[1],1740,1945);FR=[c[0],c[1],Math.atan2(.3308,.9437),HT(...D(-92,0))-g.position.y];
B(0,0,3.6,3.6,8.4,'luM',-8.2);B(0,0,3.9,3.9,.2,'stone',.15);for(const x of[-1,1])for(const z of[-1,1]){B(x*1.45,z*1.45,.6,.6,3.1,'iSebB',.3);B(x*1.45,z*1.45,.75,.75,.18,'stone',3.2)}for(const[x,z,r]of[[0,1.45,0],[0,-1.45,Math.PI],[1.45,0,Math.PI/2],[-1.45,0,-Math.PI/2]]){B(x,z,r%Math.PI?.5:3.2,r%Math.PI?3.2:.5,.55,'iSebB',3.35);B(x,z,r%Math.PI?.3:2.3,r%Math.PI?2.3:.3,.75,'luM',.3)}
cop(0,0,4.6,4.6,1.25,3.9);B(0,0,.7,.7,.7,'stone',.35);ad(new T.LatheGeometry([[.34,0],[.36,.15],[.24,.9],[.28,1.25],[.12,1.42],[.15,1.6],[.02,1.78]].map(p=>new T.Vector2(p[0],p[1])),10),'cream',0,1.05,0);
griglia([[D(-93.9,4.7),D(-90.1,4.7),D(-90.1,8.5),D(-93.9,8.5)]],4,1740,{f:1945});chiudi()}}
