// ---- via Trieste: Casa del Bertani e le due case ai lati guardando una foto libera; il resto e' verosimile, i negozi stanno dove li segna OpenStreetMap
nuovo('iBert','#eebd9e',1);nuovo('iCorB','#e39a80',1);nuovo('pBert','#e6ddd0',1);nuovo('persB','#553630');nuovo('incB','#b9ad9c');
const tsS=strada(243,262,[
[[251,172.6],[248.6,195.1],19.8,1450,[ca(11.2,'iTort','pVerdeS','fpf',4,12.6,'c',{cam:[.4]}),ca(11.4,'iPagl','pRossa','ffpf',4,12.6,'a',{cam:[.6]})]],
[[248.6,195.1],[247,212.7],21.8,1600,[{w:17.7,c:'iBert',p:'persB',lis:1,f:[],cam:[.3,.75]}]],
[[247,212.7],[245.9,230.6],17.5,1600,[ca(8.9,'iCorB','pBruna','sps',3,10.3,'c',{t:'tEcru',cam:[.5]}),ca(9,'iOcra','pVerdeS','psf',3,10.3,'c')]],
[[245.9,230.6],[244.7,249.1],17.9,1450,[ca(9.2,'iCrema','pVerdeS','fpf',3,10.8,'a',{cam:[.4]}),ca(9.3,'iTerra','pVerdeS','fps',3,10.8,'c')]],
[[243.3,261.3],[240.7,281.6],18.3,1450,[ca(10.2,'iPagl','pBruna','fpf',4,11.2,'c',{cam:[.3]}),ca(10.3,'iTort','pVerdeS','fpff',4,11.2,'c',{cam:[.7]})]],
[[240.7,281.6],[239.3,293.3],18.3,1450,[ca(11.8,'iRosa','pVerdeS','fpf',4,11.3,'c',{b:[[.375,5.25,1.9]]})]],
[[239.3,293.3],[238.2,302.6],16.7,1450,[ca(9.4,'iAvor','pBruna','pff',3,9.7,'c',{cam:[.5]})]],
[[238.2,302.6],[236.7,312.8],19.7,1450,[ca(10.3,'iMatC','pVerdeS','fpf',4,12.7,'c')]],
[[236.7,312.8],[234.7,327.2],19.4,1450,[ca(7.2,'iCorda','pVerdeS','fp',3,12.5,'a',{cam:[.5]}),ca(7.3,'iOcra','pBruna','pf',3,12.5,'c')]],
[[234.7,327.2],[231.7,347],16.6,1450,[ca(10,'iCrema','pVerdeS','fpf',4,9.8,'c',{cam:[.4]}),ca(10,'iPesca','pBruna','ffp',4,9.8,'c',{cam:[.6]})]]]);
strada(230,270,[
[[240.1,179.4],[240.5,170.6],18.6,1600,[ca(8.8,'iOcra','pVerdeS','sp',3,11.4,'c',{cam:[.5]})]],
[[239.6,187.6],[240.1,179.4],15.2,1450,[ca(8.2,'iRosa','pBruna','sp',3,8,'c')]],
[[239.2,197.7],[239.6,187.6],18.4,1450,[ca(10.1,'iCrema','pVerdeS','sps',3,11.2,'c',{t:'tVerde',cam:[.4]})]],
[[237.8,215.7],[239,201.7],16.8,1600,[ca(7,'iTort','pBruna','fp',3,9.6,'a'),ca(7.1,'iMatC','pVerdeS','pf',3,9.6,'c',{cam:[.6]})]],
[[236.5,230.3],[237.8,215.7],17.9,1450,[ca(7.3,'iPagl','pVerdeS','sp',3,10.7,'c',{cam:[.4]}),ca(7.4,'iAvor','pBruna','pf',3,10.7,'c')]],
[[235.4,241.9],[236.3,232.7],17.6,1450,[ca(9.2,'iCorda','pVerdeS','fps',3,10.4,'c')]],
[[234.7,253],[235.4,241.9],19.9,1450,[ca(11.1,'iTerra','pVerdeS','fpf',4,12.7,'c',{cam:[.3]})]],
[[234.1,261.5],[234.7,254.8],16.1,1450,[ca(6.7,'iGiallo','pBruna','sp',2,8.9,'c',{t:'tRossa'})]],
[[233,269.6],[234.1,261.5],19.1,1450,[ca(8.2,'iRosa','pVerdeS','pf',3,11.9,'a',{cam:[.5]})]],
[[232,276.2],[233,269.6],22,1450,[ca(6.7,'iAvor','pVerdeS','fp',2,14.9,'c')]],
[[224.5,319.4],[231.4,280],19,1450,[ca(10,'iOcra','pBruna','fpf',4,11.9,'c',{cam:[.4]}),ca(10,'iTort','pVerdeS','ffp',4,11.9,'c'),ca(10,'iCrema','pVerdeS','fpf',4,11.9,'a',{cam:[.6]}),ca(10,'iTerra','pVerdeS','pff',4,11.9,'c',{cam:[.3]})]],
[[222.2,332.9],[224.5,319.4],20.3,1450,[ca(6.8,'iPagl','pVerdeS','pf',2,13.3,'c',{cam:[.5]}),ca(6.9,'iGriB','pBruna','fp',2,13.3,'c')]],
[[218.3,352.4],[221.6,335.9],19.2,1600,[ca(8.4,'iPesca','pVerdeS','sps',3,12.3,'c',{t:'tEcru',cam:[.4]}),ca(8.4,'iCorda','pBruna','sp',3,12.3,'c')]],
[[213.2,366.9],[217.8,354.9],18.3,1450,[ca(12.9,'iMatC','pVerdeS','fpss',4,11.4,'c',{t:'tVerde',cam:[.5]})]]]);
// Casa del Bertani (1554-1556): colonna ionica intera a sinistra, la stessa colonna in sezione a destra
g=tsS[1600];{const L=lato0([248.6,195.1],[247,212.7]),H=14.6,P='pBert',X=[.09,.295,.475,.655,.89].map(r=>r*L),c=X[2],
cor=(x,y,w,h,s)=>{for(const e of[-1,1])B(x+e*(w/2+s/2),.06,s,.16,h+s,P,y);B(x,.06,w,.16,s,P,y+h)},
per=(x,y,w,h)=>{for(const e of[-1,1]){B(x+e*w/4,.1,w/2-.03,.08,h,'persB',y);for(let k=1;k<h/.24;k++)B(x+e*w/4,.15,w/2-.14,.03,.05,'pBruna',y+k*.24)}},
zoc=(a,b)=>{B((a+b)/2,.06,b-a,.2,2,P,-.3);B((a+b)/2,.1,b-a,.3,.12,P,1.7)};
zoc(0,c-1.75);zoc(c+1.75,L);for(const[y,h,d]of[[5.15,.16,.24],[5.4,.3,.16],[5.75,.14,.3],[6.75,.1,.16]])B(L/2,d/2,L,d,h,P,y);
X.forEach((x,i)=>{if(i!==2){RQ(x,2.05,.05,1.1,2.45,0,'dark');cor(x,1.95,1.1,2.55,.2);inf(x,2.05,1.1,2.45);B(x,.12,1.7,.3,.1,P,4.72);RQ(x,.25,.17,1.05,.7,0,'dark');for(let k=-2;k<3;k++)for(const e of[-1,1])ad(new T.BoxGeometry(.025,.74,.025).rotateZ(e*.5),'iron',x+k*.17,.6,.19)}
cor(x,6.85,1.05,2.55,.17);per(x,6.85,1.05,2.55);B(x,.16,1.75,.4,.12,P,9.78);B(x,.1,1.5,.26,.12,P,9.66);B(x,.12,1.5,.3,.1,P,6.75);for(const e of[-1,1])B(x+e*.75,.05,.16,.12,.85,P,5.9);
cor(x,10.75,1,1.75,.12);per(x,10.75,1,1.75);RQ(x,13.32,.04,1.1,.2,0,'iCorB')});
B(L/2,.1,L,.22,.22,P,10.35);B(L/2,.14,L,.3,.1,P,10.57);B(L/2,.1,L,.2,.28,P,12.85);B(L/2,.18,L,.38,.2,P,13.75);for(let k=0,n=Math.round(L/.26);k<n;k++)B((k+.5)*L/n,.3,.13,.2,.14,P,13.62);B(L/2,.32,L,.66,.3,P,13.95);
// lapidi con i passi di Vitruvio sotto le due finestre accanto al portone
for(const i of[1,3]){B(X[i],.18,1.35,.06,.6,'lapB',1.05);for(let k=0;k<6;k++)B(X[i],.215,1.15,.012,.02,'incB',1.55-k*.085)}
// portone ad arco fra due lesene e balcone su mensole
for(const e of[-1,1]){B(c+e*1.5,.14,.5,.4,5.2,P,-.1);B(c+e*1.5,.18,.62,.5,.2,P,4.35)}RQ(c,-.1,.05,2.5,5.2,0,P);apre(c,-.1,.08,2.05,4.2,1.02,'persB');B(c,.11,.05,.05,4.1,'pNera',-.1);for(const e of[-1,1])for(let y=0;y<3;y++)RQ(c+e*.5,.2+y*.95,.11,.68,.75,0,'pBruna');
{const x=(X[1]+X[2])/2-.02,w=X[2]-X[1]+1.9;for(const e of[-1,1]){B(x+e*(w/2-.45),.45,.35,.9,.4,P,5.35);B(x+e*(w/2-.45),.25,.35,.5,.35,P,5.05)}B(x,.55,w+.2,1.2,.2,P,5.75);ringh(x,5.95,w,1.05);for(let k=0,n=Math.round(w/.6);k<n;k++)ad(new T.TorusGeometry(.16,.018,4,12),'iron',x-w/2+(k+.5)*w/n,6.45,1.05)}
// colonna intera, scanalata, su piedistallo
{const x=.195*L;B(x,.42,1.15,1.05,1.5,P,-.3);B(x,.42,1.3,1.2,.14,P,1.15);for(const[r,h,y]of[[.52,.14,1.29],[.45,.1,1.43],[.5,.12,1.53]])CY(x,.42,r,h,y,P);CY(x,.42,.38,4.35,1.65,P);for(let k=0;k<14;k++){const a=-Math.PI/2+(k+.5)*Math.PI/14*1.0;B(x+Math.sin(a)*.385,.42+Math.cos(a)*.385,.035,.035,4.1,'incB',1.8)}
CY(x,.42,.44,.12,5.95,P);CY(x,.42,.46,.12,3.6,P);for(const e of[-1,1]){ad(new T.CylinderGeometry(.21,.21,.8,14).rotateX(Math.PI/2),P,x+e*.4,6.2,.42);ad(new T.TorusGeometry(.12,.035,6,12),'incB',x+e*.4,6.2,.83)}B(x,.42,.95,.85,.16,P,6.2);B(x,.42,1.15,1.05,.16,P,6.38);
const u=[(247-248.6)/L,(212.7-195.1)/L],Q=(a,b)=>[248.6+u[0]*a-u[1]*b,195.1+u[1]*a+u[0]*b];griglia([[Q(x-.6,0),Q(x+.6,0),Q(x+.6,.95),Q(x-.6,.95)]],3,1600,{})}
// la stessa colonna in sezione: faccia piatta, sagoma a gradini, misure incise
{const x=.775*L;B(x,.14,1,.34,1.5,P,-.3);B(x+.08,.14,1.2,.36,.14,P,1.15);for(let k=0;k<4;k++)B(x+.04+(k%2?.06:0),.14,[1.05,.86,.98,.8][k],.34,.11,P,1.29+k*.11);B(x,.12,.66,.3,4.3,P,1.72);B(x-.05,.14,.8,.34,.12,P,5.95);B(x+.1,.14,.95,.34,.3,P,6.07);B(x+.02,.16,1.15,.38,.18,P,6.37);ad(new T.TorusGeometry(.13,.035,6,12),'incB',x+.42,6.18,.32);
for(let k=0;k<18;k++)B(x,.275,.42-(k%4)*.06,.012,.018,'incB',2.2+k*.17);B(x+1,.2,.75,.45,.55,P,-.2);B(x+.8,.2,.4,.45,.3,P,.35)}
FR=null}
// ---- Porto Catena: pontili e ponte mobile dove li segna OpenStreetMap, barche e scarpate guardando una foto libera del 2007, barconi da una cartolina del 1901; case verosimili
nuovo('barB','#eceeea');nuovo('barBl','#2f5a86');nuovo('barR','#9c3b30');nuovo('barT','#c9bfa4');nuovo('barV','#4d6b52');nuovo('tavP','#9c8768');nuovo('palP','#5c4a38');nuovo('corten','#8a4b2c');nuovo('larice','#b98f5d');nuovo('erbaP','#71884a');nuovo('cannaP','#93a35a');nuovo('siepP','#5f8440');nuovo('rigaP','#e6e4dc');
strada(345,290,[
[[333.6,303.1],[334.8,292.2],14.1,1600,[ca(11,'iPagl','pVerdeS','fpf',4,7.2,'c',{cam:[.4]})]],
[[332.6,317.4],[333.6,303.1],15.5,1450,[ca(7.1,'iOcra','pVerdeS','fp',3,8.6,'c',{cam:[.5]}),ca(7.2,'iTort','pBruna','pf',3,8.6,'a')]],
[[331.2,329.7],[332.6,317.4],14.4,1450,[ca(12.4,'iRosa','pVerdeS','fpf',4,7.6,'c',{cam:[.6]})]],
[[327.9,354.3],[328.7,349.7],13.3,1450,[ca(4.7,'iCrema','pBruna','p',1,6.6,'c')]],
[[326.4,363.1],[327.9,354.3],15.6,1600,[ca(8.9,'iTerra','pVerdeS','fpf',3,8.9,'c',{cam:[.3]})]],
[[336.4,257.7],[337,246.6],18,1600,[ca(11.1,'iCorda','pVerdeS','fpf',4,10.9,'c',{cam:[.5]})]],
[[337,246.6],[337.8,239.4],18,1600,[ca(7.2,'iCorda','pVerdeS','ff',2,10.9,'c')]],
[[351.8,272],[351.4,295.7],14.6,1450,[ca(11.8,'iMatC','pVerdeS','fpff',4,7.6,'c',{cam:[.4]}),ca(11.9,'iPagl','pBruna','ffpf',4,7.6,'c')]],
[[351.4,295.7],[351,312.9],14.9,1600,[ca(17.2,'iAvor','pGrigia','ffpff',6,8,'')]],
[[351,312.9],[362.7,313.4],14.9,1600,[ca(11.7,'iAvor','pGrigia','fpf',4,8,'')]],
[[377.7,298.3],[380.7,274.6],14.6,1450,[ca(11.9,'iTort','pVerdeS','ffpf',4,7.6,'c',{cam:[.6]}),ca(12,'iOcra','pVerdeS','fpff',4,7.6,'c',{cam:[.3]})]],
[[383.8,262.3],[384.9,251.8],15.7,1600,[ca(10.6,'iCrema','pBruna','fpf',4,8.6,'c',{cam:[.5]})]]]);
strada(380,160,[
[[276,145.6],[283.2,147.3],16.8,1310,[ca(7.4,'iTerra','pVerdeS','pf',3,9.4,'c',{cam:[.5]})]],
[[290.9,144.5],[299.7,147],18.8,1310,[ca(9.1,'iPagl','pBruna','fpf',3,11.4,'c',{cam:[.4]})]],
[[418,170.5],[424.9,175.2],17.3,1310,[ca(8.3,'iTort','pVerdeS','ff',3,9.5,'c')]],
[[437.7,171.1],[453.4,151.2],17.3,1310,[ca(12.6,'iTort','pVerdeS','ffpf',5,9.5,'c',{cam:[.3]}),ca(12.7,'iTort','pVerdeS','ffff',5,9.5,'c',{cam:[.6]})]]]);
{const AQ=3.1,G1=nasce(440,310,1950),G0=nasce(440,300,1401),GP=nasce(387,198.5,2020),GR0=nasce(440,300,1190);G0.userData.f=1950;
const qui=(x,z,a,Y)=>{FR=[x,z,a,Y-g.position.y]},dir=(a,b)=>Math.atan2(a[1]-b[1],b[0]-a[0]),dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),lungo=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],h3=(x,z,k)=>hsh(Math.round(x*7),Math.round(z*7),k);
// scafo: prua verso +x, fondo piu' stretto del bordo
const scafo=(L,W,H,m,tozza)=>{const s=new T.Shape();s.moveTo(-L/2,-W*.42);s.lineTo(-L/2,W*.42);s.quadraticCurveTo(-L*.05,W*.56,L*.22,W*.42);s.quadraticCurveTo(L*(tozza?.46:.4),W*.24,L/2,0);s.quadraticCurveTo(L*(tozza?.46:.4),-W*.24,L*.22,-W*.42);s.quadraticCurveTo(-L*.05,-W*.56,-L/2,-W*.42);const e=new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:false,curveSegments:6});e.rotateX(-Math.PI/2);const p=e.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);if(y<H*.5){p.setX(i,x*.86);p.setZ(i,p.getZ(i)*.68)}else if(x>0)p.setY(i,y+H*.32*Math.pow(x/(L/2),2))}e.computeVertexNormals();return ad(e,m,0,-.28,0)};
const barchetta=(x,z,a)=>{const k=h3(x,z,1),L=5.4+h3(x,z,2)*1.9,W=2.05+L*.05;qui(x,z,a,AQ);
if(k<.16){scafo(L*.85,1.5,.7,k<.08?'barV':'palP');for(const q of[-.22,.05,.26])B(q*L,0,.28,1.15,.05,'tavP',.36);return}
const f=k<.3?'barBl':k<.38?'barR':'barB';scafo(L,W,1.05,f);B(-L*.08,0,L*.8,W*.93,.05,'barB',.74);if(f==='barB')for(const e of[-1,1])B(-L*.14,e*W*.475,L*.62,.05,.1,k<.65?'barBl':'barR',.48);
B(-L/2-.16,0,.3,.42,.75,'dark',.35);B(-L/2-.2,0,.16,.16,.9,'iron',-.45);
if(k<.62){const c=new T.CylinderGeometry(W*.46,W*.5,L*.56,10,1,false,0,Math.PI).rotateZ(Math.PI/2);ad(c.rotateX(-Math.PI/2*0),k<.5?'barT':'barBl',-L*.16,.78,0,0,[1,.62,1])}
else{B(L*.06,0,L*.32,W*.68,.62,'barB',.78);B(L*.06,0,L*.325,W*.62,.26,'dark',.98);B(L*.06,0,L*.26,W*.7,.24,'dark',.98);B(L*.03,0,L*.42,W*.76,.07,'barB',1.4);B(-L*.3,0,.5,W*.6,.32,k<.8?'barT':'barR',.78);if(k>.9){CY(L*.02,0,.05,7.5,.8,'rigaP');B(-L*.16,0,L*.36,.16,.2,'barBl',2.2)}}
for(const e of[-1,1])ad(new T.SphereGeometry(.13,7,6),'barB',-L*.1,.32,e*W*.52,0,[1,1.7,1])};
// pontili galleggianti e pali d'ormeggio
g=G1;const PNT=[[[437.2,322.1],[448.5,320.6],1],[[447.6,312.1],[449.3,328.2],0],[[440,341.3],[444,340.8],1],[[443.2,334.9],[444.8,347],0],[[453.6,377.2],[462.9,372.2],1],[[479.6,425.8],[486.5,421.8],1],[[524,351],[495.4,359],1],[[536.2,384.4],[496.8,399.5],1]];
const FATTE=[],libB=(x,z,a,r)=>{const c=Math.cos(a),s=-Math.sin(a);for(const t of[-r,0,r])if(!inA(x+c*t,z+s*t)||!inA(x+c*t+s*1.2,z+s*t-c*1.2)||!inA(x+c*t-s*1.2,z+s*t+c*1.2))return false;return FATTE.every(q=>Math.hypot(q[0]-x,q[1]-z)>2.7)};
for(const[a,b,riva]of PNT){const L=dist(a,b),r=dir(a,b),Y=AQ+.5,Q=HT(...a)+.05,n=riva?Math.min(L*.72,8):0;qui(a[0],a[1],r,Y);B((L+n)/2,0,L-n,1.7,.16,'tavP',0);for(const e of[-1,1])B((L+n)/2,e*.8,L-n,.12,.3,'palP',-.2);for(let k=0,m=Math.round((L-n)/.45);k<m;k++)B(n+(k+.5)*(L-n)/m,0,.05,1.62,.02,'palP',.155);
for(let t=n+1.2;t<L;t+=4)for(const e of[-1,1]){CY(t,e*.98,.11,3.3,-1.4,'palP');CY(t,e*.98,.13,.08,1.88,'rigaP')}
if(riva){const d=Q-Y-.12,s=Math.hypot(n,d),q=-Math.atan2(d,n);ad(new T.BoxGeometry(s,.1,1.3).rotateZ(q),'tavP',n/2,d/2+.14,0);for(const e of[-1,1]){ad(new T.BoxGeometry(s,.05,.05).rotateZ(q),'iron',n/2,d/2+1.1,e*.62);for(let k=0;k<=4;k++)B(n*k/4,e*.62,.05,.05,1,'iron',.12+d*(1-k/4))}}
const u=[(b[0]-a[0])/L,(b[1]-a[1])/L];for(let t=n+1.6;t<L-.6;t+=3.1)for(const e of[-1,1]){if(h3(a[0]+t,a[1],e+4)<.14)continue;const c=4.35,x=a[0]+u[0]*t-u[1]*c*e,z=a[1]+u[1]*t+u[0]*c*e,h=Math.atan2(-u[0]*e,-u[1]*e)+(h3(x,z,6)-.5)*.1;if(!libB(x,z,h,3.1))continue;FATTE.push([x,z]);barchetta(x,z,h)}}
// barche ancorate da sole lungo le rive
for(const[x,z,a]of[[432.5,262,-1.42],[437,297,-1.42],[474,408,-1.05],[514,422,.6],[404,214.5,-.75],[371,199.5,-.36],[345,190.5,-.32],[322,183.5,-.3],[470,236,-1.2]])if(libB(x,z,a,2.6)){FATTE.push([x,z]);barchetta(x,z,a)}
// scarpate d'erba verso l'acqua, con cespugli e canne
{const t=cv(256,256,(q,w)=>{let k=7;const f=()=>(k=k*16807%2147483647)/2147483647;q.fillStyle='#8d9a63';q.fillRect(0,0,w,w);for(let i=0;i<9000;i++){q.fillStyle=['#7f8f56','#9aa56c','#a8a873','#74854d','#b3ab7c'][f()*5|0];q.fillRect(f()*w,f()*w,1+f()*2,2+f()*4)}for(let i=0;i<26;i++){q.fillStyle=['#6f804826','#b8ae8030'][i%2];q.beginPath();q.ellipse(f()*w,f()*w,14+f()*30,9+f()*20,f()*3,0,7);q.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;mt.erbaP.map=t;mt.erbaP.color.set('#a9b286');mt.erbaP.needsUpdate=true}
g=GR0;const scarpa=(P,w,ex=0)=>{const Q=[];for(let i=1;i<P.length;i++){const n=Math.max(1,Math.round(dist(P[i-1],P[i])/5));for(let k=0;k<n;k++)Q.push(lungo(P[i-1],P[i],k/n))}Q.push(P[P.length-1]);const N=Q.map((p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],l=dist(a,b)||1;let n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];return n}),m=Q.length>>1,sg=(minori.portoV?inACQ:inA)(Q[m][0]+N[m][0]*2,Q[m][1]+N[m][1]*2)?1:-1,v=[],uv=[],o=g.position,giu=Q.map((p,i)=>{const k=(w+(h3(p[0],p[1],8)-.5)*1.1)*sg;return[p[0]+N[i][0]*k,p[1]+N[i][1]*k]});
const T3=(...t)=>{for(const p of t){v.push(p[0]-o.x,p[1]-o.y,p[2]-o.z);uv.push(p[0]*.2,p[2]*.2)}};for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],c=giu[i-1],d=giu[i],A=[a[0],HT(...a)+.04,a[1]],E=[b[0],HT(...b)+.04,b[1]],F=[c[0],AQ-.35,c[1]],H=[d[0],AQ-.35,d[1]];if(sg>0)T3(A,F,E,E,F,H);else T3(A,E,F,E,H,F);const I=[a,b].map((p,k)=>{const m=N[i-1+k],q=[p[0]-m[0]*sg*(ex||.01),p[1]-m[1]*sg*(ex||.01)];return[q[0],HT(...q)+.1,q[1]]});if(ex){if(sg>0)T3(I[0],A,I[1],I[1],A,E);else T3(I[0],I[1],A,I[1],E,A)}}
const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setAttribute('uv',new T.Float32BufferAttribute(uv,2));q.computeVertexNormals();FR=null;mt.erbaP.side=T.DoubleSide;ad(q,'erbaP',0,0,0);
Q.forEach((p,i)=>{const r=h3(p[0],p[1],9),c=giu[i],t=.35+r*.4,x=p[0]+(c[0]-p[0])*t,z=p[1]+(c[1]-p[1])*t,y=HT(...p)+(AQ-.35-HT(...p))*t;if(r<.55)ad(new T.IcosahedronGeometry(1,1),'siepP',x-o.x,y+.1-o.y,z-o.z,r*6,[.9+r,.55+r*.7,.8+r*.6]);if(r>.35)for(let k=0;k<7;k++){const s=h3(x+k,z,3),e=h3(x,z+k,5);ad(new T.ConeGeometry(.05,1.1+s,4),'cannaP',c[0]+(s-.5)*1.6-o.x,AQ+.45-o.y,c[1]+(e-.5)*1.6-o.z)}})};
g=G1;scarpa(PCV,3.2);const GP0=nasce(420,320,1190);GP0.userData.f=1900;g=GP0;minori.portoV=1;scarpa(PCN,3,2.5);minori.portoV=0;g=GR0;scarpa([[487.2,433.8],[501.7,431.8],[522.9,418.3],[539.5,393.5]],3);scarpa([[539.5,393.5],[510.8,314]],2.6);scarpa([[457.5,208.5],[469.2,222.4],[479.1,254.1],[487.5,266],[493.6,273.4],[511,282.6],[519.9,281.5]],2.6,4);scarpa([[519.9,281.5],[495.9,216.4],[487.4,191],[500.5,142.9]],2.6,2);
// muri di mattoni con cordolo di pietra sul canale e su via Fondamenta
const muroA=(a,b,rail)=>{let L=lato0(a,b);const s=Math.sin(FR[2]),c=Math.cos(FR[2]);if(!inA((a[0]+b[0])/2+s*1.2,(a[1]+b[1])/2+c*1.2)){[a,b]=[b,a];L=lato0(a,b)}FR[3]=Math.max(HT(...a),HT(...b),FR[3]+g.position.y)+.03-g.position.y;const y0=AQ-.4-g.position.y-FR[3];B(L/2,.08,L,.2,-y0,'brick',y0);B(L/2,.13,L,.3,.35,'stone',y0+.3);B(L/2,-.05,L+.1,.6,.2,'stone',-.02);if(L>5&&Math.round(a[0]+a[1])%2)for(const t of[L/2])ad(new T.TorusGeometry(.17,.035,5,12),'iron',t,-1.1,.24);if(rail){const g0=g;g=nasce(a[0],a[1],1900);g.position.copy(g0.position);// la ringhiera di ferro e' moderna
for(let k=0,n=Math.round(L/2);k<=n;k++)B(k*L/n,-.05,.06,.06,1.05,'iron',.15);for(const y of[.55,.85,1.18])B(L/2,-.05,L,.05,.05,'iron',y);S.add(g);minori.push(g);g=g0}};
const spezza=(P,rail)=>{for(let i=1;i<P.length;i++){const n=Math.max(1,Math.round(dist(P[i-1],P[i])/7));for(let k=0;k<n;k++)muroA(lungo(P[i-1],P[i],k/n),lungo(P[i-1],P[i],(k+1)/n),rail)}};
spezza([[289.1,160.5],[387.9,183.2],[388.3,188.5],[390.1,190.7],[394.3,191.5],[397.4,190.4],[398.8,187.9],[434.5,195],[450.8,206.7],[452.4,204.8],[457.5,208.5]],1);spezza([[287.8,181.9],[310.6,189.3],[314.1,186.9],[364.8,203.4],[391.2,213.5]],0);
// ponte mobile del 2020: due travi d'acciaio corten, tavolato di larice, perno verso via Fondamenta
g=GP;{const a=[391.3,183],b=[383,214],L=dist(a,b),r=dir(a,b),y=t=>HT(...lungo(a,b,t/L))-g.position.y,N=64;FR=[a[0],a[1],r,0];
for(let k=0;k<N;k++){const t=(k+.5)*L/N;B(t,0,L/N-.05,3,.09,'larice',y(t)-.04)}for(let k=0;k<16;k++){const t=(k+.5)*L/16;for(const e of[-1,1]){B(t,e*1.62,L/16+.01,.24,1.05,'corten',y(t)-.72);B(t,e*1.62,L/16+.01,.42,.08,'corten',y(t)+.33);B(t,e*1.62,L/16+.01,.05,.05,'iron',y(t)+1.12);B(t,e*1.62,L/16+.01,.03,.03,'iron',y(t)+.75)}B(t,0,.16,3.2,.3,'corten',y(t)-.42)}
for(let k=0;k<=21;k++)for(const e of[-1,1])B(k*L/21,e*1.62,.06,.06,.8,'corten',y(k*L/21)+.35);const giu=AQ-1-g.position.y;for(const[t,q]of[[7.6,1.35],[20.5,.75]]){CY(t,0,q,y(t)-.75-giu,giu,'stone');CY(t,0,q+.15,.18,y(t)-.92,'corten')}B(20.5,0,.06,3,.02,'iron',y(20.5)+.05)}
// barconi da carico, come nella cartolina: ci sono fino al 1950
g=G0;for(const[x,z,a,k]of[[433,268,-1.42,1],[437.5,290,-1.5,0],[414,300,-1.62,1],[411,262,-1.5,0],[421,366,-1.4,1],[442,309,-1.35,1],[446,332,-1.42,0],[452,356,-1.2,1],[462,238,-1.25,1],[420,222,-.6,0]]){qui(x,z,a,AQ);scafo(12.5,3.1,1.3,k?'palP':'wood',1);for(let q=0;q<7;q++)B(-4.6+q*1.4,0,.3,2.7,.06,'tavP',1);CY(1.2,0,.09,8.5,.6,'palP');if(k){for(const e of[-1,1])ad(new T.BoxGeometry(4.6,.05,1.75).rotateX(e*.62),'barT',-2.2,2.15,e*.72);for(const q of[-4.2,-.2])CY(q,0,.05,1.7,.9,'palP')}else B(-1.5,0,4.2,1.9,.7,'larice',.9);CY(-5.6,0,.05,2.2,.4,'palP')}
FR=null;for(const G of[G1,G0,GP,GR0,GP0]){G.userData.case=1;S.add(G);minori.push(G)}
// parcheggio asfaltato dell'Anconetta con le righe, e prati lungo la riva
inOggi(piano([[[[390,458],[394,456],[441,453],[448,451],[452,443],[441,413],[423,358],[410,302],[394,303],[391,303],[389,313],[387,334],[388,350]]]],5,lay(M('#93928d'),8),.05));
inOggi(piano([[[[387,334],[379,332],[378,331],[384,301],[392,274],[392,252],[398,250],[400,274],[391,303]]],[[[391.2,213.5],[404.7,221.7],[417.7,235.4],[426.3,249.2],[441.3,350.5],[456.4,383.6],[483.1,431.7],[478,436],[452,387],[437.3,353],[422.4,251],[414,238],[402,225],[389,216.5]]],[[[378,339],[388,339],[388,350],[390,458],[387,470],[383,460],[382,434],[379,347]]]],5,lay(M('#8aa655'),9),.05));
{const r=nasce(415,390,1950);g=r;const y=(x,z)=>HT(x,z)-g.position.y+.17;for(const[x0,z0,z1]of[[400,345,438],[405,345,438],[418,398,438],[423,412,438],[436,420,438]]){for(let z=z0;z<=z1;z+=2.5)B(x0+2.4-415,z-390,4.6,.11,.02,'rigaP',y(x0+2.4,z))}r.userData.case=1;S.add(r);minori.push(r)}
FR=null}
// ---- Gradaro: chiesa e chiostro guardando foto libere del 2024, fianco della Baratta da una foto libera; case di via Gradaro verosimili
for(const[n,c,a]of[['matG','#d3a57c',.62],['matV','#c4a684',.68]]){mt[n]=new T.MeshLambertMaterial({map:tinta(c,a)});mt[n].emissiveMap=mt[n].map;mt[n].emissive=col('#ffd9a8');mt[n].emissiveIntensity=0;luci.push(mt[n])}
strada(320,856,[
[[188.5,853.2],[196,853.2],14,1600,[ca(7.5,'iOcra','pVerdeS','fp',2,7.4,'c',{cam:[.5]})]],
[[196,853.2],[205.7,852.9],12.3,1600,[{w:9.7,c:'iPagl',p:'pBruna',g:'fpf',f:riga(3,4.1,.9,1,'c')}]],
[[223.7,852.6],[241.9,852.3],18.5,1600,[ca(9.1,'iRosa','pVerdeS','fpf',3,11.9,'c',{cam:[.4]}),ca(9.1,'iCrema','pBruna','fpf',3,11.9,'a',{b:[[.5,5.5,1.8]]})]],
[[241.9,852.3],[257,852.1],10.5,1600,[{w:15.1,c:'iCorda',p:'pBruna',g:'fpff',f:[]}]],
[[266.3,852.1],[299,851.5],20.9,1450,[ca(11,'iAranR','pVerdeS','ffpf',4,14.3,'c',{cam:[.3]}),ca(10.8,'iGiallo','pVerdeS','fpff',4,14.3,'a',{cam:[.6]}),ca(10.9,'iTort','pBruna','ffpf',4,14.3,'c',{cam:[.5]})]],
[[299,851.5],[316.6,850.9],19.4,1450,[ca(8.8,'iTerra','pVerdeS','fpf',3,12.7,'c',{cam:[.5]}),ca(8.8,'iAvor','pGrigia','pff',3,12.7,'c')]],
[[316.6,850.9],[375.8,849.2],17.8,1450,[ca(19.7,'iPagl','pVerdeS','fffpff',6,11.1,'c',{cam:[.3]}),ca(19.8,'iPagl','pVerdeS','ffpfff',6,11.1,'c',{cam:[.6]}),ca(19.7,'iPagl','pVerdeS','fffpff',6,11.1,'c',{cam:[.8]})]],
[[199.8,864.4],[187.8,863.5],14.2,1600,[{w:12,c:'iBar',p:'pNera',f:[...riga(4,1.35,1.05,1.75,''),...riga(4,5.15,1.05,1.5,'a')]}]],
[[241.3,867.2],[199.8,864.4],16.8,1600,[{w:41.6,c:'iBar',p:'pNera',f:[]}]],
[[253.6,868],[241.3,867.2],14.2,1600,[{w:12.3,c:'iBar',p:'pNera',f:[...riga(4,1.35,1.05,1.75,''),...riga(4,5.15,1.05,1.5,'a')]}]],
[[264.9,859.8],[259,859.9],14.1,1450,[ca(5.9,'iCrema','pBruna','fp',2,7.4,'c')]],
[[281.6,859.5],[264.9,859.8],10.8,1450,[{w:16.7,c:'iMatC',p:'pBruna',g:'ffpff',f:[]}]],
[[287.5,859.4],[281.6,859.5],13.7,1450,[ca(5.9,'iOcra','pVerdeS','pf',2,7,'c',{cam:[.5]})]],
[[299.4,861.5],[287.6,861.6],15.7,1450,[ca(11.8,'iTort','pVerdeS','fpff',4,9,'c',{cam:[.3]})]],
[[339.9,861],[308.6,861.4],12.5,1600,[{w:31.3,c:'iSabbia',p:'pBruna',g:'ffpffpff',f:[],cam:[.3]}]],
[[433.9,871.8],[426.2,871.6],10.8,1450,[{w:7.7,c:'iCorda',p:'pBruna',g:'fp',f:[]}]],
[[426.2,871.6],[405.6,870.9],13.2,1450,[ca(10.3,'iOcra','pVerdeS','ffpf',4,6.6,'c',{cam:[.5]}),ca(10.3,'iRosa','pBruna','fpff',4,6.6,'c')]],
[[405.6,870.9],[397.9,870.7],10.9,1450,[{w:7.7,c:'iCorda',p:'pBruna',g:'pf',f:[]}]],
[[438.1,855.5],[444.2,856.8],14.6,1450,[ca(6.2,'iPagl','pVerdeS','pf',2,8,'c')]],
[[439.4,845.5],[438.1,855.5],14.6,1450,[ca(10,'iPagl','pVerdeS','fpf',3,8,'c',{cam:[.5]})]],
[[498.1,928.5],[478.3,923],17.9,1450,[{w:20.5,c:'matV',p:'pBruna',f:[...riga(6,1.6,1,1.6,''),...riga(6,5.6,1,1.6,'')]}]],
[[513.5,931.4],[526,889.3],17.9,1450,[{w:43.9,c:'matV',p:'pBruna',f:[...riga(11,1.6,1,1.6,''),...riga(11,5.6,1,1.6,''),...riga(11,8.9,.8,1.1,'')]}]]]);
// fianco dell'ex macello: archi a conci bianchi, lunette con grata e teste di toro in terracotta
{const semi=(x,y,r1,r2,a0,a1,k=6)=>{const p=[];for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r1,y+Math.sin(a)*r1])}for(let i=k;i>=0;i--){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r2,y+Math.sin(a)*r2])}return p};
g=nasce(220,866,1872);{const L=lato0([241.3,867.2],[199.8,864.4]),n=8,p=L/n;B(L/2,.08,L,.24,1.35,'iFasc',-.4);B(L/2,.1,L,.26,.35,'iFasc',5.05);B(L/2,.12,L,.3,.22,'iFasc',8.05);B(L/2,.2,L,.46,.2,'iFasc',9.45);B(L/2,.32,L,.7,.22,'iFasc',9.65);
for(let i=0;i<=n;i++)for(let j=0;j<5;j++)B(Math.min(L-.5,Math.max(.5,i*p)),.09,1,.26,.42,'iFasc',1.15+j*.82);
for(let i=0;i<n;i++){const x=(i+.5)*p,y=5.4;RQ(x,1.35,.05,1.1,3.3,0,'dark');inf(x,1.35,1.1,3.3);ad(new T.CircleGeometry(1.55,20,0,Math.PI),'dark',x,y,.06);
for(let k=0;k<11;k++)spes(semi(x,y,2,1.55,k*Math.PI/11,(k+1)*Math.PI/11,2),.12,k%2?'iBar':'iFasc',0,0,.05);B(x,.14,.34,.36,.75,'iFasc',y+1.5);
for(let k=1;k<9;k++){const a=k*Math.PI/9;ad(new T.BoxGeometry(1.5,.035,.035).translate(.77,0,0).rotateZ(a),'iron',x,y,.12)}for(const r of[.5,1])spes(semi(x,y,r+.03,r,0,Math.PI,10),.04,'iron',0,0,.1);
ad(new T.SphereGeometry(.3,10,8),'iMatt',x,8.85,.3,0,[.85,1,.8]);ad(new T.SphereGeometry(.2,9,7),'iMatt',x,8.5,.45,0,[.85,1.25,.9]);for(const e of[-1,1]){ad(new T.ConeGeometry(.075,.42,7).rotateZ(-e*.75),'iMatt',x+e*.36,9.15,.3);ad(new T.SphereGeometry(.12,7,5),'iMatt',x+e*.34,8.85,.28,0,[1.4,.6,.5])}}FR=null}g.userData.case=1;S.add(g);minori.push(g);
// ---- la chiesa: facciata a capanna con uno spiovente piu' lungo dell'altro
{const a=[489,862.8],b=[484.6,880.8];g=nasce(487,872,1256);const L=lato0(a,b),c=10.85,E=9.25,Q=14.05,m1=(Q-E)/c,m2=(Q-E)/(L-c),pr=x=>x<c?E+m1*x:E+m2*(L-x),striscia=(x0,x1,d0,d1,z,sp,m)=>spes([[x0,pr(x0)-d0],[x1,pr(x1)-d0],[x1,pr(x1)-d1],[x0,pr(x0)-d1]].map(q=>q),sp,m,0,0,z);
spes([[0,-.5],[0,E],[c,Q],[L,E],[L,-.5]],.55,'matG',0,0,-.2);
// tetto della navata, dietro la facciata
spes([[0,E-.15],[c,Q-.05],[L,E-.15]],29.3,'matG',0,0,-29.5);const T1=15.8;spes([[0,E-.15],[c,Q-.05],[T1,pr(T1)-.05],[T1,E-.15]],13.1,'matG',0,0,-42.6);
const falda=(x0,x1,z0,len,m='coppo',sp=.2)=>spes([[x0,pr(x0)],[x1,pr(x1)],[x1,pr(x1)+sp],[x0,pr(x0)+sp]],len,m,0,0,z0);falda(-.45,c,-42.6,43.3);falda(c,L+.3,-29.5,30.2);falda(c,T1+.3,-42.6,13.1);
// fasce alte di muro consumato, tra i contrafforti di mattoni
for(const[x0,x1]of[[.55,6.2],[6.9,14.2],[14.9,L-.45]]){const P=[[x0,6.6],[x0,pr(x0)-.75]];if(x0<c&&x1>c)P.push([c,Q-.75]);P.push([x1,pr(x1)-.75],[x1,6.6]);spes(P,.04,'chiaro',0,0,.35);
const n=Math.round((x1-x0)/.66),w=(x1-x0)/n;for(let k=0;k<n;k++){const x=x0+(k+.5)*w,y=Math.min(pr(x-w/2),pr(x+w/2))-1.28;spes(semi(x,y,w/2+.03,w/2-.1,0,Math.PI,7),.16,'cotto',0,0,.38);B(x-w/2,.45,.13,.18,.2,'cotto',y-.2);if(k===n-1)B(x+w/2,.45,.13,.18,.2,'cotto',y-.2)}}
for(const[x0,x1]of[[0,.55],[6.2,6.9],[14.2,14.9],[L-.45,L]])spes([[x0,-.3],[x0,pr(x0)-.2],[x1,pr(x1)-.2],[x1,-.3]],.3,'matG',0,0,.35);
for(const[x0,x1]of[[-.1,c],[c,L+.1]]){striscia(x0,x1,.02,.3,.3,.55,'cotto');striscia(x0,x1,.3,.5,.3,.42,'matG');striscia(x0,x1,.5,.72,.3,.3,'cotto');const n=Math.round((x1-x0)/.34);for(let k=0;k<n;k++){const x=x0+(k+.5)*(x1-x0)/n;B(x,.78,.16,.14,.16,'cotto',pr(x)-.48)}}
B(L/2,.38,L+.1,.24,.42,'cotto',-.1);B(L/2,.36,L+.05,.16,.12,'matG',.6);
// rosone a dodici raggi
const ry=9.85,GI=Math.PI*2;spes(semi(c,ry,1.98,1.5,0,GI,36),.14,'cotto',0,0,.36);for(let k=0;k<40;k++){const t=k*GI/40;ad(new T.CircleGeometry(.1,8),'iPagl',c+Math.cos(t)*1.74,ry+Math.sin(t)*1.74,.51)}spes(semi(c,ry,1.52,1.24,0,GI,36),.2,'iBianco',0,0,.36);tondo(c,ry,.41,1.26,'dark');
for(let k=0;k<12;k++){const t=k*GI/12;ad(new T.BoxGeometry(.78,.075,.09).translate(.55,0,0).rotateZ(t),'iBianco',c,ry,.47);const u=t+GI/24;spes(semi(c+Math.cos(u)*.95,ry+Math.sin(u)*.95,.29,.22,u-1.9,u+1.9,8),.08,'iBianco',0,0,.43)}spes(semi(c,ry,.24,.13,0,GI,14),.12,'iBianco',0,0,.43);
for(const e of[-1,1]){const x=c+e*2.68;RQ(x,9.1,.41,.95,1.6,0,'cotto');RQ(x,9.2,.43,.75,1.4,0,'iTort');B(x,.48,1.15,.2,.14,'cotto',10.72);for(let k=-2;k<3;k++)B(x+k*.2,.47,.1,.14,.13,'cotto',10.58)}
// portale: risalto con tettuccio, archi acuti in pietra bianca e rosa, lunetta dipinta
spes([[c-2.75,-.3],[c-2.75,6.1],[c,7.5],[c+2.75,6.1],[c+2.75,-.3]],.6,'matG',0,0,.35);for(const e of[-1,1])spes([[c,7.5],[c+e*3.1,5.93],[c+e*3.1,6.13],[c,7.72]],.95,'coppo',0,0,.35);
const ogiva=(w,h,w2,h2,z,sp,m)=>spes([...sestoA(w,h,9),...sestoA(w2,h2,9).reverse()].map(q=>[c+q[0],4.35+q[1]]),sp,m,0,0,z);ad(new T.ShapeGeometry(sago(sestoA(2.6,1.8,9))),'iPagl',c,4.35,.96);RQ(c,4.42,.97,1.5,.55,0,'iTort');ad(new T.CircleGeometry(.3,12),'iRosaB',c,5.35,.975);
ogiva(4.15,2.78,3.75,2.52,.95,.2,'iBianco');ogiva(3.75,2.52,3.4,2.3,.95,.15,'iRosa');ogiva(3.4,2.3,3,2.05,.95,.1,'iBianco');ogiva(3,2.05,2.6,1.8,.95,.05,'iRosa');
for(const e of[-1,1]){for(let k=0;k<8;k++)B(c+e*2.03,.98,1.5,.16,.53,k%3===1?'iRosa':'iBianco',-.1+k*.53);for(const[d,z]of[[1.42,1.12],[1.62,1.17]])CY(c+e*d,z-.08,.085,3.75,.2,'iBianco');B(c+e*2.03,1.04,1.6,.3,.3,'iBianco',4.02);for(let k=0;k<6;k++)ad(new T.SphereGeometry(.09,6,5),'iBianco',c+e*(1.4+k*.25),4.18,1.2);B(c+e*(e<0?3.33:3.02),.38,e<0?1.1:.62,.1,1.15,'iBianco',3.05)}
B(c,1,2.6,.18,.4,'iBianco',3.78);for(let k=0;k<9;k++)ad(new T.TorusGeometry(.08,.025,5,10),'iTort',c-1.05+k*.262,3.98,1.1);RQ(c,.36,.97,2.3,3.42,0,'pNera');for(let k=1;k<8;k++)B(c,.98,2.2,.03,.025,'dark',.36+k*.42);B(c,.99,.05,.05,3.4,'dark',.36);
for(let k=0;k<3;k++)B(c,1.5+(.45*(2-k))/1,4.4,.9,.12,'stone',.02+k*.12-.02);for(const e of[-1,1]){CY(c+e*2.25,2.5,.03,1,.1,'iron');CY(c+e*2.25,1.3,.03,1,.35,'iron');ad(new T.BoxGeometry(.04,.04,1.25).rotateX(.2),'iron',c+e*2.25,1.22,1.9)}
// monofore strette ai lati
for(const x of[3.55,16.6]){apre(x,2.55,.4,1.05,3.6,.85,'cotto');apre(x,2.7,.43,.6,3.3,.5,'dark');for(let k=1;k<7;k++)B(x,.45,.6,.03,.025,'iron',2.7+k*.45);B(x,.45,1.1,.24,.14,'cotto',2.4);B(x,.42,.6,.14,.16,'cotto',2.24)}
B(c,.35,.75,.7,.35,'stone',Q);B(c,.35,.55,.5,.4,'stone',Q+.35);B(c,.35,.05,.05,1,'iron',Q+.7);B(c,.35,.6,.05,.05,'iron',Q+1.3);
// monofore del fianco verso nord e contrafforti
const N=lato0([530.4,874.1],[489,862.8]);for(let k=0;k<7;k++){const x=(k+.5)*N/7;apre(x,3.4,.04,.95,3.3,.75,'cotto');apre(x,3.55,.07,.55,3,.45,'dark')}for(let k=0;k<=7;k++)B(Math.min(N-.3,Math.max(.3,k*N/7)),.12,.6,.3,8.2,'matG',-.2);B(N/2,.14,N,.32,.3,'cotto',8.75);FR=null;g.userData.case=1;S.add(g);minori.push(g)}
