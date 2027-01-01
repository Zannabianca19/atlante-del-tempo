// ---- CORSO DELLA LIBERTA': i palazzi aperti nell'aprile 1959 sopra il Rio coperto. Portici guardando una foto libera (adirricor, 28 luglio 2012, CC BY 3.0, Commons); facciate guardando, senza copiarle, le foto d'archivio del 1959 su Lombardia Beni Culturali (IMM-SW2s1-0001614, IMM-2s020-0002320) e una foto libera di piazza Cavallotti (Gian Luca Sgaggero, 8 dicembre 2012, CC BY 2.0, Commons)
// Veri: pilastri a lama di marmo, pavimento a tasselli, mezzanino vetrato, tubi al neon, losanghe graffite, finestre in fila, cornice a telaio aperto, archi alti di pietra dall'altro lato. Verosimili: misure, numero delle campate, colori delle losanghe (le foto del 1959 sono in bianco e nero), balconi, negozi
// I portici alti (pil) sono preparati in 200-case.js: qui si mettono pilastri, archi e pelle dei muri
{const LB=minori.lib||{},{G,l,M,PI,bx,tela,macchie,muro,lastra,BI,PI2,chiudi}=minori.facciate(7.7),vet=minori.vetUmb,
mar=tela(256,512,(q,w,h)=>{q.fillStyle='#ece7db';q.fillRect(0,0,w,h);macchie(q,w,h,['#d3cdc0','#f4f0e6','#c4bdb0','#dfd3bf'],120,.3,1.5);q.strokeStyle='#8f887b';q.lineWidth=1.6;for(let i=0;i<9;i++){q.globalAlpha=.35;q.beginPath();const x=hsh(i,1,41)*w;q.moveTo(x,0);q.bezierCurveTo(x+60,h*.3,x-70,h*.6,x+40,h);q.stroke()}q.globalAlpha=1;q.fillStyle='#98948d';for(let y=0;y<h;y+=128)q.fillRect(0,y,w,2)}),
cre=tela(256,256,(q,w,h)=>{q.fillStyle='#e3d9c2';q.fillRect(0,0,w,h);macchie(q,w,h,['#d6cab0','#ede5d2'],80,.22);q.fillStyle='#bfb298';q.fillRect(0,0,w,2);q.fillRect(0,0,2,h)}),
// losanghe chiare graffite sull'intonaco
los=tela(256,256,(q,w,h)=>{q.fillStyle='#bd9c76';q.fillRect(0,0,w,h);macchie(q,w,h,['#b08f69','#c9a985'],90,.2);q.strokeStyle='#f3ead8';q.lineWidth=17;for(const k of[-1,0,1]){q.beginPath();q.moveTo(k*w,0);q.lineTo(k*w+w,h);q.moveTo(k*w+w,0);q.lineTo(k*w,h);q.stroke()}}),
lis=tela(256,256,(q,w,h)=>{q.fillStyle='#dccfb6';q.fillRect(0,0,w,h);macchie(q,w,h,['#d1c3a8','#e6dbc5'],90,.18)}),
ros=tela(256,256,(q,w,h)=>{q.fillStyle='#d6b495';q.fillRect(0,0,w,h);macchie(q,w,h,['#caa585','#e0c1a4'],90,.2)}),
// pietra a conci di toni diversi
con=tela(512,512,(q,w,h)=>{q.fillStyle='#a89a84';q.fillRect(0,0,w,h);for(let r=0;r<8;r++){let x=-(r%2)*50,i=0;while(x<w){const d=70+hsh(r,i,5)*70;q.fillStyle=['#cdbfa6','#c4b498','#d6c9b0','#bfae92','#cbb999'][hsh(r,i,6)*5|0];q.fillRect(x+1,r*64+1,d-2,62);x+=d;i++}}macchie(q,w,h,['#b9aa90','#ddd1ba'],90,.16)}),
neon=new T.MeshBasicMaterial({color:'#fdfdf4'}),
// finestra piatta anni Cinquanta: pannello liscio da piano a piano, vetro con traverso, tapparella a volte abbassata
fin5=(w,s,y,W,H,k,o={})=>{const t=hsh(k,s*10|0,9);if(o.pan)w.p(bx(W+.34,o.pan,.07),o.pc||'#dcc9aa',s,y-.95+o.pan/2,.1);w.p(bx(W+.12,H+.12,.06),o.c||'#efe7d6',s,y+H/2,.12);w.p(bx(W,H,.05),'#2c3138',s,y+H/2,.14);w.p(bx(.06,H,.06),'#d8d2c4',s,y+H/2,.15);w.p(bx(W,.06,.06),'#d8d2c4',s,y+H*.68,.15);if(t>.45){const a=H*(t>.8?.96:.3+t*.3);w.p(bx(W,a,.05),o.ta||'#b9ad96',s,y+H-a/2,.17);for(let j=1;j<a/.28;j++)w.p(bx(W,.02,.02),'#9a8e78',s,y+H-j*.28,.2)}w.p(bx(W+.3,.1,.24),'#e9e1d0',s,y-.08,.14)},
// cornice a telaio aperto, come un pergolato, in cima
tela2=(w,s0,s1,H,n,c)=>{const L=s1-s0;w.p(bx(L,.28,.3),c,(s0+s1)/2,H-.02,.08);w.p(bx(L,.24,.22),c,(s0+s1)/2,H,1.5);for(let i=0;i<=n;i++)w.p(bx(.2,.22,1.5),c,s0+.1+i*(L-.2)/n,H,.8)},
// pilastri a lama di marmo fino al soffitto
lame=(w,s0,s1,n,S)=>{const g=lastra(.62,S+.1,1.05,mar,1.6,3.3);for(let i=0;i<=n;i++)w.m(g,mar,s0+.31+i*(s1-s0-.62)/n,S/2-.02,-.44)},
// fondo del portico: negozi con fascia di marmo crema, mezzanino di vetro scuro con telaio chiaro
fondo=(a,b,S,n)=>{const w=muro(a,b),L=w.L,p=L/n;w.p(bx(L,S-3.9,.05),'#23272c',L/2,3.9+(S-3.9)/2,-.1);w.m(lastra(L,.75,.14,cre,1.5,.75),cre,L/2,3.5,-.08);w.p(bx(L,.1,.1),'#c3bfb5',L/2,3.95,-.02);w.p(bx(L,.07,.1),'#b9b5ab',L/2,5.3,-.05);for(let i=0;i<=n;i++){const s=Math.min(L-.3,Math.max(.3,i*p));w.m(lastra(.6,3.3,.16,cre,1.5,1.6),cre,s,1.55,-.07)}for(let i=0;i<n*3;i++)w.p(bx(.07,S-3.9,.1),'#b9b5ab',(i+.5)*p/3,3.9+(S-3.9)/2,-.05);for(let i=0;i<n;i++){const s=(i+.5)*p,W=p-.6;w.m(new T.PlaneGeometry(W,2.75),vet,s,1.72,-.05);w.p(bx(W,.35,.14),'#6d6a64',s,.17,-.04);for(const e of[-.5,-.17,.17,.5])w.p(bx(.07,2.85,.1),'#c9c6be',s+e*(W-.07),1.72,0);w.p(bx(W,.08,.1),'#c9c6be',s,3.08,0)}},
// soffitto: travi chiare e tubi al neon
soff=(w,s0,s1,n,S)=>{const L=s1-s0;for(let i=0;i<=n;i++)w.p(bx(.34,.3,4.7),'#e4e0d6',s0+.31+i*(L-.62)/n,S-.13,-3.1);w.p(bx(L,.3,.3),'#e4e0d6',(s0+s1)/2,S-.13,-2.9);for(let i=0;i<n;i++)for(const o of[-1.9,-4.1])w.m(bx(1.5,.07,.13),neon,s0+.31+(i+.5)*(L-.62)/n,S-.14,o).castShadow=false},
// fronte a losanghe della banca: pannelli lisci fra i campi graffiti
banca=(w,s0,s1,n,S,H)=>{const L=s1-s0,F=(H-S)/5,p=(L-.62)/n;w.m(lastra(L,H-S,.16,los,1.5,1.9),los,(s0+s1)/2,S+(H-S)/2);w.p(bx(L+.06,.3,.3),'#e6dcc8',(s0+s1)/2,S+.1,.03);for(let f=1;f<5;f++)w.p(bx(L,.12,.08),'#eadfca',(s0+s1)/2,S+f*F,.09);for(let i=0;i<n;i++)for(let f=0;f<5;f++)fin5(w,s0+.31+(i+.5)*p,S+f*F+1.05,1.15,1.95,f,{pan:F-.16});for(let i=0;i<=n;i+=5)w.p(bx(.09,H-S,.06),'#7a6a55',s0+.31+i*p,S+(H-S)/2,.09);tela2(w,s0,s1,H+.15,n,'#ded4c0')},
// fronte liscio con le finestre legate in lunghe fasce
fasce=(w,s0,s1,n,S,H)=>{const L=s1-s0,F=(H-S)/5,p=(L-.62)/n;w.m(lastra(L,H-S,.16,lis,5,5),lis,(s0+s1)/2,S+(H-S)/2);w.p(bx(L+.06,.3,.3),'#ece4d3',(s0+s1)/2,S+.1,.03);for(let f=0;f<5;f++){const y=S+f*F+1.1;for(const e of[-.16,2])w.p(bx(L-1.2,.13,.26),'#f0e9da',(s0+s1)/2,y+e,.12);for(const e of[-1,1])w.p(bx(.13,2.2,.26),'#f0e9da',(s0+s1)/2+e*(L/2-.6),y+.92,.12);for(let i=0;i<n;i++)fin5(w,s0+.31+(i+.5)*p,y,1.5,1.85,f+7,{ta:'#c4bba8'})}tela2(w,s0,s1,H+.15,n,'#e4dccb')},
// fronte con gli archi di pietra alti e l'intonaco rosato sopra
archi=(w,s0,s1,n,S,H,o={})=>{const L=s1-s0,p=L/n,r=p/2-.48,yi=S-.75-r,sh=new T.Shape();sh.moveTo(0,-.3);sh.lineTo(0,S+1.3);sh.lineTo(L,S+1.3);sh.lineTo(L,-.3);for(let i=n;i--;){const c=(i+.5)*p;sh.lineTo(c+r,-.3);sh.lineTo(c+r,yi);sh.absarc(c,yi,r,0,PI,false);sh.lineTo(c-r,-.3)}sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:.75,bevelEnabled:false,curveSegments:12}),u=g.attributes.uv,q=g.attributes.position,N=g.attributes.normal;for(let i=0;i<u.count;i++)u.setXY(i,(Math.abs(N.getZ(i))>.5?q.getX(i):q.getZ(i)+(Math.abs(N.getX(i))>.5?0:q.getX(i)))/4.2,q.getY(i)/4.2);w.m(g,con,s1,0,-.66);
for(let i=0;i<n;i++){const c=s0+(i+.5)*p;for(let k=0;k<9;k++){const a=(k+.5)*PI/9;w.p(bx(.62,.55,.1),k===4?'#a39379':k%2?'#cfc1a6':'#c1b195',c+Math.cos(a)*(r+.3),yi+Math.sin(a)*(r+.3),.08,PI/2-a)}for(const f of[-1,1])w.p(bx(.5,.16,.84),'#dccfb6',c+f*(r+.22),yi-.02,-.28)}
const c0=(s0+s1)/2,y0=S+1.3,F=(H-y0)/5;w.p(bx(L+.06,.26,.34),'#dccfb6',c0,y0,.08);w.m(lastra(L,H-y0,.16,ros,5,5),ros,c0,y0+(H-y0)/2);for(const s of[s0+.5,s1-.5])w.m(lastra(1,H-y0,.1,con,4.2,4.2),con,s,y0+(H-y0)/2,.1);
for(let i=0;i<n;i++)for(let f=0;f<5;f++){const s=s0+(i+.5)*p,y=y0+f*F+.95;fin5(w,s,y,1.25,1.75,f+3,{c:'#c9ba9e',ta:'#a8a296'});if(!f){w.p(bx(.34,.6,.1),'#b9a98c',s,y+2.15,.12);w.p(bx(1.5,.1,.1),'#c9ba9e',s,y+1.92,.12)}}
// un balcone lungo di pietra con la ringhiera
if(o.b){const[i0,i1,f]=o.b,sa=s0+i0*p+.4,sb=s0+i1*p-.4,W=sb-sa,y=y0+f*F+.72;w.p(bx(W,.2,1.1),'#d5c8ae',(sa+sb)/2,y,.6);for(let k=0;k<=W/1.8;k++)w.p(bx(.24,.35,.8),'#c9ba9e',sa+.3+k*(W-.6)/Math.floor(W/1.8),y-.27,.45);for(let k=0;k<=W/.16;k++)w.p(bx(.05,.85,.05),'#5a544a',sa+k*W/Math.floor(W/.16),y+.52,1.1);w.p(bx(W,.09,.12),'#c9ba9e',(sa+sb)/2,y+.97,1.1);for(const e of[sa,sb])w.p(bx(.09,.95,1.05),'#c9ba9e',e,y+.5,.6)}
w.p(bx(L+.1,.34,.7),'#d5c8ae',c0,H-.1,.22);w.p(bx(L+.2,.14,1),'#8a4a35',c0,H+.14,.36)};
if(LB.car){const S=7,H=25.2;
// lato della banca, dal teatro verso piazza Martiri
{const w=muro([-236.8,-37.9],[-182.2,5]),L=w.L;banca(w,-.34,L+.34,18,S,H);lame(w,-.34,L+.34,18,S);soff(w,-.2,L+.2,18,S)}
{const w=muro([-182.2,5],[-189.6,14.4]),L=w.L;banca(w,-.3,L,3,S,H);lame(w,-.34,L,3,S)}
{const w=muro([-244.2,-28.3],[-236.8,-37.9]),L=w.L;banca(w,0,L+.3,3,S,H)}
fondo([-237,-31.7],[-198.8,-2.1],S,9);fondo([-198.8,-2.1],[-189.2,5.8],S,2);
// lato verso piazza Cavallotti
{const w=muro([-283,-74],[-243.7,-43.2]),L=w.L;fasce(w,-.34,L+.34,14,S,25.1);lame(w,-.34,L+.34,14,S);soff(w,-.2,L-.3,14,S)}
{const w=muro([-305.7,-73.5],[-283,-74]),L=w.L;fasce(w,-.34,L+.34,6,S,25.1);lame(w,-.34,L+.34,6,S);soff(w,.2,L,6,S)}
{const w=muro([-243.7,-43.2],[-251.3,-33.3]),L=w.L;fasce(w,-.3,L,3,S,25.1)}
fondo([-284.5,-69.2],[-249.3,-41.6],S,8);fondo([-302.4,-68.8],[-284.5,-69.2],S,4);
// di fronte: gli archi di pietra
archi(muro([-206,-40.3],[-224.2,-54.4]),0,23,5,7.4,26.5,{b:[1,4,2]});
{const w=muro([-231.1,-59.8],[-266.4,-87.1]),L=w.L;archi(w,0,L,10,7.4,26.5,{b:[3,7,2]})}
{const w=muro([-266.4,-87.1],[-267.2,-109.4]),L=w.L;archi(w,0,L,5,7.4,26.5,{b:[1,4,2]})}
{const w=muro([-267.2,-109.4],[-245.4,-114.2]),L=w.L;archi(w,0,L,5,7.4,26.5,{b:[1,4,2]})}
// pavimento lucido a file di tasselli scuri, girato come la strada
const pav=tela(512,512,(q,w,h)=>{q.fillStyle='#b9ae9b';q.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=0;c<4;c++){const x=c*128+(r%2)*64,y=r*64;q.fillStyle=['#c2b7a4','#b5aa97','#bcb19d','#c7bda9'][hsh(r,c,8)*4|0];q.fillRect(x+1,y+1,126,62);if(x+128>w)q.fillRect(x-w+1,y+1,126,62);q.fillStyle='#55524f';q.fillRect(x+38,y+20,52,24)}macchie(q,w,h,['#a89d8a','#d2c8b5'],60,.12)}),
mp=lay(pav,15),PL=minori.portici.filter(p=>p.pil&&p.s0===7).map(p=>p.P).flat(),f=piano(PL,5,mp,.3),pp=f.geometry.attributes.position,pu=f.geometry.attributes.uv;for(let i=0;i<pu.count;i++){const x=pp.getX(i)+236.8,z=pp.getZ(i)+37.9;pu.setXY(i,(x*.786+z*.618)/3.2,(x*.618-z*.786)/3.2)}mp.onBeforeCompile=()=>{};mp.customProgramCacheKey=()=>'pav95';inOggi(f)}
// ======== la strada: asfalto da un portico all'altro e, al centro, le aiuole strette con le siepi basse. Posizione e lunghezza delle aiuole lette sulla foto aerea; altezza delle siepi e cordoli verosimili
{const A=minori.strade,ma=lay(A.lontano(A.grana2('#96928b',['#85817a','#a5a19a','#8d8982','#9d968c','#7c7872'],95)),9),bo=[[-283.2,-74.4],[-243.9,-43.6],[-237,-38.2],[-182,4.6],[-172.6,-3.2],[-172.9,-14],[-205.8,-39.9],[-224,-54],[-230.8,-59.5],[-266.3,-86.8]];inOggi(piano([[bo]],5,ma,.24));minori.noCart=(x,z)=>inP(x,z,bo);
const OS=[],fo=tela(256,256,(q,w,h)=>{q.fillStyle='#4a552f';q.fillRect(0,0,w,h);for(let i=0;i<2600;i++){q.fillStyle=['#66703c','#424a29','#7c8044','#7a6238','#37401f','#94884c'][i%6];q.globalAlpha=.55+hsh(i,1,96)*.4;q.beginPath();q.ellipse(hsh(i,2,96)*w,hsh(i,3,96)*h,2+hsh(i,4,96)*4,1.5+hsh(i,5,96)*2,hsh(i,6,96)*3,0,7);q.fill()}q.globalAlpha=1}),
// siepe: scatola con i bordi mossi
siepe=(W,H,D)=>{const nx=Math.max(1,Math.round(W/.45)),g=new T.BoxGeometry(W,H,D,nx,2,2),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y>-H/2+.01){const r=hsh(Math.round(x*9),Math.round(y*9+z*31),97)-.5;p.setY(i,y+r*.13);p.setZ(i,z*(1+r*.28))}u.setXY(i,(x+z)/1.1,(y+z)/1.1)}g.computeVertexNormals();return g};
for(const[a,b]of[[[-271,-78.2],[-255.3,-65.6]],[[-254,-64.2],[-237.5,-51.3]],[[-230.3,-46],[-221.8,-39.6]],[[-220.2,-38.2],[-207.2,-28.3]],[[-205.8,-26.8],[-190.4,-14.9]],[[-189,-13.6],[-172.8,-.8]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],r=Math.atan2(-u[1],u[0]),P=s=>[a[0]+u[0]*s,a[1]+u[1]*s],q=(g,c,s,y,o=0)=>{const[x,z]=P(s);l.push([g,c,M(x-u[1]*o,HT(x,z)+y,z+u[0]*o,r)])},k=Math.ceil(L/3);
for(let i=0;i<k;i++){const s=(i+.5)*L/k;q(bx(L/k+.01,.5,1.1),'#5b4a36',s,.06);for(const e of[-1,1])q(bx(L/k-.02,.6,.16),'#c3beb4',s,.08,e*.62)}for(const s of[.05,L-.05])q(bx(.16,.6,1.4),'#c3beb4',s,.08);
let s=.35,i=0;while(s<L-.6){const w=Math.min(L-.35-s,2.2+hsh(i,a[0]|0,98)*2.4);if(w>.5){const[x,z]=P(s+w/2),h=.38+hsh(i,a[1]|0,99)*.2,o=new T.Mesh(siepe(w,h,.78),fo);o.position.set(x,HT(x,z)+.3+h/2,z);o.rotation.y=r;o.castShadow=o.receiveShadow=true;G.add(o)}s+=w+.12+hsh(i,7,98)*.35;i++}
const e=.66,f=(s,o)=>{const[x,z]=P(s);return[x-u[1]*o,z+u[0]*o]};OS.push([[f(0,-e),f(L,-e),f(L,e),f(0,e)]])}
// ostacoli registrati dopo i marciapiedi, che altrimenti prenderebbero le siepi per case
const m0=minori.marcia;minori.marcia=()=>{m0();OS.forEach(q=>griglia(q,.9,1950))};
// la siepe sulla terrazza del palazzo verso piazza Cavallotti (si vede nella foto aerea)
if(LB.bas){const t=(a,b,s0,s1)=>{const w=muro(a,b);for(let s=s0;s<s1;s+=3)w.m(siepe(2.95,.9,.7),fo,s+1.5,25.1+1.15,-1.5)};t([-283,-74],[-243.7,-43.2],24,48);t([-243.7,-43.2],[-251.3,-33.3],1.5,9);t([-305.7,-73.5],[-283,-74],1,21)}}
chiudi()}
