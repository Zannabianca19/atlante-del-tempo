// ---- PIAZZA DELLE ERBE, la fila delle case coi portici com'e' oggi, guardando foto libere su Commons: Zairon ("Mantova Piazza delle Erbe 2" e "3", CC BY-SA 4.0) e Capricornis crispus (9 dicembre 2021, CC BY-SA 4.0)
// Veri: ordine, colori e larghezze delle case, persiane, occhi tondi, dentelli, balconi, teli verdi, lanterne a muro, intonaco caduto sulla casa bianca. Verosimili: misure minute, forma delle macchie. La casa chiara coi balconcini bianchi continua in 295zzg. Il palazzo ocra d'angolo resta in 050
{const K=minori.facciate(8.5,1),{PI,bx}=K,{int,fas,cima,plu}=minori.ATT,{portico,pf,lungo,lam,cam}=minori.porV,faccia=minori.faccia(K),FE='#2b2c2d',
PG=int('#e9cf9c','#dbbf8b','#f2dcb0',.14,150),WH=int('#efebe2','#e0dacd','#f8f5ee',.14,150),AR=int('#c98a3c','#b6782e','#d89b4e',.2,160),CR=int('#f0e6cb','#e2d6b7','#f8f0db',.12,150),GI=int('#eccf9a','#dfbf87','#f4ddb0',.13,160),SB=int('#e9c68a','#dab678','#f2d5a0',.14,150),
w=faccia([119.8,-262.3],[82.9,-232.6],.1),L=w.L,H=22.1-HT(101,-247.5),k=L/47.4,[a,b,c,d,e,f]=[8.6,13.6,23.2,27.8,32.4,42.3].map(x=>x*k);
w.top=4.2;w.rh=1.6;portico(w,[[0,a,H,minori.palM,2,'#f3efe2'],[a,b,H,SB,1,'#f0e0b4'],[b,c,H,GI,2,'#f0e4bd'],[c,d,H,CR,1,'#f8f1de'],[d,e,H,AR,1,'#b98748'],[e,f,H,WH,2,'#f6f2e9'],[f,L,H,PG,1,'#f2e2bd']]);w.fine=1;
for(const[x0,x1,co]of[[0,a,'#ebe6d2'],[a,b,'#e9d49b'],[b,c,'#ead9a6'],[c,d,'#f3ead2'],[d,e,'#a8702f'],[e,f,'#f1ede4'],[f,L,'#e7cf9f']])cima(w,x0,x1,H,co,FE);
minori.palV(w,0,a,H);
// sabbia: balcone lungo di ferro lavorato
{const q=b-a;for(const s of[a+q*.24,b-q*.24]){w.fin(s,5.55,.9,2.3,'c','#4c352a','');w.fin(s,9.2,.9,1.6,'v','','#eedcae',{le:'#5b4636'});w.fin(s,12.1,.85,.95,'v','','#eedcae',{le:'#5b4636'})}lungo(w,a+q/2,5.5,q*.86,.85);fas(w,a,b,8.5,'#efdfb3',.06,.1)}
// gialla: quattro file di finestre, in alto le portefinestre coi balconcini
for(const t of[.1,.41,.59,.9]){const s=b+t*(c-b);w.fin(s,6.05,.95,1.85,'c','#43302a','');w.fin(s,9.1,.95,1.6,t===.59?'v':'c','#6b3326','',{le:'#6b3326'});w.fin(s,11.55,.9,1.95,'c','#77756c','')}for(const[t,W]of[[.1,1.5],[.41,1.35],[.59,1.35],[.9,1.5]])w.ring(b+t*(c-b),11.5,W,.6,FE);
// crema: persiane chiare consumate dal sole
{const q=d-c;for(const s of[c+q*.25,d-q*.25]){w.fin(s,5.75,.9,2.2,'c','#b3a58f','');w.fin(s,9.15,.9,1.7,'c','#aa9c86','');w.fin(s,12.2,.72,.72,'v','','',{le:'#6b5a48'});w.ring(s,5.72,1.15,.28,FE)}}
// arancio: balcone lungo ricamato
{const q=e-d;for(const s of[d+q*.26,e-q*.26]){w.fin(s,5.55,.9,2.3,'c','#8d5a30','');w.fin(s,9.15,.95,1.7,'c','#4a2c1e','');w.fin(s,12.05,.85,.95,'v','','',{le:'#4a2c1e'})}lungo(w,(d+e)/2,5.5,q*.86,.9);for(let j=0;j<11;j++)w.p(new T.TorusGeometry(.15,.013,4,10),'#8a6a34',d+.5+j*(q-1)/10,6.15,.88)}
// bianca: otto finestre scure, quattro occhi, dentelli, intonaco caduto
{const q=(f-e)/4;for(let j=0;j<4;j++){const s=e+[.55,1.45,2.55,3.45][j]*q;for(const y of[6.15,9.3]){w.fin(s,y,.95,1.9,'c','#4a4a48','#f6f3ec');w.p(bx(.95,.04,.04),FE,s,y+.5,.2);for(let n=0;n<7;n++)w.p(bx(.02,.5,.02),FE,s-.42+n*.14,y+.25,.2)}w.p(new T.CylinderGeometry(.5,.5,.06,20).rotateX(PI/2),'#d9d2c4',s,12.65,.07);w.p(new T.CylinderGeometry(.41,.41,.06,20).rotateX(PI/2),'#2a2c2f',s,12.65,.09)}
for(let n=0;n<(f-e)/.42;n++)w.p(bx(.19,.22,.28),'#f4f0e7',e+(n+.5)*.42,H-.48,.16);
const mac=(s,y,A,h,n,co)=>{const t=new T.Shape();for(let j=0;j<14;j++){const u=j*PI/7,r=.62+.5*hsh(j,n,690);t[j?'lineTo':'moveTo'](Math.cos(u)*A*r,Math.sin(u)*h*r)}w.p(new T.ShapeGeometry(t),co,s,y,.062+n*.002)};
mac(f-2,11.75,.75,.32,1,'#cfc3ab');mac(f-1.85,11.72,.5,.18,2,'#b79b7c');mac(f-2.1,10.5,.5,.55,3,'#d3c8b2');mac(f-1.95,9.75,.28,.42,4,'#bda283');mac(f-1.95,9.7,.15,.22,5,'#a8714f');mac(e+2,7.9,.24,.14,6,'#d6ccb8');mac(e+2.4,6.9,.2,.3,7,'#d6ccb8')}
// paglierina: persiane rosse aperte
{const q=L-f;for(const s of[f+q*.26,L-q*.26])for(const y of[6.05,9.9])w.fin(s,y,1,2.1,'a','#7c2f22','#f0dfb8',{le:'#4b3a2e'});fas(w,f,L,5.35,'#f0dfb8',.1,.2)}
// teli verdi sotto gli archi (nessuna scritta)
const telo=(x0,x1,n,i,giu)=>{const q=(x1-x0)/n,R=q/2-.34,y=2.6,s=x0+(i+.5)*q,t=new T.Shape();t.moveTo(-R,y-.25);for(let j=0;j<=14;j++){const u=PI-j*PI/14;t.lineTo(Math.cos(u)*R,y+Math.sin(u)*1.6)}t.lineTo(R,y-.25);w.p(new T.ShapeGeometry(t),'#23927c',s,0,-.12);w.p(bx(2*R,.05,.06),'#1a7564',s,y-.26,-.1);if(giu){w.p(new T.BoxGeometry(2*R-.1,1.15,.03).rotateX(-.3),'#1f8b75',s,y-.82,.06);w.p(bx(2*R-.1,.06,.05),'#e6ece6',s,y-1.38,.23)}};
telo(b,c,2,0);telo(b,c,2,1);telo(c,d,1,0,1);telo(d,e,1,0,1);telo(e,f,2,0);telo(e,f,2,1,1);telo(f,L,1,0);
for(const[s,co]of[[a,FE],[b,FE],[(b+c)/2,FE],[c,FE],[d,FE],[(e+f)/2,FE],[e,'#4b3a2e'],[f,FE]])plu(w,s+.05,H,co,.3);
lam(w,(e+f)/2-.25,5.15);lam(w,(b+c)/2-.25,5.15);
for(const[s,co]of[[2,'#e4dfc8'],[6.6,'#e4dfc8'],[a+1.2,'#dcc48a'],[b+1.5,'#dcc48a'],[d+1.3,'#c9b08c'],[e+3.2,'#dfd8c8'],[f-1.2,'#c9b9a4']])cam(w,s,H,co);
// la lanterna sul palazzo ocra d'angolo
{const o=faccia([82.9,-232.6],[67.7,-221.1],.1);lam(o,o.L*.66,5.1)}
K.chiudi()}
