// ======== ROCCA DI SPARAFUCILE: torre con la loggia, corpo della porta e avancorpo, coi merli a coda di rondine
{const M=MN["Rocca di Sparafucile"],b0=8.1,H=[12.3,8.5,5];M.forEach((m,i)=>MN['rs'+i]=[{...m,H:H[i],B:b0,p:[],s:i?m.s:[],f:i?m.f:[]}]);g=nasce(1405,-746,1404);for(let i=0;i<3;i++)pianta('rs'+i,H[i],{m:'luS',tetto:'piano'});M.forEach(m=>griglia(m.r,m.H,1404,{}));
M.forEach((m,i)=>lati4(m.r[0],(a,b)=>{const L=fronte(a,b,b0),c=L/2;if(L<2)return;if(i){merli(L,H[i],-.28,'luS',1.15,.72,1.25,.45);B(c,.04,L,.12,.12,'cotto',H[i]-.35);return}
for(const e of[-1,1])B(c+e*(c-.6),-.62,1.2,1.2,2.2,'luS',12.3);B(c,-.2,L,.4,.55,'luS',12.3);B(c,-.25,L,.3,.25,'wood',14.3);for(let k=0;k<4;k++)B(1.6+(L-3.2)*(k+.5)/4,-.2,.05,.06,1.5,'wood',12.85)}));
{const L=fronte([1399.4,-741.7],[1401.8,-734.6],b0),c=L/2;ad(cone,'coppo',c,14.5,-c,0,[L+1.3,1.9,L+1.3]);B(c,-c,L+1.2,L+1.2,.12,'wood',14.42);for(const[y,w,h]of[[1.3,.75,1.35],[4,.75,1.35],[8.4,.75,1.05]]){RQ(c,y-.12,.04,w+.3,h+.25,0,'cotto');vetro(c,y,.07,w,h,2,3)}apre(c,11,.05,.45,.75,.22)}
{const L=fronte([1401.1,-752.2],[1404.1,-743.3],b0),c=L/2-.4;spes(semi(c,3.2,1.75,2.15,0,Math.PI,14),.1,'cotto',0,0,.02);apre(c,-.4,.05,3.5,5.35,1.75);RQ(c,-.4,.08,3.1,3.7,0,'pBruna');for(let k=0;k<7;k++)B(c-1.4+k*.46,.11,.06,.05,3.6,'wood',-.4);for(const y of[.6,2.4])B(c,.13,3.1,.06,.14,'iron',y);for(const x of[c-1.6,c+1.2]){apre(x,6.2,.03,1,1.3,.4,'cotto');apre(x,6.3,.05,.72,1.05,.3)}}
{const L=fronte([1405.1,-758.7],[1406.7,-753.9],b0);RQ(L/2,1.5,.04,.95,1.6,0,'cotto');vetro(L/2,1.6,.07,.65,1.3,2,3)}fine()}

// ======== PORTA PRADELLA: scomparsa nel 1940
minori.varchi=[[-917,-93,12],[170,973,17],[-510.8,710.2,13],[178,-826,24],[625,-480,5.6],[-377.5,-931.6,10.4],[473,303,125]];
castro(-917,-93,[-922,-99.5],[-922,-86.5],7.6,14,1242,1850);
g=nasce(-917,-93,1850);g.userData.f=1940;for(const[a,b]of[[[-922,-103.9],[-922,-82.1]],[[-912,-82.1],[-912,-103.9]]]){const L=fronte(a,b,7.6),c=L/2,A='prP',C='prC';arco(0,L,9.3,c,1.8,4.1,5,A,-5);B(c,-2.4,L,5,1,A,9.7);cunei(c,4.1,1.8,2.2,2.7,11,.1,C,0);
for(const d of[2.8,5.7])for(const e of[-1,1]){const x=c+e*d;B(x,.2,1.05,.45,7.1,C,-.5);B(x,.24,1.25,.55,.35,C,-.1);B(x,.24,1.25,.55,.25,C,6.6)}
B(c,.25,13,.55,.7,C,6.85);B(c,.2,13,.45,1.4,A,7.55);B(c,.12,L+.1,.3,.25,C,7);B(c,.35,14,1,.22,C,8.95);B(c,.5,14.6,1.4,.25,C,9.17);B(c,.2,L+.5,.8,.35,C,9.1);B(c,-.2,9.6,1.6,.55,C,10.7);B(c,-.2,7,1.6,1.15,C,10.7);
for(const e of[-1,1]){const x=c+e*8.2;RQ(x,-.1,.05,1.9,3.1,0,C);RQ(x,-.1,.08,1.5,2.75,0,e<0?'dark':'pBruna');B(x,.08,4.6,.2,.2,C,3.7);apre(x,4,.04,2,1.15,1,C);apre(x,4.1,.07,1.6,.9,.8);for(let k=1;k<4;k++)B(x-.8+k*.4,.09,.04,.03,.6,'iron',4.1);RQ(c+e*4.25,1.2,.04,1.6,2.2,0,C)}CY(c,-1,.03,1.2,4.7,'iron');ad(new T.SphereGeometry(.28,8,6),'iBianco',c,4.6,-1);}
fine();
for(const[z0,z1]of[[-103.9,-94.8],[-91.2,-82.1]])griglia([[[-922,z0],[-912,z0],[-912,z1],[-922,z1]]],10,1850,{f:1940});

// ======== PORTA CERESE: demolita nel 1901
castro(170,973,[163.5,978],[176.5,978],6.7,14,1242,1600);
g=nasce(170,973,1600);g.userData.f=1901;[[[159.5,983],[180.5,983]],[[180.5,963],[159.5,963]]].forEach(([a,b],t)=>{const L=fronte(a,b,6.7),c=L/2,A='ceB',C='ceC';arco(0,L,8.4,c,1.4,3.4,10,A,-10);cunei(c,3.4,1.4,1.75,2.35,9,.14,C,0);for(const e of[-1,1])for(let k=0;k<6;k++)B(c+e*1.6,.05,k%2?.45:.6,.2,.52,C,k*.57);
for(const e of[-1,1])B(c+e*(1.9+(c-1.8)/2),.1,c-1.8,.3,.9,C,-.6);for(const[d,w]of[[2.2,.7],[4.6,.75],[9.9,1.1]])for(const e of[-1,1]){B(c+e*d,.13,w,.3,8,C,.2);B(c+e*d,.16,w+.2,.38,.25,C,7.5)}
for(const e of[-1,1]){quadro(c+e*7.2,1.1,.04,3.9,6,C,'ceI');RQ(c+e*3.4,-.2,.05,1,2.3,0,C);RQ(c+e*3.4,-.2,.08,.75,2.1);quadro(c+e*3.4,3,.04,1.2,3.8,C,A)}quadro(c,6.1,.05,3.2,1.2,C,'ceI');
B(c,.25,L+.5,.7,.3,C,7.95);modi(L,8.25,.55,.5,.22,C);B(c,.4,L+1.1,1.3,.3,C,8.47);
if(!t){ad(cone,'coppo',c,8.75,-10,0,[L+1.6,3.6,21.6]);B(c,-10,9.4,20.3,3.4,A,8.6);ad(cone,'coppo',c,12.2,-10,0,[11,2.3,22]);for(const[x,z]of[[3,-4],[-3,-15]]){B(x+c,z,.7,.7,3.2,'luM',11);B(x+c,z,.95,.95,.2,'cotto',14.2)}}
for(const d of[1.75,4.4])for(const e of[-1,1])B(c+e*d,.22,.6,.2,2.9,C,8.8);quadro(c,9.2,.19,2.8,1.9,C,'ceI');for(const e of[-1,1])quadro(c+e*3.05,9.2,.19,1.7,1.9,C,'ceI');B(c,.3,9.9,.6,.3,C,11.6);B(c,.4,10.5,1,.28,C,11.9)});
for(const[a,b]of[[[180.5,973],[187,973.5]],[[153.8,968.5],[159.5,970.5]]]){const L=fronte(a,b,6.7);B(L/2,0,L,3,7,'brick',-1.5)}fine();
for(const[x0,x1]of[[159.5,168.6],[171.4,180.5]])griglia([[[x0,963],[x1,963],[x1,983],[x0,983]]],10,1600,{f:1901});

// ======== PONTE DEI MULINI: torre di Porta Mulina, galleria coperta e dodici mulini, fino ai bombardamenti del 1944
{const PP=[[-391,-1019],[-397.8,-1051.4],[-442.5,-1250.6],[-499.5,-1536.2]],D=(s,o=0)=>{for(let k=1;k<4;k++){const a=PP[k-1],b=PP[k],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s<=l||k===3){const x=(b[0]-a[0])/l,z=(b[1]-a[1])/l;return[a[0]+x*s-z*o,a[1]+z*s+x*o]}s-=l}},box4=(s0,s1,o0,o1)=>[[D(s0,o0),D(s1,o0),D(s1,o1),D(s0,o1)]],X={f:1944},N=12,LB=26,S0=62,Y=(s)=>{const p=D(s);return HT(p[0],p[1])};minori.muliD=D;minori.dighe=(x,z)=>{for(let s=44;s<380;s+=6){const p=D(s,5);if(Math.hypot(p[0]-x,p[1]-z)<24)return true}return false};
// torre
{const p=D(56),q=Y(56);g=nasce(p[0],p[1],1190);g.userData.f=1900;for(const t of[0,1]){const L=t?fronte(D(61.5,5.5),D(61.5,-5.5),q):fronte(D(50.5,-5.5),D(50.5,5.5),q),c=L/2;arco(0,L,20,c,2,4,1.2,'luM',-1.2);spes(semi(c,4,2,2.5,0,Math.PI,14),.12,'cotto',0,0,0);merli(L,21.2,-.05,'luM',1.5,.9,1.6,.5);B(c,.12,L+.5,.5,1.2,'luM',20);for(let k=0;k<11;k++)B(L*(k+.5)/11,.1,.3,.4,.5,'cotto',19.5);for(let k=0;k<6;k++)apre(1.6+(L-3.2)*k/5,17.3,.04,.55,1,.27);B(c,.05,L-.8,.14,.2,'cotto',16.8);for(const e of[-1,1])RQ(c+e*1.5,8,.04,.3,4.5);apre(c,13.4,.04,.9,1.6,.45)}
for(const e of[-1,1]){const L=e>0?fronte(D(50.5,5.5),D(61.5,5.5),q):fronte(D(61.5,-5.5),D(50.5,-5.5),q),c=L/2;B(c,-.6,L-.1,1.2,21.2,'luM',-1.2);B(c,.12,L+.5,.5,1.2,'luM',20);merli(L,21.2,-.05,'luM',1.5,.9,1.6,.5);for(let k=0;k<11;k++)B(L*(k+.5)/11,.1,.3,.4,.5,'cotto',19.5);for(let k=0;k<6;k++)apre(1.6+(L-3.2)*k/5,17.3,.04,.55,1,.27);B(c,.05,L-.8,.14,.2,'cotto',16.8);apre(c,13.4,.04,.9,1.6,.45)}
{const L=fronte(D(50.5,-5.5),D(50.5,5.5),q);B(L/2,-5.5,L-1,10,.3,'wood',19.8);B(L/2,-5.5,L-2,9,.2,'wood',7)}fine();griglia(box4(50.5,61.5,-5.5,-2.1),20,1190,{f:1900});griglia(box4(50.5,61.5,2.1,5.5),20,1190,{f:1900})}
// campate della galleria, una per mulino
const paletta=new T.BoxGeometry(1.1,5,.12);
for(let i=0;i<N;i++){const s0=S0+i*LB,s1=s0+LB,sm=s0+13,pm=D(sm),q=Y(sm);g=nasce(pm[0],pm[1],1250);g.userData.f=1944;const L=fronte(D(s0),D(s1),q),p=L/4;
for(let k=0;k<4;k++){const c=(k+.5)*p;for(const z of[-4.6,4.2]){arco(k*p,(k+1)*p,6.2,c,1.6,2.6,.4,'luS',z,-2,8);B(c,z+.2,3.2,.3,.95,'luS',0);B(c,z+.2,3.3,.45,.1,'stone',.95)}B(k*p+.1,0,.3,8.6,.36,'wood',5.7);B(c,0,.24,8.6,.3,'wood',5.75)}
B(L/2,0,L+.1,10.4,.12,'wood',6.12);F(L/2,0,L+.2,10.6,2.7,6.2,0,'coppo');B(L/2,4.65,L,.2,.25,'cotto',5.7);B(L/2,-4.65,L,.2,.25,'cotto',5.7);
griglia(box4(s0,s1,4,4.7),6,1250,X);griglia(box4(s0,s1,-4.7,-4),6,1250,X);
// mulino verso il lago di Mezzo: arriva all'acqua, con la ruota sul fianco. Dal 1190: lo dice la lapide del ponte (COMPLERUNTQUE DECEM DUO MOLENDINAQUE PONTEM); la copertura dal 1250
fine();g=nasce(pm[0],pm[1],1190);g.userData.f=1944;fronte(D(s0),D(s1),q);
let d=8,w=null;for(;d<34;d++){const a=D(sm,d);if(inA(a[0],a[1]))break}d=Math.min(d+1.5,32);{const a=D(sm,d+2),k=AC.findIndex((r,j)=>inP(a[0],a[1],r[0]));w=k<0?q-3:BASE.liv[k]/10}
const wd=12.5+hsh(i,2,9)*2,dp=d-4.7,h=7.6+hsh(i,5,9)*1.6,mz=4.7+dp/2,m=i%3===1?'pgI':'luS',x=L/2;B(x,mz,wd,dp,h+4,m,-4);B(x,mz,wd+1.1,dp+1.1,.14,'cotto',h-.08);F(x,mz,dp+1.2,wd+1.2,3.1,h,Math.PI/2,'coppo');
for(const e of[-1,1])for(let k=0;k<Math.floor(dp/4);k++){const z=6.8+k*4;for(const[y,hh]of[[1.4,1.3],[4.9,1.4]]){RQ(x+e*(wd/2+.05),y,z,.95,hh,e*Math.PI/2);}}for(let k=0;k<4;k++){const xx=x+(k-1.5)*wd/4;vetro(xx,1.3,4.7+dp+.05,.95,1.4,2,2);vetro(xx,4.9,4.7+dp+.05,.95,1.4,2,2)}B(x,4.75+dp,wd+.1,.12,.2,'cotto',3.8);apre(x,h+.5,4.7+dp+.06,1,1.3,.5);
griglia(box4(s0+x-wd/2,s0+x+wd/2,4.7,d),h,1190,X);
const rx=x+wd/2+.95,rz=4.7+dp-1.6,ry=w+1.5-q;for(const e of[-.5,.5])ad(new T.TorusGeometry(2.45,.1,5,20),'wood',rx+e,ry,rz,Math.PI/2);for(let k=0;k<6;k++)ad(paletta.clone().rotateX(k*Math.PI/6),'wood',rx,ry,rz);ad(new T.CylinderGeometry(.18,.18,2.4,8).rotateZ(Math.PI/2),'pBruna',rx-.4,ry,rz);fine();
// statua dell'apostolo in una nicchia, sul lato interno verso il lago Superiore (lavori del Settecento)
g=nasce(pm[0],pm[1],1752);g.userData.f=1944;fronte(D(s0),D(s1),q);{const X0=x,z=-4.16;RQ(X0,1.1,z,1.7,3.9,0,'pgC');apre(X0,1.4,z+.03,1.2,3.1,.6,'dark');B(X0,z+.25,1.5,.6,.3,'stone',1.15);ad(new T.CylinderGeometry(.22,.36,1.55,9),'stone',X0,2.25,z+.3);ad(new T.SphereGeometry(.3,9,7),'stone',X0,2.95,z+.3,0,[1.15,.7,.8]);ad(new T.SphereGeometry(.17,9,7),'stone',X0,3.35,z+.32);B(X0+.3,z+.42,.12,.12,.8,'stone',2.1)}fine()}
// testata verso Cittadella
{const s=S0+N*LB,p=D(s),q=Y(s);g=nasce(p[0],p[1],1190);g.userData.f=1944;const L=fronte(D(s,4.8),D(s,-4.8),q);arco(0,L,6.4,L/2,2.2,3,.5,'luM',0);spes(semi(L/2,3,2.2,2.65,0,Math.PI,14),.12,'pgC',0,0,.5);tim(L/2,6.4,L+.6,2.7,0,.5,'luM');B(L/2,.4,L+.6,.7,.25,'pgC',6.25);fine()}}
FR=null}
// ---- palazzi: Vescovile, di Giustizia, Cavriani, Arrivabene, Andreani e degli Studi, guardando foto libere di Wikimedia Commons; le facciate di prima dei rifacimenti e i lati non fotografati sono verosimili
{const conci=(base,rows,bw,f)=>{const k=document.createElement('canvas');k.width=k.height=512;const q=k.getContext('2d'),h=512/rows;q.fillStyle=base;q.fillRect(0,0,512,512);for(let r=0;r<rows;r++){const n=Math.round(8/bw),w=512/n;for(let j=0;j<=n;j++){const x=(j-(r%2)/2)*w,t=hsh(r,j%n,7),y=r*h;q.fillStyle=t<.5?`rgba(90,70,50,${(.5-t)*.3})`:`rgba(255,250,235,${(t-.5)*.35})`;q.fillRect(x,y,w,h);q.fillStyle=`rgba(255,250,235,${f*.6})`;q.fillRect(x,y,w,2);q.fillStyle=`rgba(70,52,38,${f})`;q.fillRect(x,y+h-3,w,3);q.fillRect(x+w-2,y,2,h)}}const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;return new T.MeshLambertMaterial({map:t})};
mt.vsP=conci('#cfbe98',14,2,.24);mt.vsP.color=col('#e3d0a6');mt.giP=conci('#dccdb0',12,1.6,.4);mt.anP=conci('#b3ab9c',9,2.7,.2);mt.anM=new T.MeshLambertMaterial({map:tinta('#a95f45',.5)});
for(const[n,c]of[['vsA','#dec798'],['vsC','#dccfae'],['vsR','#cbb793'],['peV','#98b9a6'],['peD','#779a89'],['giA','#ecdab5'],['giC','#f0e6d0'],['cvA','#c9c6be'],['cvC','#c2ae92'],['cvV','#76835c'],['cvD','#525e3d'],['arA','#d0693f'],['arC','#e5d8c2'],['arV','#8a8372'],['arD','#625c4e'],['anC','#cdc6b7'],['anO','#dcaa4b'],['anI','#cf7f42'],['anV','#74433a'],['anG','#cdae78'],['stA','#dc9a62'],['stB','#b3a68f'],['vtC','#cdbb9c'],['priA','#c9a57e'],['bluV','#4d74a8']])nuovo(n,c,1);
const GI=Math.PI*2,fine=()=>{FR=null;g.userData.case=1;S.add(g);minori.push(g)},fronte=(a,b,q)=>{const L=lato0(a,b);FR[3]=q-g.position.y;return L},
semi=(x,y,r1,r2,a0,a1,k=8)=>{const p=[];for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r1,y+Math.sin(a)*r1])}for(let i=k;i>=0;i--){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r2,y+Math.sin(a)*r2])}return p},
quadro=(x,y,z,w,h,mc,mi,s=.12)=>{RQ(x,y,z,w,h,0,mc);RQ(x,y+s,z+.02,w-2*s,h-2*s,0,mi)},
vetro=(x,y,z,w,h,nx,ny,m='iron')=>{RQ(x,y,z,w,h,0,'dark');for(let k=1;k<nx;k++)B(x-w/2+k*w/nx,z+.02,.05,.04,h,m,y);for(let k=1;k<ny;k++)B(x,z+.02,w,.04,.05,m,y+k*h/ny)},
arco=(x0,x1,H,c,r,y,d,m,z,b=-1.2,n=12)=>{const p=[[x0,b],[x0,H],[x1,H],[x1,b],[c+r,b]];for(let k=0;k<=n;k++)p.push([c+Math.cos(Math.PI*k/n)*r,y+Math.sin(Math.PI*k/n)*r]);p.push([c-r,b]);spes(p,d,m,0,0,z)},
piano=(L,y0,y1,d,m,z=0)=>spes([[0,y0],[0,y1],[L,y1],[L,y0]],d,m,0,0,z),
// zoccolo interrotto dal portone
zoc=(L,c,hw,z,d,h,m,y)=>{for(const[p,q]of[[-.05,c-hw],[c+hw,L+.05]])B((p+q)/2,z,q-p,d,h,m,y)},
// persiane chiuse
pers=(x,y,z,w,h,m,md)=>{RQ(x,y,z,w,h,0,m);const n=Math.round(h/.2);for(let k=0;k<n;k++)for(const e of[-1,1])RQ(x+e*w/4,y+.12+k*(h-.24)/n,z+.015,w/2-.2,.05,0,md);RQ(x,y,z+.02,.05,h,0,md)},
// timpani delle finestre: a punta e curvi
punta=(x,y,w,h,z,m,mi)=>{B(x,z+.12,w,.26,.14,m,y);spes([[x-w/2,y+.14],[x,y+h],[x+w/2,y+.14]],.1,mi||m,0,0,z);for(const e of[-1,1])spes([[x,y+h-.05],[x+e*w/2,y+.1],[x+e*w/2,y+.24],[x,y+h+.12]],.24,m,0,0,z)},
curvo=(x,y,w,h,z,m,mi)=>{B(x,z+.12,w,.26,.14,m,y);const R=(w*w/4+h*h)/(2*h),a=Math.asin(w/2/R),cy=y+h-R+.08;spes(semi(x,cy,R-.05,R,Math.PI/2-a,Math.PI/2+a,8).slice(0,9),.1,mi||m,0,0,z);spes(semi(x,cy,R-.14,R,Math.PI/2-a,Math.PI/2+a,8),.24,m,0,0,z)},
balu=(x0,x1,y,h,z,m)=>{const w=x1-x0,c=(x0+x1)/2,n=Math.max(2,Math.round(w/.27));B(c,z,w,.26,.12,m,y);B(c,z,w,.3,.13,m,y+h-.13);for(let k=0;k<n;k++){const x=x0+w*(k+.5)/n;B(x,z,.09,.09,h-.25,m,y+.12);B(x,z,.15,.15,(h-.25)*.35,m,y+.12+(h-.25)*.15)}},
balcone=(c,w,d,y,h,m)=>{B(c,d/2,w,d,.26,m,y);balu(c-w/2+.1,c+w/2-.1,y+.26,h,d-.2,m);for(const e of[-1,1]){B(c+e*(w/2-.14),d-.2,.28,.32,h+.05,m,y+.26);B(c+e*(w/2-.14),d/2-.05,.2,d-.3,.12,m,y+.14+h);for(let k=0;k<Math.floor(d/.35);k++)B(c+e*(w/2-.14),.2+k*.35,.1,.1,h-.1,m,y+.26)}},
arto=(p,q,r,m,r2=r*.8)=>{const a=new T.Vector3(...p),d=new T.Vector3(...q).sub(a),l=d.length(),e=new T.CylinderGeometry(r2,r,l,7);e.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));ad(e,m,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2)},
palla=(x,y,z,m,a,b,c)=>ad(new T.SphereGeometry(1,9,7),m,x,y,z,0,[a,b,c]),
urna=(x,y,z,m,s=1)=>{B(x,z,.5*s,.5*s,.3*s,m,y);ad(new T.LatheGeometry([[.12,0],[.1,.18],[.3,.45],[.34,.75],[.2,.95],[.1,1],[.14,1.12],[.02,1.35]].map(p=>new T.Vector2(p[0]*s,p[1]*s)),12),m,x,y+.3*s,z)},
// statua con la veste lunga
statua=(x,y,z,h,m,e=1)=>{const s=h/2;B(x,z,.6*s,.5*s,.12*s,m,y);ad(new T.LatheGeometry([[.27,0],[.24,.4],[.2,.85],[.23,1.15],[.27,1.45],[.12,1.6],[.07,1.68]].map(p=>new T.Vector2(p[0]*s,p[1]*s)),10),m,x,y+.1*s,z,0,[1,1,.75]);palla(x,y+1.88*s,z+.02,m,.12*s,.155*s,.13*s);arto([x+e*.25*s,y+1.48*s,z],[x+e*.42*s,y+1.12*s,z+.12*s],.07*s,m);arto([x+e*.42*s,y+1.12*s,z+.12*s],[x+e*.4*s,y+1.55*s,z+.25*s],.055*s,m);arto([x-e*.25*s,y+1.48*s,z],[x-e*.3*s,y+1.02*s,z+.12*s],.07*s,m);arto([x-e*.3*s,y+1.02*s,z+.12*s],[x-e*.05*s,y+1.08*s,z+.24*s],.055*s,m)},
// gigante che regge il balcone
atlante=(x,y,z,h,m,e)=>{const s=h/2.05,P=(a,b,c)=>[x+a*s,y+b*s,z+c*s];B(x,z,.72*s,.62*s,.1*s,m,y);arto(P(-.13,.1,0),P(-.15,.52,.06),.085*s,m,.1*s);arto(P(-.15,.52,.06),P(-.11,.98,0),.1*s,m,.13*s);arto(P(.15,.1,.02),P(.16,.52,.1),.085*s,m,.1*s);arto(P(.16,.52,.1),P(.1,.98,0),.1*s,m,.13*s);palla(x,y+1*s,z+.01,m,.24*s,.16*s,.17*s);arto(P(0,1,0),P(0,1.5,.02),.19*s,m,.25*s);palla(x,y+1.42*s,z+.05*s,m,.27*s,.17*s,.18*s);arto(P(.2,1.02,.12),P(-.16,.7,.12),.07*s,m,.1*s);palla(x+e*.03*s,y+1.72*s,z+.08*s,m,.12*s,.16*s,.13*s);palla(x+e*.03*s,y+1.63*s,z+.15*s,m,.09*s,.1*s,.07*s);for(const k of[-1,1]){arto(P(k*.25,1.5,0),P(k*.44,1.78,.06),.08*s,m,.07*s);arto(P(k*.44,1.78,.06),P(k*.14,1.97,.02),.07*s,m,.05*s)}},
// mezza figura che esce dalla parete, con le braccia conserte
mezzo=(x,y,z,h,m,e)=>{const s=h/3,P=(a,b,c)=>[x+a*s,y+b*s,z+c*s];arto(P(0,0,0),P(0,1.1,.06),.36*s,m,.33*s);arto(P(0,1,.05),P(0,1.95,.1),.34*s,m,.46*s);palla(x,y+1.78*s,z+.18*s,m,.5*s,.3*s,.28*s);palla(x,y+2.5*s,z+.3*s,m,.24*s,.32*s,.25*s);palla(x,y+2.28*s,z+.44*s,m,.18*s,.24*s,.14*s);for(const k of[-1,1]){arto(P(k*.48,1.9,.1),P(k*.55,1.25,.22),.15*s,m,.13*s);arto(P(k*.55,1.25,.22),P(-k*.12,1.3+k*e*.14,.5),.13*s,m,.1*s)}palla(x,y+.3*s,z+.12*s,m,.44*s,.26*s,.3*s)},
bocche=(L,n,y,z,w,h,m,salta)=>{for(let k=0;k<n;k++){const x=L*(k+.5)/n;if(salta&&salta(x))continue;quadro(x,y,z,w+.3,h+.24,m,'dark');for(let j=1;j<4;j++)B(x-w/2+j*w/4,z+.03,.04,.04,h,'iron',y+.12)}},
// facciata com'era prima del rifacimento: intonaco, finestre ad arco, cornice di mattoni
prima=(a,b,q,H,n,m,y0,y1,xp,r=0)=>{g=nasce((a[0]+b[0])/2,(a[1]+b[1])/2,y0);g.userData.f=y1;const L=fronte(a,b,q);if(r)arco(0,L,6,xp,r,3.4,.1,m,0);else piano(L,-1.2,6,.1,m);piano(L,6,H,.1,m);B(L/2,.12,L,.16,.3,'cotto',5.9);B(L/2,.2,L,.4,.35,'cotto',H-.45);modi(L,H-.75,.2,.6,.22,'cotto');for(let k=0;k<n;k++){const x=L*(k+.5)/n;for(let y=6.9;y<H-3;y+=4.4){apre(x,y,.12,1.5,2.5,.75,'cotto');apre(x,y+.1,.14,1.1,2.15,.55,'dark')}if(Math.abs(x-xp)>2.6){RQ(x,2,.12,1.3,1.7,0,'cotto');vetro(x,2.15,.14,1,1.4,4,3)}}if(r)spes(semi(xp,3.4,r,r+.4,0,Math.PI,12),.12,'cotto',0,0,.08);else{apre(xp,-.2,.12,3.3,4.6,1.65,'cotto');apre(xp,-.2,.15,2.6,4.1,1.3,'wood')}fine()};

// ======== PALAZZO VESCOVILE, gia' Bianchi, in piazza Sordello
{const a=[258.8,-423.6],b=[283.1,-456.8],q=10.3,A='vsA',C='vsC';prima(a,b,q,19.6,11,'priA',1000,1780,20.7,1.7);
g=nasce(271,-440,1780);const L=fronte(a,b,q),c=20.7,O=[0,3.7,7.7,11.3,14.8,18.35],X=[];O.forEach((d,i)=>{X.push([c-d,i]);if(i)X.push([c+d,i])});
arco(0,L,6.15,c,1.9,3.4,.12,'vsP',0);piano(L,6.15,19.4,.12,A);for(const[x0,x1]of[[0,c-1.9],[c+1.9,L]])B((x0+x1)/2,.12,x1-x0,.24,1.15,'vsR',0);for(const[x0,x1]of[[0,c-1.9],[c+1.9,L]])B((x0+x1)/2,.14,x1-x0,.28,.12,C,1.15);
B(L/2,.16,L+.1,.3,.25,C,6);B(L/2,.14,L,.24,.6,C,6.25);B(L/2,.2,L+.15,.4,.14,C,6.85);B(L/2,.14,L,.2,.2,C,13.2);B(L/2,.18,L+.1,.32,.14,C,13.4);B(L/2,.14,L,.18,.12,C,14.25);
for(const d of[5.7,16.55,20.05])for(const e of[-1,1]){const x=Math.min(L-.42,Math.max(.42,c+e*d));for(let k=0;k<21;k++)B(x,.14,k%2?.72:.94,.26,.54,C,7+k*.59)}
for(const[x,i]of X){if(i){quadro(x,2,.13,1.95,3.1,C,'dark',.2);vetro(x,2.2,.16,1.5,2.7,4,6);B(x,.3,2.1,.36,.16,C,1.86);for(const e of[-1,1]){B(x+e*.62,.24,.2,.24,.25,C,1.6);B(x+e*.82,.42,.05,.05,2.6,'iron',2.1)}for(let k=0;k<6;k++)B(x-.7+k*.28,.42,.04,.04,2.6,'iron',2.1);for(const y of[2.1,3.4,4.7])B(x,.42,1.7,.04,.05,'iron',y);for(const e of[-1,1])ad(new T.TorusGeometry(.24,.03,5,12),'iron',x+e*.32,5.05,.42);palla(x,5.4,.42,'iron',.07,.2,.05);RQ(x,.3,.26,1.3,.55,0,C);RQ(x,.38,.28,1.05,.4)}
quadro(x,7.25,.13,2,3.55,C,A,.24);pers(x,7.4,.17,1.5,3.1,'peV','peD');if(!i){for(const e of[-1,1])B(x+e*1.15,.18,.36,.3,4.9,C,7.2);RQ(x,10.7,.2,1.9,1.6,0,C);palla(x,11.5,.2,C,.62,.72,.12);palla(x,11.5,.28,'stone',.32,.42,.12);punta(x,12,3.3,1,.13,C)}else{B(x,.16,2.05,.16,.34,C,10.8);(i%2?curvo:punta)(x,11.1,2.5,.8,.13,C);palla(x,11.45,.24,C,.26,.3,.1)}
quadro(x,14.45,.13,1.9,3.45,C,A,.2);pers(x,14.6,.17,1.5,3,'peV','peD');(i%2?punta:curvo)(x,17.95,2.3,.55,.13,C);tondo(x,18.72,.15,.17,'dark');if(i===1||i===5||!i)balu(x-.8,x+.8,13.55,.72,.2,C);if(i===5){balcone(x,2.3,.85,6.6,.85,C);for(const e of[-1,1])B(x+e*.8,.35,.2,.5,.45,C,6.15)}else if(i===1)balu(x-.85,x+.85,6.99,.75,.22,C)}
// portale con i due giganti
spes(semi(c,3.4,1.9,2.35,0,Math.PI,14),.22,C,0,0,.1);for(const e of[-1,1]){B(c+e*2.12,.24,.45,.3,3.4,C,0);const x=c+e*3;B(x,.72,1.15,1.1,.3,'stone',0);B(x,.72,.98,.95,1.65,C,.3);B(x,.72,1.15,1.1,.16,C,1.95);atlante(x,2.1,.75,3.05,'stone',-e);B(x,.7,.85,.95,.9,C,5.15)}B(c,.5,.5,.55,.8,C,5.3);balcone(c,7.1,1.55,6.05,.95,C);
palla(c,6.9,1.52,'iBianco',.42,.62,.07);RQ(c,6.75,1.6,.4,.32,0,'anO');RQ(c,6.5,1.6,.4,.24,0,'bluV');B(c,1.55,.9,.06,.07,'peV',7.3);
// cornicione, balaustra e statue
B(L/2,.2,L+.2,.4,.2,C,18.95);modi(L,19.12,.35,.62,.24,C);B(L/2,.45,L+.9,1.1,.2,C,19.42);B(L/2,.5,L+1.2,1.3,.12,'anV',19.62);
const zb=-.25;B(L/2,zb,L,.5,.35,C,19.7);for(const[d0,d1]of[[5.7,16.55]])for(const e of[-1,1]){const x=c+e*(d0+d1)/2;B(x,zb,d1-d0,.3,.95,A,20.05);B(x,zb,d1-d0,.42,.14,C,20.9)}for(const e of[-1,1]){const p=[c+e*16.8,c+e*19.9].sort((s,t)=>s-t);balu(p[0],p[1],20.02,1,zb,C);const r=[c+e*2.4,c+e*5.5].sort((s,t)=>s-t);balu(r[0],r[1],20.02,1,zb,C);for(const d of[5.7,9.4,13,16.55,20]){const x=c+e*d;B(x,zb,.62,.6,1.12,C,20);if(d===9.4||d===13)urna(x,21.1,zb,'stone',.75);else statua(x,21.1,zb,2.15,'stone',e)}}
B(c,zb,4.8,.6,1.35,A,20);B(c,zb,5,.75,.18,C,21.3);palla(c,22.45,zb,'stone',.85,1.05,.22);palla(c,22.45,zb+.2,C,.5,.66,.12);for(const e of[-1,1]){arto([c+e*1,21.5,zb],[c+e*1.25,22.35,zb+.05],.2,'stone',.17);palla(c+e*1.28,22.7,zb+.05,'stone',.17,.2,.17);arto([c+e*1.2,22.3,zb],[c+e*.7,22.85,zb+.1],.09,'stone');ad(new T.TorusGeometry(.5,.12,6,14),'stone',c+e*.8,21.85,zb)}for(let k=0;k<5;k++)B(c-.4+k*.2,zb,.1,.12,.35+(k%2?0:.12),'stone',23.45);B(c,zb,1,.3,.14,'stone',23.35);fine()}

// ======== PALAZZO DI GIUSTIZIA in via Carlo Poma: bugne, undici campate e i giganti di stucco
{const n0=[.08,-.18],a=[-365.8+n0[0],345.8+n0[1]],b=[-419.4+n0[0],321.4+n0[1]],q=7.2,P='giP',A='giA',C='giC';prima(a,b,q,18.5,11,'priA',1450,1603,29.4);
g=nasce(-392.6,333.6,1603);const L=fronte(a,b,q),n=11,p=L/n,c=L/2;piano(L,-1.2,7.2,.2,P);piano(L,7.2,18.7,.15,A);zoc(L,c,1.3,.25,.4,.8,C,-.1);bocche(L,n,.06,.46,1,.4,C,x=>Math.abs(x-c)<2);
B(c,.3,L+.2,.5,.3,C,7);B(c,.2,L,.35,.35,A,7.3);B(c,.35,L+.3,.6,.16,C,8.4);
for(let k=0;k<n;k++){const x=(k+.5)*p,mz=k===5;if(!mz){quadro(x,2.05,.21,1.95,3.4,C,'dark',.25);vetro(x,2.3,.25,1.45,2.9,4,6);B(x,.5,2.3,.6,.2,C,1.9);for(const e of[-1,1])B(x+e*.85,.4,.24,.4,.4,C,1.5);for(let j=0;j<7;j++)B(x-.72+j*.24,.68,.04,.04,1.15,'iron',2.1);B(x,.68,1.6,.05,.06,'iron',3.2);B(x,.72,1.6,.05,.06,'iron',2.5);for(const e of[-1,1])B(x+e*.75,.46,.04,.45,.05,'iron',3.2);B(x,.4,2.7,.6,.2,C,5.75);B(x,.3,2.3,.35,.3,C,5.45);for(const e of[-1,1])B(x+e*1,.34,.24,.4,.5,C,5.25);balu(x-.95,x+.95,7.5,.9,.32,C)}
quadro(x,8.6,.16,2,3.75,C,'dark',.25);vetro(x,8.8,.2,1.5,3.3,3,5,'cvC');for(const e of[-1,1])B(x+e*1.02,.24,.22,.26,3.7,C,8.6);B(x,.26,2.5,.36,.3,C,12.3);(k%2?curvo:punta)(x,12.6,2.7,.85,.16,C,A);
quadro(x,14.15,.16,1.75,2,C,'dark',.22);vetro(x,14.35,.2,1.3,1.6,2,3,'cvC');
for(const e of[-1,1]){RQ(x+e*(p/2-.95),3.4,.21,.5,1.3,0,C)}}
// lesene che si allargano verso l'alto e diventano figure
for(let k=0;k<=n;k++){const x=Math.min(L-.72,Math.max(.72,k*p));B(x,.42,1.35,.75,7.2,P,0);for(let j=0;j<3;j++)quadro(x,1.2+j*2,.81,1.05,1.3,C,P,.09);B(x,.45,1.5,.85,1.25,C,7.3);RQ(x,7.6,.89,1,.6,0,A);spes([[x-.38,8.55],[x-.52,12],[x+.52,12],[x+.38,8.55]],.6,C,0,0,.15);for(const e of[-1,0,1])B(x+e*.24,.77,.09,.05,2.9,A,8.85);B(x,.45,1.2,.72,.16,C,12);
mezzo(x,12.15,.55,3.6,'giC',k%2?1:-1);B(x,.4,1.1,.6,3.8,A,12.15-.02);B(x,.55,1.35,.95,.18,C,16.2);for(const e of[-1,1])ad(new T.CylinderGeometry(.2,.2,.75,10).rotateX(Math.PI/2),C,x+e*.55,16.05,.7);B(x,.5,1.5,1.05,.5,A,16.38);B(x,.62,1.75,1.35,.22,C,17.35);B(x,.68,1.95,1.55,.16,C,17.57);B(x,.3,1.4,.9,1.15,A,17.7);B(x,.3,1.6,1.1,.14,'coppo',18.85)}
B(c,.25,L+.1,.45,.5,A,16.4);modi(L,16.95,.45,.42,.2,C);B(c,.45,L+.3,.9,.2,C,17.3);B(c,.5,L+.5,1.05,.14,C,17.5);B(c,.2,L,.5,.75,A,17.64);B(c,.35,L+.2,.85,.1,'coppo',18.39);
// portale, balcone e cartiglio
RQ(c,-.1,.24,3.4,5.4,0,C);apre(c,-.1,.28,2.5,4.9,1.25);RQ(c,-.1,.3,2.3,3.5,0,'pBruna');for(const e of[-1,1])for(let k=0;k<4;k++)quadro(c+e*.57,.15+k*.82,.32,.85,.68,'dark','wood',.08);for(const e of[-1,1]){B(c+e*1.5,.45,.5,.6,4.9,C,0);B(c+e*1.75,.75,.5,1.2,.8,C,5.9);B(c+e*1.75,.6,.4,.8,.5,C,5.4)}spes(semi(c,3.65,1.25,1.6,0,Math.PI,12),.35,C,0,0,.2);balcone(c,4.9,1.7,6.7,.95,C);palla(c,13.75,.35,C,.8,1,.25);palla(c,13.75,.55,'stone',.45,.62,.15);
for(const e of[-1,1])arto([c+e*1.2,7.9,1.6],[c+e*1.2,9.9,2.5],.035,'iron');for(const[k,m]of[[0,'peD'],[1,'iBianco'],[2,'cotto']])RQ(c-1.55+k*.3,8.5,2.35,.3,1.2,0,m);RQ(c+1.2,8.5,2.35,.9,1.2,0,'bluV');fine()}

// ======== PALAZZO CAVRIANI in via Trento, 1756, e il muro del giardino con i busti
{const a=[-194.5,-765.9],b=[-150.5,-748.7],q=8,A='cvA',C='cvC';prima(a,b,q,18.6,13,'priA',1310,1756,23.6);
g=nasce(-172.5,-757.3,1756);const L=fronte(a,b,q),n=13,p=L/n,c=L/2;piano(L,-1.2,18.8,.12,A);zoc(L,c,1.65,.16,.3,1.05,C,-.1);zoc(L,c,1.65,.2,.38,.14,C,.95);bocche(L,n,.2,.32,1.05,.45,A,x=>Math.abs(x-c)<2);
B(c,.18,L+.1,.3,.35,C,6.1);B(c,.26,L+.2,.46,.18,C,6.45);B(c,.16,L,.2,.16,C,7.65);B(c,.16,L,.22,.22,C,13.2);B(c,.2,L+.1,.34,.12,C,13.42);
for(let k=0;k<n;k++){const x=(k+.5)*p,mz=k===6;if(!mz){quadro(x,1.45,.13,1.9,3.55,C,'dark',.22);vetro(x,1.65,.17,1.45,3.1,5,7);B(x,.28,2.2,.42,.16,C,1.3);B(x,.2,2,.3,.3,C,5);B(x,.32,2.45,.55,.18,C,5.3)}
quadro(x,7.8,.13,1.75,3.65,C,A,.2);pers(x,7.95,.17,1.35,3.25,'cvV','cvD');B(x,.18,1.9,.24,.25,C,11.4);(k%2?curvo:punta)(x,11.65,2.35,.8,.13,C,A);
quadro(x,14.05,.13,1.65,2.35,C,A,.18);pers(x,14.2,.17,1.3,2.05,'cvV','cvD');B(x,.24,1.85,.36,.13,C,13.95);B(x,.22,1.8,.3,.12,C,16.4)}
for(const e of[-1,1])for(let k=0;k<18;k++)B(c+e*(L/2-.45),.15,k%2?.62:.88,.24,.62,C,1.1+k*.88);
B(c,.2,L+.1,.36,.25,C,17.1);for(let k=0,m=Math.round(L/.9);k<m;k++)B((k+.5)*L/m,.42,.26,.7,.6,C,17.4);B(c,.5,L+.8,1.1,.2,C,18);B(c,.58,L+1.1,1.3,.2,C,18.2);
// portale con le due colonne bianche
RQ(c,-.1,.2,3.3,5.5,0,C);apre(c,-.1,.24,2.5,4.95,1.25);RQ(c,-.1,.27,2.3,3.5,0,'pBruna');for(const e of[-1,1]){for(let k=0;k<4;k++)quadro(c+e*.57,.15+k*.82,.29,.85,.68,'dark','wood',.08);const x=c+e*1.95;B(x,1,.95,.95,.95,'stone',-.1);CY(x,1,.42,.16,.85,'iBianco');CY(x,1,.33,4.3,1,'iBianco');CY(x,1,.42,.14,5.2,'iBianco');B(x,1,.95,.95,.16,'iBianco',5.34);B(x,.22,.7,.3,5.5,C,0)}B(c,.75,5,1.5,.5,C,5.5);balcone(c,5.2,1.75,6,1,C);fine();
// muro del giardino: pilastri con i busti e cancellata
g=nasce(-168,-745,1826);const N=[.364,-.931],D=(s,o)=>[a[0]+.931*s+(-N[0])*o,a[1]+.364*s-N[1]*o],R0=12.4,l=fronte(D(1,R0),D(46,R0),q-.1),m=10;B(l/2,0,l,.5,.95,'luM',-.6);B(l/2,0,l,.62,.12,'stone',.35);for(let k=0;k<=m;k++){const x=l*k/m;B(x,0,.8,.8,2.6,'luM',-.6);B(x,0,1,1,.18,'stone',2);CY(x,0,.17,.22,2.15,'stone');arto([x,2.3,0],[x,2.62,0],.16,'stone',.36);palla(x,2.64,0,'stone',.36,.13,.19);CY(x,.02,.085,.25,2.68,'stone');palla(x,3.02,.03,'stone',.145,.19,.165);palla(x,3.1,-.03,'stone',.16,.14,.17);palla(x,3.0,.19,'stone',.03,.05,.04);if(k%2)palla(x,2.88,.13,'stone',.09,.12,.07)}
for(let k=0;k<l*6;k++){const x=(k+.5)/6;if(Math.abs(((x/(l/m))%1)-.5)<.41)B(x,0,.035,.035,1.55,'iron',.45)}B(l/2,0,l,.05,.05,'iron',1.7);B(l/2,0,l,.05,.05,'iron',.65);fine();griglia([[D(1,R0-.25),D(46,R0-.25),D(46,R0+.25),D(1,R0+.25)]],2,1826,{})}

// ======== PALAZZO ARRIVABENE: la torre d'angolo rossa e le due ali
{const q=8.1,A='arA',C='arC',V='arV',W='arD',
persA=(x,y,z,w,h)=>{vetro(x,y,z,w,h,2,3,'iBianco');for(const e of[-1,1]){const X0=x+e*(w*.76);RQ(X0,y,z+.02,w*.48,h,0,V);for(let k=0;k<Math.round(h/.2);k++)RQ(X0,y+.08+k*.2,z+.035,w*.36,.05,0,W)}},
terra=(x,m=C)=>{quadro(x,.95,.12,1.6,3.6,A,'dark',.12);vetro(x,1.1,.15,1.3,3.2,3,5,'cvC');for(let k=0;k<6;k++)B(x-.7+k*.28,.38,.035,.035,3.5,'iron',.95);for(let k=0;k<6;k++)B(x,.38,1.5,.035,.04,'iron',1+k*.68);B(x,.2,1.7,.2,.12,m,.82)},
ovale=(x,y)=>{palla(x,y,.1,C,.44,.33,.05);palla(x,y,.13,'dark',.33,.23,.05)};
const T0=[[-227.5,-312.7],[-235.8,-315.3]],T1=[[-230.1,-304.4],[-227.5,-312.7]];
[T0,T1].forEach(([a,b],t)=>{g=nasce(-231.6,-308.9,1480);const L=fronte(a,b,q);piano(L,-1.2,25.7,.1,A);B(L/2,.12,L+.05,.2,.6,'stone',-.2);for(const u of[.27,.76]){const x=L*(t?1-u:u);terra(x);
B(x,.22,1.7,.3,.14,A,10.95);B(x,.28,1.95,.45,.14,'cotto',11.1);persA(x,7.85,.12,1.15,2.95);persA(x,12.3,.12,.85,1.3);ovale(x,15.55);
quadro(x,18.6,.11,1.85,2.95,A,'dark',.15);pers(x,18.85,.15,1.3,2.5,V,W);B(x,.2,2.1,.32,.16,A,21.5);B(x,.3,2.4,.5,.16,'cotto',21.66);ovale(x,23.45)}
for(const[y,h,d]of[[7.05,.3,.22],[14.75,.4,.24],[17.8,.4,.26],[22.5,.28,.2]]){B(L/2,d/2,L+d,d,h,C,y);B(L/2,d/2+.03,L+d+.06,d+.08,.09,C,y+h)}B(L/2,.2,L+.3,.4,.3,C,24.3);modi(L,24.6,.35,.5,.2,C);B(L/2,.4,L+.8,.85,.22,C,24.95);B(L/2,.45,L+1,1,.25,C,25.17);
// balcone d'angolo di ferro battuto
const w=t?3.6:6.2,x0=t?L-w:0,cx=x0+w/2+(t?.55:-.55);B(cx,.6,w+1.1,1.2,.24,C,7.35);for(let k=0;k<(t?2:4);k++)B(t?x0+.4+k*1.6:.9+k*1.7,.5,.3,.9,.55,C,6.85);const bw=w+1.1,b0=cx-bw/2;for(let k=0;k<=bw/.17;k++){const x=b0+.05+k*.17;B(x,1.2,.035,.035,.95,'iron',7.6);B(x,1.27,.035,.035,.4,'iron',7.7)}B(cx,1.16,bw,.07,.07,'iron',8.55);B(cx,1.16,bw,.05,.05,'iron',7.7);const xe=t?b0:b0+bw;for(let k=0;k<7;k++)B(xe,.1+k*.17,.035,.035,.95,'iron',7.6);B(xe,.58,.07,1.2,.07,'iron',8.55);
if(!t){palla(.02,14.6,.05,C,.4,.55,.4);B(.7,.3,.9,.06,.4,C,14.3)}fine()});
[[[-235.8,-315.3],[-262.7,-324.1],7],[[-237.8,-280.1],[-230.1,-304.4],7]].forEach(([a,b,n],t)=>{g=nasce((a[0]+b[0])/2,(a[1]+b[1])/2,1480);const L=fronte(a,b,q),p=L/n,xp=t?-99:1.5*p;piano(L,-1.2,16.4,.08,A);t?B(L/2,.1,L,.18,.6,'stone',-.2):zoc(L,xp,1.6,.1,.18,.6,'stone',-.2);for(let k=0;k<n;k++){const x=(k+.5)*p;if(Math.abs(x-xp)>1)terra(x);persA(x,7.9,.1,1.05,2.6);B(x,.2,1.6,.3,.14,A,10.7);B(x,.26,1.85,.42,.14,'cotto',10.84);persA(x,12,.1,.8,1.15);ovale(x,14.55)}
if(!t){RQ(xp,-.1,.1,3.2,5.3,0,C);apre(xp,-.1,.13,2.5,4.8,1.25);RQ(xp,-.1,.16,2.3,3.45,0,'pBruna');for(const e of[-1,1])for(let k=0;k<4;k++)quadro(xp+e*.57,.15+k*.8,.18,.85,.68,'dark','wood',.08);B(xp,.25,3.6,.45,.22,C,5.15)}
B(L/2,.1,L,.2,.3,C,7.05);B(L/2,.12,L,.26,.09,C,7.35);B(L/2,.12,L,.22,.22,C,13.75);B(L/2,.18,L,.36,.25,C,15.35);modi(L,15.6,.3,.5,.18,C);B(L/2,.36,L+.2,.75,.3,C,15.95);fine()})}

