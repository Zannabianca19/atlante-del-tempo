// ======== DUOMO da dietro: tiburio ottagonale di mattoni e cappella ottagonale; pianta e altezza vere, disegno da due foto libere di Wikimedia Commons
for(const[P,cx,cz,H,y0,R,al,rot,anno,cr]of[[[[331.8,-494.2],[332.3,-489.5],[329.6,-485.9],[325.1,-485.3],[321.5,-488],[320.9,-492.5],[323.6,-496.1],[328.2,-496.9]],326.7,-491,25,16.2,6.75,2.7,.538,1550,1],[[[310.5,-511.2],[314.3,-508.3],[314.8,-503.9],[311.4,-499.5],[307.1,-499.2],[303.2,-502.1],[302.7,-506.9],[305.7,-510.8]],308.8,-505.2,16.8,10.4,6.9,2.5,.51,1480,0]]){
const q=HT(cx,cz);g=nasce(cx,cz,anno);for(let i=0;i<8;i++){const L=fronte(P[(i+1)%8],P[i],q),c=L/2,h=H-y0;
piano(L,y0,H,.06,'brick');for(const x of[.34,L-.34])B(x,.12,.62,.24,h-1,'cotto',y0);B(c,.14,L,.3,.3,'cotto',y0+.9);B(c,.16,L,.34,.28,'cotto',H-1.75);B(c,.12,L-1.4,.2,.7,'cotto',H-1.35);B(c,.24,L+.2,.5,.34,'cotto',H-.6);B(c,.36,L+.4,.74,.26,'cotto',H-.26);
const wy=y0+1.9,wh=H-1.75-wy-.5;for(const e of[-.62,.62]){RQ(c+e,wy-.12,.1,1.05,wh+.26,0,'cotto');vetro(c+e,wy,.13,.78,wh,2,4)}B(c,.16,2.7,.3,.16,'cotto',wy-.3)}
FR=[cx,cz,0,q-g.position.y];ad(new T.ConeGeometry(R,al,8),'raF',0,H+al/2-.02,0,rot);if(cr){CY(0,0,.42,.5,H+al-.3,'cotto');ad(new T.SphereGeometry(.24,8,6),'iron',0,H+al+.4,0);B(0,0,.07,.07,1.9,'iron',H+al+.5);B(0,0,.8,.07,.07,'iron',H+al+1.7)}fine()}
{const q=HT(301,-456);g=nasce(316,-445.5,1756);FR=[299.6,-455.7,-.641,q-g.position.y];B(19.32,-1.75,.16,2.75,17.2,'cream',-1);B(19.32,-1.75,.3,2.9,.3,'stone',16.1);fine()}
// ======== PIAZZA ALBERTI: ala superstite del chiostro, testata d'ingresso di Sant'Andrea, fianco della navata, sagrestia e pozzo; piante e altezze vere, disegno da foto libere di Wikimedia Commons (Geobia, 2013), misure delle aperture indicative
{const K='antico',ARC=(c,y,r,n=10,a0=Math.PI,a1=0)=>Array.from({length:n+1},(_,k)=>{const t=a0+(a1-a0)*k/n;return[c+Math.cos(t)*r,y+Math.sin(t)*r]}),dent=(L,y,p=.5)=>{B(L/2,.12,L,.24,.16,'cotto',y-.62);for(let k=0;k<L/p;k++)B((k+.5)*p,.16,p*.45,.3,.24,'cotto',y-.46);B(L/2,.24,L,.5,.2,'cotto',y-.22)},
occhio=(x,y,r,z=.1)=>{ad(new T.RingGeometry(r,r+.32,24),'cotto',x,y,z);tondo(x,y,z-.02,r);RQ(x,y-r,z+.02,.05,r*2,0,'iron');RQ(x,y-.025,z+.02,r*2,.05,0,'iron')};
// ---- chiostro
g=nasce(30,-285,1190);{const H=9.3,L=fronte([45.8,-270.8],[14.3,-299.4],8.6),x0=5.9,x1=L-9.05,n=9,p=(x1-x0)/n,r=p/2-.21,ys=2.65,P=[[0,-.6],[0,H],[L,H],[L,-.6],[x1,-.6],[x1,ys]];
for(let i=n-1;i>=0;i--)P.push(...ARC(x0+(i+.5)*p,ys,r,12,0,Math.PI));P.push([x0,ys],[x0,-.6]);spes(P,.5,K,0,0,-.45);
for(let i=0;i<n;i++){const x=x0+(i+.5)*p;spes(semi(x,ys,r+.3,r,0,Math.PI,14),.09,'cotto',0,0,.05)}
for(let i=0;i<=n;i++){const x=x0+i*p+(i===0?.16:i===n?-.16:0);B(x,-.2,.56,.56,.3,'stone',-.05);B(x,-.2,.44,.44,.12,'iBianco',.25);CY(x,-.2,.155,1.85,.36,'iBianco');CY(x,-.2,.2,.08,2.18,'iBianco');B(x,-.2,.4,.42,.16,'iBianco',2.26);B(x,-.2,.52,.52,.24,'iBianco',2.42)}
B((x0+x1)/2,-.2,x1-x0,.7,.18,'stone',-.12);
for(const x of[2.4,7.4,10.6,13.4,16.6,19.8,23.4,27.8,31.6]){apre(x,5.55,.07,.86,1.5,.43,'cotto');apre(x,5.65,.09,.56,1.25,.28,'dark');B(x,.1,.95,.2,.1,'stone',5.45)}
{const x=L-5;B(x,.1,1.9,.12,3.15,'iBianco',-.1);B(x,.15,2.1,.24,.16,'iBianco',3.05);RQ(x,0,.18,1.35,2.85,0,'pBruna');RQ(x,5.3,.07,1.4,2,0,'stone');RQ(x,5.4,.09,1.15,1.8,0,'dark');for(const e of[-1,1])B(x+e*.3,.13,.55,.06,1.8,'pBruna',5.4);B(L-1.6,.1,.9,.1,1.5,'stone',5.5);RQ(L-1.6,5.6,.16,.65,1.3)}
dent(L,H);B(L/2,.32,L+.3,1,.12,'coppo',H-.02);for(let k=0;k<L/.42;k++)B((k+.5)*.42,.8,.2,.14,.13,'coppo',H-.06);
// pareti interne del portico: intonaco vecchio e zoccolo di mattoni
const Q=8.6,int=(a,b,f)=>{const l=fronte(a,b,Q);B(l/2,-.1,l,.2,4.45,'iLatte',-.1);B(l/2,.02,l,.12,.9,K,-.1);f&&f(l)};
int([38.8,-271.9],[28.2,-281.4],l=>{for(const x of[l*.25,l*.72]){RQ(x,0,.09,1.25,2.35,0,'cotto');RQ(x,0,.11,1,2.2,0,'pBruna')}});int([26.1,-283.2],[18.2,-290.4],l=>{RQ(l*.5,0,.09,1.25,2.35,0,'cotto');RQ(l*.5,0,.11,1,2.2,0,'pBruna')});int([18.2,-290.4],[20.9,-293.2]);int([20.9,-277.7],[26.1,-283.2]);int([28.2,-281.4],[22.9,-275.9]);int([41.4,-274.7],[38.8,-271.9]);
fine()}
// ---- testata d'ingresso
g=nasce(60,-314.2,1472);{const H=15.5,L=fronte([67.2,-322.1],[52.9,-306.4],8.3),c=L/2,R=3.35,Y=9.2;
spes([[-.3,-.6],[-.3,H-3.4],[c,H+1.5],[L+.3,H-3.4],[L+.3,-.6],[c+R,-.6],...ARC(c,Y,R,16,0,Math.PI),[c-R,-.6]],.9,K,0,0,.05);
for(const e of[-1,1]){const q=Math.atan2(4.9,c+.3),l=Math.hypot(4.9,c+.3)+.5;const m=new T.BoxGeometry(l,.24,1.9);m.rotateZ(-e*q);ad(m,'coppo',c+e*(c+.3)/2,H-.8,.75);const t=new T.BoxGeometry(l,.4,.3);t.rotateZ(-e*q);ad(t,'cotto',c+e*(c+.3)/2,H-1.12,1.05)}
spes(semi(c,Y,R+.5,R,0,Math.PI,18),.14,'cotto',0,0,.95);for(let k=1;k<11;k++){const a=k*Math.PI/11;ad(new T.BoxGeometry(.5,.12,.7).rotateZ(a),'cotto',c+Math.cos(a)*(R-.05),Y+Math.sin(a)*(R-.05),.5)}
B(c,.1,2*R,.1,Y+.4,'antico',-.6);tondo(c,Y+.3,.14,R-.02,'antico');for(const s of[R-.6,R-1.25])ad(new T.RingGeometry(s-.12,s,20,1,0,Math.PI),'cotto',c,Y+.35,.18);
apre(c,-.1,.18,4,7.6,2,'cotto');apre(c,-.1,.21,3.4,7.2,1.7,'dark');B(c,.3,2*R,.4,.4,'stone',8.6);B(c,.32,2.9,.1,3.2,'wood',-.1);B(c,.36,.06,.1,3.2,'dark',-.1);
for(const e of[-1,1]){for(const d of[4.05,6.1,8.15,10.05]){const x=c+e*d,h=H-1.4-d*.44;B(x,1.02,.75,.24,h,K,-.3);B(x,1.06,.95,.34,.7,'cotto',-.3);B(x,1.06,.95,.34,.3,'cotto',Math.min(h-.5,9.1))}
const x=c+e*5.08;apre(x,4.1,.99,1.15,3.4,.57,'cotto');apre(x,4.2,1.01,.85,3.1,.42,K);RQ(x,1,.99,.95,1.6);B(x,1,1.2,.14,.12,'stone',2.65);const y=c+e*7.12;RQ(y,0,.99,1.15,2.3,0,'stone');RQ(y,0,1.01,.85,2.1,0,'wood');apre(y,4.6,.99,.9,1.7,.45,'cotto');apre(y,4.7,1.01,.6,1.4,.3);RQ(c+e*5.08,9.9,.99,.85,1.35)}
B(c-6.95,1,c-3.6,.34,.32,'cotto',3.25);B(c+6.95,1,c-3.6,.34,.32,'cotto',3.25);
fine()}
// parete alta col finestrone tondo
g=nasce(66.4,-309.5,1472);{const L=fronte([74.3,-318.1],[58.6,-301],8),c=L/2,H=27.3,y0=13;
spes([[-.2,y0],[-.2,H-2.6],[3,H-.6],[c,H+2.6],[L-3,H-.6],[L+.2,H-2.6],[L+.2,y0]],.35,K,0,0,.02);
for(const[A,D]of[[[-.2,H-2.6],[3,H-.6]],[[3,H-.6],[c,H+2.6]],[[c,H+2.6],[L-3,H-.6]],[[L-3,H-.6],[L+.2,H-2.6]]]){const l=Math.hypot(D[0]-A[0],D[1]-A[1])+.2,m=new T.BoxGeometry(l,.3,.9);m.rotateZ(Math.atan2(D[1]-A[1],D[0]-A[0]));ad(m,'cotto',(A[0]+D[0])/2,(A[1]+D[1])/2,.3)}
const oy=22.1,r=2.55;ad(new T.RingGeometry(r,r+.6,32),'stone',c,oy,.4);ad(new T.RingGeometry(r+.6,r+.95,32),'cotto',c,oy,.39);tondo(c,oy,.39,r);for(let k=-3;k<4;k++){const h=Math.sqrt(r*r-k*k*.49)*2;B(c+k*.7,.43,.06,.05,h,'lead',oy-h/2);B(c,.43,h,.05,.06,'lead',oy+k*.7)}
for(const e of[-1,1])for(const y of[17.6,20.8])RQ(c+e*7.6,y,.39,.55,.9);fine()}
// ---- fianco della navata: oculi, finestroni e contrafforti a vela sul tetto
g=nasce(47,-272.4,1472);{const L=fronte([56.2,-282.7],[38.2,-262.1],8.4),H=18.8;
for(const x of[2.2,5.6,15.2,25.4]){if(x!==5.6)spes(semi(x,13,2.35,1.3,.3,Math.PI-.3,12),.03,'cream',0,0,.04);occhio(x,13,.95)}
for(const x of[10.4,20.4]){apre(x,10.6,.06,3.3,5.4,1.65,'cotto');apre(x,10.7,.08,2.8,5,1.4,'cream');apre(x,10.9,.1,1.7,4,.85,'dark');for(const k of[1,2,3])B(x,.14,1.7,.04,.05,'iron',10.9+k*.9)}
for(let k=0;k<9;k++)for(const y of[9.4,12,16.6])if((k*7+y*3|0)%4)RQ(1+k*3.15,y,.05,.18,.22);
dent(L,H);for(let k=0;k<6;k++)ad(new T.ExtrudeGeometry(sago([[.1,-.2],[.1,1.5],[.9,1.75],[8.3,7.4],[8.3,-.2]]),{depth:.75,bevelEnabled:false}),K,.7+k*(L-2.1)/5,H,0,Math.PI/2);fine()}
// ---- sagrestia e casetta di mattoni
g=nasce(46,-286,1190);{const f1=(a,b,q,H,f)=>{const L=fronte(a,b,q);B(L/2,-.1,L+.1,.3,H+.4,K,-.4);dent(L,H,.36);B(L/2,.3,L+.4,.8,.1,'coppo',H);f(L)};
f1([45.5,-289.9],[41.5,-285.6],8.4,4.6,L=>{const x=L*.33;RQ(x,.35,.07,1.35,2.45,0,'cotto');RQ(x,.35,.09,1.05,2.2,0,'pBruna');for(let k=0;k<2;k++)B(x,.45+(1-k)*.0,1.9-k*.3,.9-k*.4,.18,'stone',k*.18-.02);const y=L*.75;apre(y,1.6,.07,1.15,1.75,.57,'cotto');apre(y,1.7,.09,.85,1.45,.42);for(const e of[-.2,.2])B(y+e,.12,.04,.04,1.4,'iron',1.7)});
f1([41.5,-285.6],[46.7,-280.5],8.4,4.6,L=>{RQ(L*.35,1.4,.07,1,1.5,0,'cotto');RQ(L*.35,1.5,.09,.75,1.25);RQ(L*.75,0,.07,1.15,2.3,0,'cotto');RQ(L*.75,0,.09,.9,2.15,0,'pBruna')});fine()}
// finestre delle cappelle basse
g=nasce(48,-282,1472);for(const[a,b,H,l]of[[[54.9,-288.8],[49.4,-293.9],7.7,[.3,.7]],[[49.4,-293.9],[45.5,-289.9],7.7,[.5]],[[50.8,-285],[41.4,-274.7],7.4,[.62,.85]]]){const L=fronte(a,b,8.4);for(const t of l){apre(L*t,4.9,.07,1.2,1.8,.6,'cotto');apre(L*t,5,.09,.85,1.5,.42)}dent(L,H,.4)}fine();
// pozzo
g=nasce(37.5,-290.5,1450);FR=null;{const y=HT(37.5,-290.5)-g.position.y;B(0,0,2.6,2.6,.14,'stone',y-.02);ad(new T.CylinderGeometry(.82,.95,.95,8),'stone',0,y+.58,0);ad(new T.CylinderGeometry(1,.9,.16,8),'iBianco',0,y+1.12,0);ad(new T.CylinderGeometry(.66,.66,.02,14),'iron',0,y+1.21,0);griglia([[[36.5,-291.5],[38.5,-291.5],[38.5,-289.5],[36.5,-289.5]]],.9,1450,{})}fine()}
// ======== SAN SEBASTIANO, fianchi e retro: mattoni a vista, fascia di pietra, tre absidi tonde coi nicchioni, loggetta rialzata a nord; piante e altezze vere, disegno da foto libere di Wikimedia Commons (settembre 2026), aperture indicative
g=id('sebastiano');{const K='cotL',P0=3,mondo=(x,z)=>[FR[0]+x*Math.cos(FR[2])+z*Math.sin(FR[2]),FR[1]-x*Math.sin(FR[2])+z*Math.cos(FR[2])],anello=(w,r,ys,c,t=.45,d=.16,m='stone',z=0)=>spes([...sestoA(w+2*t,r+t,12),...sestoA(w,r,12).reverse()],d,m,c,ys,z),occhio=(x,y,r)=>{ad(new T.RingGeometry(r,r+.2,20),'rosso',x,y,.05);tondo(x,y,.04,r)};
for(const M0 of MN.sebC){const pm=lati(M0);let q=0;for(const r of M0.r)for(let i=0;i<r.length;i++,q++){const A=r[i],E=r[(i+1)%r.length],L=Math.hypot(E[0]-A[0],E[1]-A[1]);if(L<.6||(pm.get(q)||0)>3||(A[0]<-431&&E[0]<-423))continue;const l=lato0(E,A);B(l/2,.08,l+.12,.2,.28,'stone',2.75);B(l/2,.05,l+.08,.12,.16,'rosso',2.55)}}
for(const[a,b,z]of[[[-397.9,612.8],[-408.5,607.6],-.2],[[-399.1,634.5],[-394.3,624.3],-1.2],[[-421.1,632.9],[-410.4,638.5],-.2]]){const L=lato0(a,b),c=L/2;CY(c,z,2.85,10.4,-.8,K);CY(c,z,2.95,.28,2.75,'stone');CY(c,z,3,.25,9.2,'rosso');CY(c,z,3.1,.28,9.45,'stone');CO(c,z,3.05,.7,9.73,'coppo');
apre(c,9.7,.05,3.5,4.1,1.75,'antico');anello(3.5,1.75,12.05,c,.34,.12,'rosso');for(const e of[-1,1])B(c+e*1.92,.06,.34,.14,2.35,'rosso',9.7);RQ(c,10.7,.08,.9,1.8,0,'dark');RQ(c,10.7,.1,.05,1.8,0,'iron');
griglia([[mondo(c-2.8,-1),mondo(c-2.8,1.4+z),mondo(c-1.5,2.6+z),mondo(c+1.5,2.6+z),mondo(c+2.8,1.4+z),mondo(c+2.8,-1)]],10,1460,{i:g.userData.i})}
{const L=lato0([-431.6,622.3],[-422.9,626.4]);for(const y of[4.6,9.8]){RQ(L*.72,y-.12,.04,.95,1.55,0,'rosso');RQ(L*.72,y,.07,.7,1.3);RQ(L*.72,y,.09,.05,1.3,0,'iron')}for(const x of[L*.3,L*.72])occhio(x,13.6,.38);apre(L*.45,.05,.05,1.5,2.1,.75,'rosso');apre(L*.45,.1,.08,1.15,1.8,.57);for(let k=-2;k<3;k++)B(L*.45+k*.22,.1,.03,.03,1.7,'iron',.1)}
// il riempimento fra torre e braccio nord
{const L=lato0([-411.5,610.95],[-414.6,609.45]);B(L/2,-.75,L+.2,1.6,15.6,K,-1.2);B(L/2,-.75,L+.5,1.9,.25,'coppo',14.4)}
// loggetta: fianco a nord con cinque arcate su colonnine, testata con cancello e scala
const archi=(L,n,y,H,d,P=[])=>{const p=(L-.7)/n,r=p/2-.17;P.push([0,P0-.1],[0,H],[L,H],[L,P0-.1],[L-.35,P0-.1],[L-.35,y]);for(let i=n-1;i>=0;i--)for(let k=0;k<=12;k++){const t=k*Math.PI/12,x=.35+(i+.5)*p;P.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}P.push([.35,y],[.35,P0-.1]);spes(P,d,K,0,0,-d);for(let i=0;i<n;i++)spes([...Array.from({length:13},(_,k)=>k*Math.PI/12).map(t=>[.35+(i+.5)*p+Math.cos(t)*(r+.2),y+Math.sin(t)*(r+.2)]),...Array.from({length:13},(_,k)=>Math.PI-k*Math.PI/12).map(t=>[.35+(i+.5)*p+Math.cos(t)*r,y+Math.sin(t)*r])],.06,'rosso',0,0,.01);
for(let i=1;i<n;i++){const x=.35+i*p;B(x,-d/2,.42,.42,.2,'stone',P0);CY(x,-d/2,.13,y-P0-.45,P0+.2,'iBianco');B(x,-d/2,.44,.46,.27,'stone',y-.26)}B(L/2,.04,L+.1,.16,.2,'stone',P0-.12);B(L/2,.06,L+.14,.24,.2,'rosso',H-.55);B(L/2,.1,L+.24,.36,.22,'stone',H-.3)};
{const L=lato0([-408.5,607.6],[-421.3,601.3]),H=7.9,t=Math.atan2(1.6,5.3);B(L/2,-.22,L,.44,P0+1,K,-1);archi(L,5,5.55,H,.44);B(L/2,-5,L,.2,7.4,K,2.4);B(L/2-1.35,-2.5,L-2.7,4.8,.18,'cotto',P0-.18);B(L-1.35,-4.95+.35,2.7,.7,.18,'cotto',P0-.18);
ad(new T.BoxGeometry(L+.9,.2,5.75).rotateX(t),'coppo',L/2+.05,8.75,-2.4);griglia([[mondo(0,0),mondo(L,0),mondo(L,-5),mondo(0,-5)]],8,1460,{i:g.userData.i})}
{const L=lato0([-421.3,601.3],[-423.6,605.9]),H=7.9,c=1.42;B(.17,-.22,.36,.44,P0+1,K,-1);B(L/2+1.2,-.22,L-2.45,.44,P0+1,K,-1);archi(L,2,5.55,H,.44);spes([[0,H],[L,H],[L,H+1.5]],.4,K,0,0,-.42);
for(let k=0;k<12;k++)B(c,-.7-k*.33,2.1,.34,.25*(k+1),'stone',0);for(let k=-5;k<6;k++)B(c+k*.18,-.1,.035,.035,2.7,'iron',.05);for(const y of[.25,1.4,2.55])B(c,-.1,2.05,.05,.06,'iron',y)}
FR=null}
// ======== SAN FRANCESCO, fianco est: torre merlata con bifore, cappella col rosone e i pinnacoli, finestre gotiche della navata; piante e altezze vere, disegno da foto libere di Wikimedia Commons (agosto 2026), misure delle aperture indicative
g=id('francesco');{const K='cotL',lancia=(x,y,h,w=.8)=>{apre(x,y-.15,.04,w+.5,h+.4,(w+.5)*.85,'rosso');apre(x,y,.07,w,h,w*.85);RQ(x,y,.09,.05,h*.92,0,'iron');B(x,.1,w+.5,.24,.12,'stone',y-.2)},
denti=(x0,x1,y)=>{for(let x=x0+.3;x<x1;x+=.62)apre(x,y,.05,.36,.7,.18,'rosso');B((x0+x1)/2,.08,x1-x0,.26,.16,'rosso',y+.78)},
guglia=(x,z,y)=>{B(x,z,1.35,1.35,.4,'rosso',y);ad(new T.CylinderGeometry(.5,.5,2.6,8),K,x,y+1.7,z);ad(new T.CylinderGeometry(.66,.66,.22,8),'rosso',x,y+3.05,z);ad(new T.CylinderGeometry(.38,.38,1.1,8),'stone',x,y+3.7,z);ad(new T.CylinderGeometry(.52,.52,.18,8),'rosso',x,y+4.3,z);ad(new T.ConeGeometry(.48,2.1,8),'rosso',x,y+5.4,z)};
{const r=[[[-410.8,-389.4],[-408.2,-392.7],[-407.3,-392],[-407.6,-391.6],[-406.4,-390.6],[-408.8,-387.7]]];MN.fraQ=[{r,H:9,B:8}];pianta('fraQ',9,{m:K,tm:'coppo',k:.3,cap:1.2,file:[[3.2,2.4,3,'a',.2]]});griglia(r,9,1369,{i:g.userData.i})}
// torre
for(const M0 of MN.fraT)for(const r of M0.r)for(let i=0;i<r.length;i++){const A=r[i],E=r[(i+1)%r.length],L=lato0(E,A),c=L/2;FR[3]=M0.B-g.position.y;for(const x of[.36,L-.36])B(x,.06,.76,.22,29.1,K);denti(.7,L-.7,20.1);denti(.7,L-.7,27.6);denti(.7,L-.7,13.2);
apre(c,21.9,.04,3.2,4.9,1.6,'rosso');apre(c,21.9,.06,2.7,4.6,1.35,K);for(const e of[-.62,.62])apre(c+e,21.95,.08,1.02,3.3,.51);tondo(c,25.5,.08,.27);B(c,.14,.16,.16,2.4,'stone',21.95);B(c,.16,.3,.3,.2,'stone',24.3);B(c,.14,3.2,.34,.18,'stone',21.72);RQ(c,16,.05,.34,1.5);
B(c,.08,L+.4,.4,.25,'rosso',29.1);for(let k=0;k<4;k++){const x=.42+k*(L-.84)/3;B(x,-.18,.78,.42,1.05,K,29.3);B(x,-.18,.88,.52,.12,'rosso',30.35)}}
// cappella col rosone
{const L=fronte([-410.1,-376.6],[-404.4,-383.5],7.9),c=L/2,H=14.9;spes([[0,H-1],[0,H+.1],[c,H+3.5],[L,H+.1],[L,H-1]],.55,K,0,0,-.5);for(const s of[-1,1]){const l=Math.hypot(c,3.4),t=Math.atan2(3.4,c);ad(new T.BoxGeometry(l+.3,.28,.95).rotateZ(-s*t),'rosso',c+s*c/2,H+1.95,-.2);for(let k=0;k<9;k++){const q=(k+.5)/9;apre(c+s*q*c,H+3.5-q*3.4-1.05,.08,.34,.68,.17,'rosso')}guglia(c+s*(c-.1),-.35,H-.4)}
const y=10.4;tondo(c,y,.05,1.75,'rosso');tondo(c,y,.07,1.5,'stone');tondo(c,y,.09,1.25);for(let k=0;k<8;k++)ad(new T.BoxGeometry(.95,.1,.1).translate(.68,0,0).rotateZ(k*Math.PI/4),'stone',c,y,.12);ad(new T.TorusGeometry(.26,.07,6,14),'stone',c,y,.12);for(const e of[-2.75,2.75])lancia(c+e,3.4,6.6,.95)}
// navata: finestre alte sopra il tetto della navatella
for(const[a,b]of[[[-449.6,-355.7],[-415.3,-398.3]],[[-428.9,-408.9],[-461.6,-368.3]]]){const L=fronte(a,b,7.8),n=9,p=L/n;for(let k=0;k<n;k++)if(L>40)lancia((k+.5)*p,13.3,3.5,.75);for(let k=1;k<n;k++)B(k*p,.1,.75,.26,7.6,K,11.4);denti(.5,L-.5,18.1)}
// navatella est
{const L=fronte([-435.8,-354],[-415.5,-379.9],7.8),n=6,p=L/n;for(let k=0;k<n;k++)lancia((k+.5)*p,2.6,2.7,.7);for(let k=1;k<n;k++){B(k*p,.25,.8,.6,7,K,-.8);B(k*p,.28,.9,.72,.2,'rosso',6.2)}denti(.4,L-.4,7)}
FR=null}
// ======== BIBLIOTECA TERESIANA: facciata sobria accanto al collegio, senza botteghe; disegno verosimile
{const q=7.3,A='stA',C='stC',a=[310.9,-156.5],b=[289.6,-171.8],n=7;prima(a,b,q,14,n,'priA',1310,1763,3.5*26.2/7);g=nasce(300.25,-164.15,1763);const L=fronte(a,b,q),p=L/n,xp=3.5*p;piano(L,-1.2,17.4,.12,A);piano(L,-1.2,1.1,.16,'stB');
for(let k=0;k<n;k++){const x=(k+.5)*p;if(k!==3){quadro(x,2,.13,1.5,2.5,C,'dark',.2);vetro(x,2.2,.17,1.15,2.1,3,5);B(x,.22,1.75,.32,.14,C,1.88);for(let e=-2;e<3;e++)B(x+e*.24,.3,.035,.035,2.3,'iron',2.1)}
quadro(x,7.2,.13,1.6,3.1,C,'dark',.2);vetro(x,7.4,.17,1.22,2.7,2,4,'cvC');B(x,.22,1.85,.32,.16,C,7.08);B(x,.22,1.9,.34,.16,C,10.5);quadro(x,13,.13,1.45,2,C,'dark',.16);vetro(x,13.16,.17,1.12,1.68,2,3,'cvC');B(x,.2,1.65,.3,.12,C,12.9)}
B(L/2,.17,L+.05,.28,.24,C,5.9);B(L/2,.14,L,.2,.16,C,11.9);for(const e of[-1,1])B(L/2+e*(L/2-.35),.14,.7,.22,15.8,C,.9);B(L/2,.24,L+.2,.46,.26,C,16.6);B(L/2,.42,L+.6,.86,.26,C,17.1);
quadro(xp,-.1,.13,1.9,3.7,C,'pBruna',.32);for(const e of[-1,1]){for(const y of[.3,1.5,2.7])quadro(xp+e*.47,y,.2,.66,.9,'dark','wood',.07);B(xp+e*1.12,.26,.3,.4,3.9,C,0)}B(xp,.4,2.9,.7,.22,C,3.95);RQ(xp,4.3,.2,2.3,.62,0,'stone');B(xp,.24,1.5,.06,.34,'stC',4.44);fine()}
// ======== PALAZZO ANDREANI: la Camera di Commercio e la Loggia dei Mercanti, 1911-1914
{const q=8.5,W=[46.1,-97.2],Sd=[62.5,-79.8],l0=Math.hypot(16.4,17.4),u=[16.4/l0,17.4/l0],nn=[u[1],-u[0]],D0=30.9,mv=(p,x,d)=>[p[0]+u[0]*x+nn[0]*d,p[1]+u[1]*x+nn[1]*d],E=mv(Sd,0,D0),N=mv(W,0,D0),LX=14.5,LD=19.2,H=14.6,P='anP',C='anC',M='anM',O='anO';
// prima del 1912: case qualsiasi al suo posto
for(const[a,b,n]of[[W,Sd,6],[Sd,E,8],[E,N,6],[N,W,8]])prima(a,b,q,11.5,n,'priA',1190,1912,a===W?11:13);g=nasce(65,-99,1190);g.userData.f=1912;{const L=fronte(W,Sd,q);ad(cone,'coppo',L/2,11.5,-D0/2,0,[L+1,3.6,D0+1])}fine();griglia([[W,Sd,E,N]],11.5,1190,{f:1912});
g=nasce(65,-99,1912);{const L=fronte(W,Sd,q);B(L/2,-(D0-LD)/2,L,D0-LD,H,M,0);B(LX+(L-LX)/2,-(D0-LD)-LD/2,L-LX,LD,H,M,0);B(LX/2,-(D0-LD)-LD/2,LX,LD,H-9.5,M,9.5);B(L/2,-D0/2,L,D0,1.2,P,-1.2);
B(LX/2,-(D0-LD)-LD/2,LX-.2,LD-.2,.14,'anV',9.4);for(let k=1;k<8;k++)B(LX/2,-(D0-LD)-LD*k/8,LX-.2,.18,.16,'wood',9.26);
// tetto e gronda di legno
B(L/2,-D0/2,L+4.8,D0+4.8,.16,'pBruna',H+.45);B(L/2,-D0/2,L+5,D0+5,.22,C,H+.6);ad(cone,'coppo',L/2,H+.8,-D0/2,0,[L+5.2,4.2,D0+5.2]);B(L/2,-D0/2,4.5,4.5,1.4,M,H+3.6);ad(cone,'coppo',L/2,H+5,-D0/2,0,[5.4,1,5.4])}
const colonna=(x,z,y,h,r,m=C)=>{B(x,z,r*2.8,r*2.8,.16,m,y);CY(x,z,r,h-.65,y+.16,m);ad(new T.CylinderGeometry(r*1.65,r*.95,.4,8),m,x,y+h-.33,z);B(x,z,r*3.4,r*3.4,.14,m,y+h-.13)},
// fascio di colonnine su due piani fra una campata e l'altra
fascio=x=>{B(x,.45,1.45,.9,1.5,P,-.3);B(x,.45,1.6,1,.18,C,1.2);for(const e of[-1,0,1])colonna(x+e*.4,.5,1.4,3.6,.16);B(x,.4,1.5,.85,.75,P,5);B(x,.45,1.65,1,.16,C,5.75);for(const e of[-1,0,1])colonna(x+e*.36,.42,5.95,2.9,.14);B(x,.35,1.3,.7,.4,C,8.85)},
bifora=(x,y,w=1.2,h=2.2)=>{quadro(x,y-.25,.1,w+.75,h+.75,C,'cvC',.14);RQ(x,y,.15,w,h);B(x,.3,w+.55,.35,.3,'iBianco',y-.2);colonna(x,.24,y+.08,h-.35,.07,'iBianco');for(const e of[-1,1])spes(semi(x+e*w/4,y+h-.32,w/4-.05,w/4+.04,0,Math.PI,8),.12,C,0,0,.14);B(x,.2,w+.1,.14,.22,C,y+h-.08);B(x,.26,w+.9,.3,.12,C,y+h+.42)},
arcone=(x,w=2.1)=>{const r=w/2;apre(x,6.05,.14,w,2.75,r,'dark');spes(semi(x,7.75,r,r+.38,0,Math.PI,12),.3,C,0,0,.1);colonna(x,.35,6.2,1.95,.13);for(const e of[-1,1])spes(semi(x+e*r/2,7.9,r/2-.12,r/2+.02,0,Math.PI,8),.14,C,0,0,.18);spes([[x-.3,8],[x-.5,9.35],[x+.5,9.35],[x+.3,8]],.45,C,0,0,.1);B(x,.35,w+.7,.6,.25,'iBianco',5.92);B(x,.4,.7,.6,.3,C,5.6)},
finT=x=>{spes([[-.95,0],[-.95,2.3],[-.6,2.75],[.6,2.75],[.95,2.3],[.95,0]],.05,C,x,2,.32);spes([[-.75,.12],[-.75,2.2],[-.5,2.55],[.5,2.55],[.75,2.2],[.75,.12]],.03,'dark',x,2,.38);for(let k=0;k<6;k++)B(x-.6+k*.24,.46,.045,.04,2.3,'iron',2.15);for(let k=0;k<8;k++)B(x,.46,1.45,.04,.045,'iron',2.2+k*.3);B(x,.5,2.3,.5,.2,C,1.85);B(x,.45,2.1,.4,.25,C,4.75);RQ(x,.35,.33,1.4,.6,0,C);RQ(x,.42,.35,1.2,.45)},
portaA=x=>{RQ(x,-.1,.33,2.3,4.9,0,C);RQ(x,-.1,.36,1.8,4.5,0,'pBruna');for(const e of[-1,1]){for(let k=0;k<4;k++)quadro(x+e*.45,.1+k*.75,.38,.72,.64,'dark','wood',.08);RQ(x+e*.45,3.25,.39,.72,.95)}B(x,.5,2.7,.5,.3,C,4.8)},
fasce=(x0,x1)=>{const w=x1-x0,c=(x0+x1)/2;spes([[x0,-1],[x0,5.4],[x1,5.4],[x1,-1]],.3,P,0,0,0);spes([[x0,5.4],[x0,9.5],[x1,9.5],[x1,5.4]],.08,O,0,0,0);spes([[x0,5.4],[x0,7.6],[x1,7.6],[x1,5.4]],.12,P,0,0,0);B(c,.3,w,.6,1.3,P,-.2);B(c,.3,w,.7,.16,C,1.1);B(c,.3,w,.5,.4,P,5.3);B(c,.35,w,.65,.16,C,5.7)};
// travi inclinate sotto la gronda
const travi=L=>{const n=Math.round(L/4.6);for(let k=0;k<=n;k++)ad(new T.BoxGeometry(.42,.44,2.35).rotateX(-.38),'cvC',.55+(L-1.1)*k/n,H-.02,1.2)};
const alto=L=>{B(L/2,.12,L+.2,.24,.14,C,9.45);for(let k=0;k<L*2.6;k++)B((k+.5)/2.6,.18,.2,.3,.2,'cotto',9.6);B(L/2,.16,L+.25,.34,.12,'cotto',9.8);B(L/2,.03,L,.06,.5,O,9.95);B(L/2,.03,L,.06,.35,O,H-1.1);for(let k=0;k<L*3;k++)B((k+.5)/3,.1,.16,.16,.16,C,H-.7);B(L/2,.12,L+.1,.24,.14,C,H-.5);const n=Math.round(L/4.6);for(let k=0;k<=n;k++){const x=.55+(L-1.1)*k/n;B(x,.25,.7,.45,1,C,H-1.75);B(x,.45,.55,.7,.4,C,H-.75)}travi(L)};
// loggia: archi larghi su colonne, con la cancellata
const loggia=(x0,n,w,aperto)=>{for(let k=0;k<n;k++){const c=x0+(k+.5)*w;arco(x0+k*w,x0+(k+1)*w,9.5,c,w/2-.38,6.5,.8,O,-.8,6.45,16);spes(semi(c,6.5,w/2-.4,w/2+.02,0,Math.PI,16),.95,C,0,0,-.87);if(k!==aperto){for(let j=0;j<Math.floor((w-1.2)/.2);j++)B(c-(w-1.2)/2+.1+j*.2,-.4,.035,.035,2,'iron',.1);for(const y of[.2,.8,1.4,2])B(c,-.4,w-1.1,.05,.05,'iron',y);for(let j=0;j<5;j++)ad(new T.TorusGeometry(.17,.025,4,10),'iron',c-1.4+j*.7,2.28,-.4)}}
for(let k=0;k<=n;k++){const x=x0+k*w;if(x<.2&&x0>0)continue;B(x,-.4,1.15,1.15,.35,P,-.1);B(x,-.4,.95,.95,1.75,P,.2);B(x,-.4,1.15,1.15,.18,C,1.95);colonna(x,-.4,2.13,4.35,.3)}};
{const L=fronte(W,Sd,q),p=L/5;fasce(0,L);alto(L);for(const k of[0,1,3,4]){const x=(k+.5)*p;finT(x);arcone(x);bifora(x,11)}for(const x of[.75,p,2*p-.35,3*p+.35,4*p,L-.75])fascio(x);const c=L/2;portaA(c);for(const e of[-1,1])colonna(c+e*1.35,.75,1.2,3.4,.17,'anG');B(c,.6,4,.9,.4,C,5);quadro(c,5.9,.34,3.6,7.6,C,'dark',.2);for(let k=0;k<5;k++)colonna(c-1.55+k*.775,.5,6.2,6.6,.11,'iBianco');for(let k=0;k<5;k++)B(c,.4,3.2,.05,.06,'cvC',7.2+k*1.15);B(c,.5,3.9,.5,.3,C,13.1);B(c,.6,3.9,.8,.35,C,5.75)}
{const L=fronte(Sd,E,q),pb=3.55,c=L/2,XB=[0,1,2].flatMap(k=>[(k+.5)*pb,L-(k+.5)*pb]);fasce(0,L);alto(L);for(const x of XB){const d=Math.min(x,L-x)/pb;if(d>2)portaA(x);else finT(x);arcone(x);bifora(x,11)}for(const x of[.75,pb,2*pb,3*pb,L-3*pb,L-2*pb,L-pb,L-.75])fascio(x);
for(const e of[-1,0,1]){const x=c+e*2.35;quadro(x,1.7,.34,2,3.2,C,'dark',.12);for(let k=0;k<7;k++)B(x-.75+k*.25,.45,.04,.04,2.9,'cvC',1.85);for(let k=0;k<9;k++)B(x,.45,1.7,.04,.04,'cvC',1.95+k*.33)}for(const e of[-1,1])colonna(c+e*1.18,.55,1.3,3.7,.2);B(c,.45,7.4,.7,.35,C,5);spes(semi(c,5.1,3.5,3.95,.36,Math.PI-.36,18),.6,C,0,0,.1);spes(semi(c,5.1,3.55,3.55,.41,Math.PI-.41,18).slice(0,19),.05,'dark',0,0,.34);for(let k=0;k<8;k++){const x=c-2.8+k*.8,h=Math.sqrt(Math.max(.1,3.5*3.5-(x-c)**2))-1.4;B(x,.45,.09,.08,h,'pBruna',6.5)}B(c,.45,5.2,.1,.09,'pBruna',7.5);B(c,.5,7.3,.7,.3,C,6.2);
quadro(c,10.65,.1,7,2.7,C,'dark',.15);for(let k=0;k<9;k++)colonna(c-3.2+k*.8,.3,10.95,2,.09,'iBianco');B(c,.32,7.1,.4,.3,'iBianco',10.6);B(c,.25,7.1,.35,.3,C,13)}
{const L=fronte(E,N,q),x0=L-LX,w=LX/3;fasce(0,x0);alto(L);portaA(2.3);finT(6.9);arcone(2.3);arcone(6.9);for(const x of[.75,4.6,x0-.55])fascio(x);for(let k=0;k<5;k++)bifora(k<2?2.3+k*4.6:x0+(k-1.5)*w,11);loggia(x0,3,w,1)}
{const L=fronte(N,W,q),w=LD/4,x1=LD,p=(L-LD)/3;alto(L);{for(let k=0;k<3;k++){const x=x1+(k+.5)*p;spes([[x1,-1],[x1,5.4],[L,5.4],[L,-1]],.02,P,0,0,0)}fasce(x1,L)}for(let k=0;k<3;k++){const x=x1+(k+.5)*p;k===1?portaA(x):finT(x);arcone(x);bifora(x,11)}for(const x of[x1+.55,x1+p,x1+2*p,L-.75])fascio(x);for(let k=0;k<4;k++)bifora((k+.5)*w,11);loggia(0,4,w,2);
// pareti interne arancioni con il portale verso gli uffici
B(LD-.06,-LX/2,.12,LX-.2,9.3,'anI',0);B(LD/2,-LX+.06,LD-.2,.12,9.3,'anI',0);B(LD/2,-LX+.1,LD-.2,.2,2.2,'anV',0);apre(LD/2,.0,-LX+.22,3.2,5.6,1.6,C);apre(LD/2,0,-LX+.25,2.4,5,1.2);for(const e of[-1,1])colonna(LD/2+e*1.7,-LX+.6,0,3.9,.2,'anG');B(LD/2,-LX/2,LD-.4,LX-.4,.06,'stone',.16);for(let k=0;k<3;k++)CY(4+k*5.6,-LX/2,.02,2,7.4,'iron'),palla(4+k*5.6,7.3,-LX/2,'iBianco',.22,.26,.22)}
fine();
const R=[W,Sd,E,mv(N,LX,0),mv(N,LX,-LD),mv(N,0,-LD)];griglia([R],H,1912,{});const sb=(p,h)=>griglia([[[p[0]-h,p[1]-h],[p[0]+h,p[1]-h],[p[0]+h,p[1]+h],[p[0]-h,p[1]+h]]],6,1912,{});for(let k=0;k<4;k++)sb(mv(N,Math.max(.4,k*LX/3),-.4),.55);for(let k=1;k<5;k++)sb(mv(N,.4,-k*LD/4),.55);
for(const k of[0,2])griglia([[mv(N,k*LX/3,-.55),mv(N,(k+1)*LX/3,-.55),mv(N,(k+1)*LX/3,-.25),mv(N,k*LX/3,-.25)]],2,1912,{});for(const k of[0,1,3])griglia([[mv(N,.25,-k*LD/4),mv(N,.55,-k*LD/4),mv(N,.55,-(k+1)*LD/4),mv(N,.25,-(k+1)*LD/4)]],2,1912,{})}
FR=null}
// ---- Ponte di San Giorgio: di legno dal 1199, in muratura e poi coperto fino al 1634, con ponte levatoio fino al 1922, oggi argine; guardando foto e cartoline libere su Wikimedia Commons e la foto aerea; misure delle epoche passate verosimili
{minori.nastri=[];const U=[.9437,-.3308],D=(s,o=0)=>[754.7+U[0]*s-U[1]*o,-524.1+U[1]*s+U[0]*o],SO=(x,z)=>{x-=754.7;z+=524.1;return[x*U[0]+z*U[1],z*U[0]-x*U[1]]},Y=s=>{const p=D(s);return HT(p[0],p[1])},
S0=-126,S1=472,G0=117,G1=133,W=4,
fronte=(a,b,q)=>{const L=lato0(a,b);FR[3]=q-g.position.y;return L},
apri=(s,y,f)=>{const p=D(s);g=nasce(p[0],p[1],y);if(f)g.userData.f=f},
fine=()=>{FR=null;g.userData.case=1;S.add(g);minori.push(g)},
asse=(s0,s1)=>fronte(D(s0),D(s1),Y((s0+s1)/2)),
arto=(p,q,r,m,r2=r)=>{const a=new T.Vector3(...p),d=new T.Vector3(...q).sub(a),l=d.length(),e=new T.CylinderGeometry(r2,r,l,6);e.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));ad(e,m,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2)},
semi=(x,y,r1,r2,a0,a1,k=8)=>{const p=[];for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r1,y+Math.sin(a)*r1])}for(let i=k;i>=0;i--){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r2,y+Math.sin(a)*r2])}return p},
arco=(x0,x1,H,c,r,y,d,m,z,b,n=9)=>{const p=[[x0,b],[x0,H],[x1,H],[x1,b],[c+r,b]];for(let k=0;k<=n;k++)p.push([c+Math.cos(Math.PI*k/n)*r,y+Math.sin(Math.PI*k/n)*r]);p.push([c-r,b]);spes(p,d,m,0,0,z)},
merli=(L,y,z,m)=>{const n=Math.max(2,Math.round(L/1.35));for(let k=0;k<n;k++)ad(codaG,m,.4+(L-.8)*k/(n-1),y,z,0,[.8,1.25,.45])},
urna=(x,y,z,m)=>{B(x,z,.6,.6,.35,m,y);ad(new T.LatheGeometry([[.12,0],[.1,.18],[.3,.45],[.34,.75],[.2,.95],[.1,1],[.14,1.12],[.02,1.35]].map(p=>new T.Vector2(p[0],p[1])),10),m,x,y+.35,z)},
// striscia di strada che segue il terreno, visibile solo nel suo periodo
via=(l,m,y,f)=>{const o=nastro(l,m);o.userData.y=y;if(f)o.userData.f=f;minori.nastri.push(o)},
riga=(s0,s1,o,w,p=20)=>{const l=[];for(let s=s0;s<s1+.01;s+=Math.min(p,Math.max(.5,s1-s0)))l.push(D(Math.min(s,s1),o));return[l,w]};

