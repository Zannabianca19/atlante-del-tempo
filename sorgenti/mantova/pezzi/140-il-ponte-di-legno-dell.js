// ======== il ponte di legno dell'ingegnere Pitentino, 1199
for(let c=S0;c<S1;c+=66){const e=Math.min(S1,c+66);apri((c+e)/2,1190,1390);for(let s=c;s<e-.1;s+=6){const L=asse(s,Math.min(e,s+6)),x=L/2;B(x,0,L+.05,6.4,.22,'wood',-.24);for(const o of[-2.4,0,2.4])B(x,o,L,.3,.34,'pBruna',-.56);B(0,0,.36,7,.34,'pBruna',-.9);
for(const o of[-3,-1,1,3])arto([0,-5.2,o*1.12],[0,-.8,o],.2,'pBruna');arto([0,-3.2,-3.2],[0,-1,3],.09,'wood');arto([0,-3.2,3.2],[0,-1,-3],.09,'wood');
for(const o of[-3.1,3.1]){B(0,o,.16,.16,1.15,'pBruna',0);B(L/2,o,.12,.12,1.1,'pBruna',0);B(x,o,L,.09,.12,'wood',1.02);B(x,o,L,.07,.1,'wood',.55)}}fine()}

// ======== il ponte in muratura di fine Trecento: arcate basse sull'acqua, pile a sperone, parapetti
const campate=[];for(const[a,b]of[[S0,G0],[G1,S1]]){const n=Math.round((b-a)/6.5);for(let i=0;i<n;i++)campate.push([a+(b-a)*i/n,a+(b-a)*(i+1)/n])}
for(let i=0;i<campate.length;i+=12){const t=campate.slice(i,i+12);apri((t[0][0]+t[t.length-1][1])/2,1390,1922);t.forEach(([a,b],k)=>{const L=asse(a,b),x=L/2;arco(0,L,0,x,2,-2.75,2*W,'luM',-W,-5);
for(const e of[-1,1]){spes(semi(x,-2.75,2.02,2.4,0,Math.PI,9),.07,'cotto',0,0,e>0?W:-W-.07);B(x,e*(W-.2),L+.03,.4,.95,(i+k)%3?'luS':'luM',0);B(x,e*(W-.2),L+.03,.52,.12,'pgC',.93);ad(new T.CylinderGeometry(.18,1.05,3.9,4).rotateY(Math.PI/4),'luS',0,-3.1,e*W);B(x,e*(W+.03),L,.1,.14,'cotto',-.32)}});fine()}
const suolo=(c,l,n)=>{const m=new T.MeshLambertMaterial({map:cv(256,256,(q,w)=>{q.fillStyle=c;q.fillRect(0,0,w,w);for(let i=0;i<3600;i++){q.fillStyle=l[i%l.length];q.globalAlpha=.25+hsh(i,n,3)*.4;const s=1.5+hsh(i,n,4)*4;q.fillRect(hsh(i,n,1)*w,hsh(i,n,2)*w,s,s)}q.globalAlpha=1})});m.map.wrapS=m.map.wrapT=T.RepeatWrapping;m.userData.foto=1;return m},terra=suolo('#b7ab94',['#a99d86','#c4b9a3','#a59a83','#beb299'],5);
via([riga(S0-6,G0,0,7.2),riga(G1,S1+4,0,7.2)],lay(terra,6),1390,1922);

// tavolato fra le due testate, lasciato libero per le barche
apri(125,1390,1922);{const L=asse(G0,G1);B(L/2,0,L+.2,6.2,.18,'wood',-.12);for(const o of[-2.7,-.9,.9,2.7])B(L/2,o,L,.32,.4,'pBruna',-.52);for(let k=0;k<40;k++)B((k+.5)*L/40,0,.05,6.2,.02,'pBruna',.06);
for(const o of[-3.05,3.05]){for(let k=0;k<=6;k++)B(k*L/6,o,.12,.12,1.05,'pBruna',0);for(const y of[.5,.98])B(L/2,o,L,.09,.1,'wood',y)}for(const[x,d]of[[.2,1],[L-.2,-1]])for(const o of[-2.4,0,2.4])arto([x,-3.6,o],[x+d*4,-.5,o],.17,'pBruna')}fine();

// ======== la copertura ricordata da una lapide del 1417 e demolita nel 1634
for(let i=0;i<campate.length;i+=12){const t=campate.slice(i,i+12);apri((t[0][0]+t[t.length-1][1])/2,1417,1634);t.forEach(([a,b],k)=>{const L=asse(a,b),x=L/2;for(const e of[-1,1]){const z=e*(W-.22);for(const q of[0,L])B(q,z,1.5,.44,3.6,'antico',0);B(x,z,L,.44,1.3,'antico',.9);B(x,z,L+.02,.46,.95,'antico',2.75);B(x,z,L+.04,.56,.14,'cotto',3.6);for(const q of[-.55,.55])B(x+q*1.6,z,.3,.44,.6,'antico',2.15)}
B(0,0,.24,2*W,.26,'pBruna',3.5);arto([0,3.7,0],[0,5.3,0],.09,'pBruna');for(const e of[-1,1]){ad(new T.BoxGeometry(L+.04,.1,4.95).rotateX(e*.418),'wood',x,4.66,e*2.25);ad(new T.BoxGeometry(L+.04,.14,5.05).rotateX(e*.418),'coppo',x,4.8,e*2.27)}});fine()}
// torri merlate alle due testate del passaggio delle barche
for(const s of[S0-4,G0-3.5,G1+3.5]){const a=D(s,4.9),b=D(s,-4.9),p=D(s),q=Y(s);g=nasce(p[0],p[1],1390);g.userData.f=1700;const H=9.4;for(const t of[0,1]){const L=t?fronte([2*p[0]-a[0],2*p[1]-a[1]],[2*p[0]-b[0],2*p[1]-b[1]],q):fronte(a,b,q),c=L/2;arco(0,L,H,c,2,2.7,2.5,'antico',0,-5,12);spes(semi(c,2.7,2,2.45,0,Math.PI,12),.12,'cotto',0,0,2.5);B(c,2.62,L+.2,.3,.25,'cotto',H-1.5);merli(L,H,2.25,'antico');for(const e of[-1,1]){RQ(c+e*1,5.7,2.55,.2,1.7);apre(c+e*3.2,5.4,2.55,.7,1.5,.35)}}B(4.9,0,9.6,4.6,.3,'stone',H-.15);fine();
for(const e of[-1,1])griglia([[D(s-2.5,e*2),D(s+2.5,e*2),D(s+2.5,e*4.9),D(s-2.5,e*4.9)]],9,1390,{f:1700})}

// ======== i due portali del ponte levatoio, come nelle cartoline di primo Novecento
for(const[s,v]of[[G0-1,1],[G1+1,-1]]){const p=D(s),q=Y(s);g=nasce(p[0],p[1],1700);g.userData.f=1922;for(const t of[0,1]){const d=t?-1:1,L=fronte(D(s,d*4.7),D(s,-d*4.7),q),c=L/2;arco(0,L,5.9,c,2.15,3.1,.8,'luM',0,-5,14);
for(let k=0;k<11;k++){const a0=Math.PI*k/11+.02,a1=Math.PI*(k+1)/11-.02,P=(a,r)=>[c+Math.cos(a)*r,3.1+Math.sin(a)*r],r=k%2?2.75:2.95;spes([P(a0,2.15),P(a1,2.15),P(a1,r),P(a0,r)],.12,k===5?'pgC':'luS',0,0,.8)}
for(const e of[-1,1]){for(let k=0;k<6;k++)B(c+e*2.5,.84,.68,.14,.46,'luS',.05+k*.51);B(c+e*3.95,.95,1.1,.3,6.1,'luM',0);B(c+e*3.95,1,1.35,.45,.8,'luS',0);B(c+e*3.95,1,1.4,.5,.22,'pgC',5.9)}B(c,.5,L+.3,1.2,.28,'pgC',5.95)}
{const L=fronte(D(s,4.7),D(s,-4.7),q),c=L/2;for(const e of[-1,1]){B(c+e*3.95,0,1.2,1.5,1.1,'luM',6.2);B(c+e*3.95,0,1.45,1.7,.16,'pgC',7.3);urna(c+e*3.95,7.46,0,'stone')}
const O=[];for(let k=0;k<=8;k++){const x=-2+k*.5;O.push([c+x,7.7+.55*(1-(x/2)**2)])}const I=[[c-1.35,6.2],[c-1.35,7.2],[c,7.45],[c+1.35,7.2],[c+1.35,6.2]];spes([[c-2,6.2],...O,[c+2,6.2],...I.reverse()],.7,'luM',0,0,-.35);
// bilancieri e catene che alzavano il tavolato
for(const e of[-1,1]){arto([c+e*2.6,6.7,-v*3.4],[c+e*2.6,7.5,v*6.4],.2,'pBruna');arto([c+e*2.6,7.5,v*6.3],[c+e*2.8,.15,v*7.6],.045,'iron')}B(c,-v*3.3,5.8,.5,.5,'pBruna',6.4);B(c,v*6.3,5.6,.22,.24,'pBruna',7.35)}fine();
for(const e of[-1,1])griglia([[D(s-.9,e*2.15),D(s+.9,e*2.15),D(s+.9,e*4.7),D(s-.9,e*4.7)]],6,1700,{f:1922})}
// casa dei guardiani, a picco sul lago Inferiore, e barche ormeggiate alla scaletta
apri(141.5,1700,1922);{const L=asse(136.5,147.5),x=L/2,z=8.2;B(x,z,L,7.6,9.4,'pgI',-5);B(x,z,L+.6,8.2,.14,'cotto',4.35);F(x,z,L+.8,8.6,1.9,4.45,0,'coppo');for(const y of[1.1])for(let k=0;k<3;k++){RQ(1.9+k*3.6,y,z+3.84,1,1.4);B(1.9+k*3.6,z+3.86,1.3,.12,.12,'pgC',y-.12)}for(const e of[-1,1])ad(new T.CylinderGeometry(.25,1.2,4.6,4).rotateY(Math.PI/4),'luM',x+e*3.4,-2.8,z+3.8);apre(x,-4.4,z+3.86,2.6,3.3,1.3);RQ(x,0,4.36,1.1,2.2,Math.PI,'wood');B(x,z-3.86,L,.12,.3,'cotto',3.9);for(let k=0;k<7;k++)B(-.9-k*.55,z-1.6,.55,2.4,.4+(7-k)*.42,'pgC',-3.9)}fine();
griglia([[D(136.5,4.4),D(147.5,4.4),D(147.5,12),D(136.5,12)]],5,1700,{f:1922});
// padiglione del dazio e pilastri con le urne, sulla riva della citta'
apri(S0+5,1770,1922);{const L=asse(S0+2,S0+7.5),x=L/2,z=8.1;B(x,z,L,5,9.8,'pgI',-5);B(x,z,L+.3,5.3,.6,'pgC',-.3);B(x,z,L+.5,5.5,.3,'pgC',4.8);HP(x,z,4.4,1.7,5.1,'coppo');apre(x,.8,z+2.53,2.2,3.5,1.1,'luS');RQ(x,.1,z-2.53,1.1,2.4,Math.PI,'wood');for(const e of[-1,1]){B(L-.4,e*4.3,1.1,1.1,4.6,'luM',0);B(L-.4,e*4.3,1.4,1.4,.25,'pgC',4.6);B(L-.4,e*4.3,1.35,1.35,.6,'pgC',0);urna(L-.4,4.85,e*4.3,'stone')}}fine();
griglia([[D(S0+2,5.6),D(S0+7.5,5.6),D(S0+7.5,10.6),D(S0+2,10.6)]],5,1770,{f:1922});for(const e of[-1,1])griglia([[D(S0+6.5,e*4.3-.6),D(S0+7.7,e*4.3-.6),D(S0+7.7,e*4.3+.6),D(S0+6.5,e*4.3+.6)]],5,1770,{f:1922});

// ======== oggi: l'argine del 1922 con le scarpate, la strada, la ciclabile e il ponte sull'acqua
const A0=50,oN=s=>-21.8+(s-45)*.0191,oS=s=>27.4-(s-51)*.0142,PL=2.55,
prato=suolo('#6f8148',['#5f743c','#7e8f52','#8a8f58','#667a40'],8);prato.side=T.DoubleSide;
{const v=[],uv=[],sez=s=>{const h=Y(s)-.02;return[[oN(s)+.5,PL],[oN(s)+4,PL+1.7],[oN(s)+7,h],[-6,h],[0,h],[6,h],[oS(s)-9,h],[oS(s)-5,PL+1.8],[oS(s)-.5,PL]].map(([o,y])=>{const p=D(s,o);return[p[0],Math.abs(y-h)<.001?HT(p[0],p[1])-.02:y,p[1]]})};
const sg=[];for(let s=A0;s<S1;s+=8)sg.push(sez(s));sg.push(sez(S1));const t3=(a,b,c)=>{for(const p of[a,b,c]){v.push(...p);uv.push(p[0]*.12,p[2]*.12)}};for(let i=1;i<sg.length;i++)for(let k=1;k<9;k++){const a=sg[i-1][k-1],b=sg[i][k-1],c=sg[i][k],d=sg[i-1][k];t3(a,c,b);t3(a,d,c)}
const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.computeVertexNormals();const n=e.attributes.normal;for(let i=0;i<n.count;i++)if(n.getY(i)<0)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));const o=new T.Mesh(e,prato);o.receiveShadow=true;o.userData.y=1922;S.add(o);minori.nastri.push(o)}
// asfalto, righe bianche e ciclabile
via([riga(-8,S1+2,0,8)],lay(suolo('#77777a',['#6c6c6e','#838384','#707073','#7f7e7c'],11),8),1922);
{const l=[riga(-4,S1,-3.45,.14),riga(-4,S1,3.45,.14)];for(let s=0;s<S1;s+=7.5)l.push(riga(s,s+3,0,.13));const m=M('#e9e7de');m.userData.foto=1;via(l,lay(m,10),1950)}
via([riga(A0+2,S1,9.1,3)],lay(suolo('#b8ab91',['#aa9d83','#c3b79e','#b0a287','#bdb198'],12),8),1950);
// arco ribassato di cemento, spalle e passerella
apri(31.5,1922);{const a=13,b=A0,L=fronte(D(a),D(b),Y(31.5)),c=L/2,I=[],q=[];for(let k=0;k<=14;k++){const x=k/14*L;I.push([x,-3.3+2.45*(1-((x-c)/c)**2)])}
for(const z of[-4.6,4.25]){spes([[0,-.05],[L,-.05],...I.slice().reverse()],.35,'pgC',0,0,z);for(let k=1;k<18;k++)if(Math.abs(k-9)>3)RQ(k*L/18,-1.05+Math.abs(k-9)*-.04,z<0?z-.02:z+.37,.7,.45,z<0?Math.PI:0,'luS')}
B(c,0,L,9.2,.3,'pgC',-.36);for(const[x,y0]of[[.2,-5.2],[L-.2,-5.2]])B(x,1.5,2.2,15,5.05,'pgC',y0);for(const z of[-2.4,0,2.4])spes([[0,-.3],[L,-.3],...I.slice().reverse()],.4,'pgC',0,0,z-.2);
// passerella d'acciaio e legno, staccata dalla strada
B(c,9.1,L+3,3.1,.14,'wood',-.06);for(const z of[7.75,10.45])B(c,z,L+1,.18,.7,'iron',-.76);for(const x of[.33,.67])for(const z of[7.9,10.3])arto([L*x,-5.4,z],[L*x,-.7,z],.2,'iron');for(let k=1;k<120;k++)B(k*(L+3)/120-1.5,9.1,.03,3.05,.012,'pBruna',.081);
for(const z of[-4.4,4.4]){B(c,z,L+1,.42,.22,'pgC',0);for(let k=0;k<=24;k++)B(k*L/24,z,.08,.08,1.05,'iron',.2);for(const y of[.5,.8,1.16])B(c,z,L+1,.06,.06,'iron',y)}
for(const z of[7.62,10.58]){for(let k=0;k<=20;k++)B(k*L/20,z,.09,.09,1.1,'pBruna',.05);for(const y of[.35,.65,.92])B(c,z,L+1.2,.05,.1,'wood',y);B(c,z,L+1.2,.16,.07,'wood',1.15)}}fine();
// paracarri di pietra e corrimano lungo la strada, ringhiera di legno verso il lago
for(let c=A0;c<S1;c+=70){const e=Math.min(S1,c+70);apri((c+e)/2,1922);for(let s=c;s<e-1;s+=7){const L=asse(s,Math.min(e,s+7));for(const z of[-4.6,4.6]){ad(new T.CylinderGeometry(.13,.17,.95,8),'pgC',0,.47,z);for(const y of[.4,.72])B(L/2,z,L,.045,.045,'iron',y)}for(const x of[0,L/2])B(x,10.9,.1,.1,1.05,'pBruna',0);for(const y of[.5,.95])B(L/2,10.9,L,.05,.1,'wood',y)}fine()}

// dove si puo' camminare sull'acqua: x,z e anno
minori.sg=(x,z,y)=>{if(y<1190)return false;const[s,o]=SO(x,z);if(s<(y>=1922?9:S0-9)||s>S1+4||Math.abs(o)>26)return false;const k=Math.abs(o);if(y>=1922){if(s<A0+1)return k<4||o>7.8&&o<10.4;return o>oN(s)+7.4&&o<oS(s)-9.2}return k<(y<1390?2.8:3.3)};
// alberi di oggi: filare fitto sulla riva nord, cespugli bassi verso il lago Inferiore
minori.sgAlb=t=>{for(let i=t.length;i--;){const[s,o]=SO(t[i][0],t[i][1]);if(s>14&&s<S1-6&&o>-26&&o<30)t.splice(i,1)}let k=0;for(let s=A0+5;s<S1-4;s+=6.6,k++){const p=D(s+hsh(k,3,1)*2,oN(s)+5.2+hsh(k,4,1)*1.6);t.push([p[0],p[1],PL+2.1,1950,.52+hsh(k,5,1)*.24,false])}k=0;for(let s=A0+4;s<S1-3;s+=5.2,k++){if(hsh(k,9,2)<.22)continue;const p=D(s+hsh(k,6,1)*3,oS(s)-2.6-hsh(k,7,1)*2.4);t.push([p[0],p[1],PL+.35,1950,.17+hsh(k,8,1)*.13,false])}};
FR=null}
// ---- rive dei laghi: scarpate che scendono all'acqua, canneti, sentieri, motonavi e pontili guardando la foto aerea
{const suolo=(c,l,n)=>{const m=new T.MeshLambertMaterial({map:cv(256,256,(q,w)=>{q.fillStyle=c;q.fillRect(0,0,w,w);for(let i=0;i<3600;i++){q.fillStyle=l[i%l.length];q.globalAlpha=.25+hsh(i,n,3)*.4;const s=1.5+hsh(i,n,4)*4;q.fillRect(hsh(i,n,1)*w,hsh(i,n,2)*w,s,s)}q.globalAlpha=1})});m.map.wrapS=m.map.wrapT=T.RepeatWrapping;m.userData.foto=1;return m},
fine=()=>{FR=null;g.userData.case=1;S.add(g);minori.push(g)},
striscia=(l,m,y)=>{if(!l.length)return;const o=nastro(l,m);o.userData.y=y;minori.nastri.push(o)},
area=a=>{let s=0;for(let i=0;i<a.length;i++){const p=a[i],q=a[(i+1)%a.length];s+=p[0]*q[1]-q[0]*p[1]}return s/2},
porto=(x,z)=>x>285&&x<520&&z>20&&z<560||minori.dighe(x,z)||x>-560&&x<-490&&z>940&&z<1050;

// scarpata: dal bordo del prato fin sotto il pelo dell'acqua, piu' larga dove la riva e' alta
const canne=[];{const v=[],uv=[],cl=[],pr=[.33,.42,.17],fg=[.27,.23,.14];
AC.forEach((r,i)=>{if(Math.abs(area(r[0]))<9000||RIOT.includes(i))return;const W=BASE.liv[i]/10;r.forEach((a0,h)=>{const a=[];for(let k=0;k<a0.length;k++){const p=a0[k],q=a0[(k+1)%a0.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<.4)continue;const n=Math.max(1,Math.round(l/14));for(let j=0;j<n;j++)a.push([p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n])}
const n=a.length,sg=(area(a0)>0?1:-1)*(h?-1:1);const N=k=>{const p=a[(k+n-1)%n],q=a[(k+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l*sg,(q[0]-p[0])/l*sg]};
const S3=a.map((p,k)=>{const d=N(k),y=HT(p[0],p[1]),dh=y-W;if(dh<.25||porto(p[0],p[1]))return null;const w=Math.min(7,dh*(1.35+hsh(k,i,31)*.5)+.6);return[[p[0]-d[0]*.7,y+.05,p[1]-d[1]*.7],[p[0]+d[0]*w*.45,W+dh*.5,p[1]+d[1]*w*.45],[p[0]+d[0]*w,W-.25,p[1]+d[1]*w],d,w]});
for(let k=0;k<n;k++){const A=S3[k],B0=S3[(k+1)%n];if(!A||!B0)continue;for(let j=0;j<2;j++){const q=[A[j],A[j+1],B0[j+1],A[j],B0[j+1],B0[j]],c=[j,j+1,j+1,j,j+1,j];q.forEach((p,t)=>{v.push(p[0],p[1],p[2]);uv.push(p[0]*.13,p[2]*.13);const f=c[t]/2;cl.push(pr[0]+(fg[0]-pr[0])*f*f,pr[1]+(fg[1]-pr[1])*f*f,pr[2]+(fg[2]-pr[2])*f*f)})}
if(Math.abs(A[0][0])<2600&&Math.abs(A[0][2])<2200&&hsh(k>>2,i,17)<.5)for(let t=0;t<(small?4:11);t++){const f=hsh(k,t,18),u=.66+hsh(k,t,19)*.6;canne.push([A[0][0]+(B0[0][0]-A[0][0])*f+A[3][0]*A[4]*u,W-.1,A[0][2]+(B0[0][2]-A[0][2])*f+A[3][1]*A[4]*u])}}})});
const m=suolo('#e9e9e2',['#cfd2c2','#ffffff','#dfe0cf','#f4f0e4'],21);m.vertexColors=true;m.side=T.DoubleSide;const V0=v,UV0=uv,CL0=cl;for(const td of[0,1]){const v=[],uv=[],cl=[];for(let i=0;i<V0.length;i+=9)if(+rivaN(V0[i],V0[i+2])===td){v.push(...V0.slice(i,i+9));uv.push(...UV0.slice(i/3*2,i/3*2+6));cl.push(...CL0.slice(i,i+9))}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setAttribute('color',new T.Float32BufferAttribute(cl,3));e.computeVertexNormals();const nn=e.attributes.normal;for(let i=0;i<nn.count;i++)if(nn.getY(i)<0)nn.setXYZ(i,-nn.getX(i),-nn.getY(i),-nn.getZ(i));
const o=new T.Mesh(e,m);o.receiveShadow=true;td?inOggi(o):S.add(o)}}
const CANNE=canne;
// canneti: ciuffi sottili piantati nell'acqua bassa
{const p=[],a=[];for(let k=0;k<9;k++){const x=(hsh(k,1,41)-.5)*2.2,z=(hsh(k,2,41)-.5)*1.4,h=1.2+hsh(k,3,41)*1.1,t=(hsh(k,4,41)-.5)*.5,r=hsh(k,5,41)*3.14,c=Math.cos(r)*.09,s=Math.sin(r)*.09;p.push(x-c,0,z-s,x+c,0,z+s,x+t,h,z+t*.4);for(let j=0;j<3;j++)a.push(0,1,0)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('normal',new T.Float32BufferAttribute(a,3));
for(const td of[0,1]){const canne=CANNE.filter(c=>+rivaN(c[0],c[2])===td);const o=new T.InstancedMesh(e,new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide}),Math.max(1,canne.length)),Q=new T.Object3D(),tn=['#7d8f4a','#93a05a','#a39a5c','#6c8142'].map(c=>col(c));canne.forEach((c,i)=>{Q.position.set(...c);Q.rotation.y=hsh(i,1,42)*6.28;const s=.75+hsh(i,2,42)*.6;Q.scale.set(s,s*(.8+hsh(i,3,42)*.5),s);Q.updateMatrix();o.setMatrixAt(i,Q.matrix);o.setColorAt(i,tn[i%4])});o.count=canne.length;o.frustumCulled=false;td?inOggi(o):S.add(o)}}

// sentieri e ciclabili vicino all'acqua, con il fondo chiaro ben leggibile
{const riva=[];AC.forEach((r,i)=>{if(Math.abs(area(r[0]))>9000&&!RIOT.includes(i))for(const p of r[0])riva.push(p)});const vic=p=>riva.some(q=>Math.abs(q[0]-p[0])<75&&Math.abs(q[1]-p[1])<75),A=[],C2=[];BASE.strade.forEach(([w,k,d,p])=>{if(k!==1)return;const l=dm(p);if(!l.some(vic)||l.some(([x,z])=>x>1240))return;(w>=20?C2:A).push([l,Math.max(1.8,w/10+(w>=20?.5:.3))])});
striscia(A,lay(suolo('#b8ab91',['#aa9d83','#c3b79e','#b0a287','#bdb198'],12),8),1950);striscia(C2,lay(suolo('#a7a196',['#99938a','#b4aea3','#a09a90','#aca69b'],13),8),1950)}

// motonavi bianche all'imbarco, passerelle e pontili
const punto=(a,b)=>{const L=lato0(a,b);FR[3]=3.1-g.position.y;return L},
nave=(a,b,w,due)=>{const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;g=nasce(mx,mz,1950);const L=punto(a,b),h=w/2,sc=[[0,-h*.8],[L*.7,-h],[L*.9,-h*.55],[L,0],[L*.9,h*.55],[L*.7,h],[0,h*.8]],sol=(k,y,t,m)=>{const e=new T.ExtrudeGeometry(new T.Shape(sc.map(p=>new T.Vector2(p[0]*k+L*(1-k)*.35,p[1]*k))),{depth:t,bevelEnabled:false});e.rotateX(Math.PI/2);ad(e,m,0,y+t,0)};
sol(1,-.35,1.5,'nvB');sol(1.004,.12,.22,'nvS');sol(.985,1.15,.06,'nvL');B(L*.43,0,L*.66,w*.78,2.1,'nvB',1.2);for(const e of[-1,1]){for(let k=0;k<Math.floor(L*.6/1.7);k++)RQ(L*.13+k*1.7+.8,1.95,e*(w*.39+.02),1.35,.95,e>0?0:Math.PI,'nvV');B(L*.48,e*w*.46,L*.86,.04,.05,'iron',2.1)}
B(L*.42,0,L*.74,w*.94,.1,'nvB',3.3);if(due){B(L*.62,0,L*.13,w*.55,1.9,'nvB',3.4);RQ(L*.685+.02,4.2,0,w*.45,.8,Math.PI/2,'nvV');B(L*.32,0,L*.44,w*.84,.08,'nvT',5.35);for(const x of[.12,.32,.52])for(const e of[-1,1])CY(L*x,e*w*.4,.05,2,3.4,'iron');for(const e of[-1,1])for(const y of[3.9,4.35])B(L*.4,e*w*.45,L*.66,.04,.05,'iron',y);for(let k=0;k<7;k++)for(const e of[-1,1])B(L*(.13+k*.055),e*w*.2,.5,w*.24,.45,'nvL',3.4)}
CY(L*.6,0,.04,2.6,due?5.3:3.4,'iron');fine()};
nuovo('nvB','#eceae2');nuovo('nvS','#35566e');nuovo('nvL','#a57a4e');nuovo('nvV','#2f3d47');nuovo('nvT','#dfe3dd');nuovo('nvG','#8f8a7c');
nave([556,-607],[574.5,-631],4.6,1);nave([571,-605.5],[585.5,-628.5],4.4,0);nave([596.5,-589],[620,-617],6,1);nave([607,-584.5],[627,-601.5],4.6,0);nave([610,-318.5],[645,-315],5.4,1);
// passerelle dalla riva e pontile di legno
const ponticello=(a,b,w,q)=>{g=nasce((a[0]+b[0])/2,(a[1]+b[1])/2,1950);const L=lato0(a,b);FR[3]=q-g.position.y;B(L/2,0,L,w,.12,'wood',-.12);for(const e of[-1,1]){B(L/2,e*(w/2-.06),L,.1,.2,'iron',-.32);for(let k=0;k<=Math.round(L/1.6);k++)B(k*L/Math.round(L/1.6),e*(w/2-.05),.06,.06,1,'iron',0);B(L/2,e*(w/2-.05),L,.05,.05,'iron',1);B(L/2,e*(w/2-.05),L,.04,.04,'iron',.5)}for(let k=0;k<=2;k++)for(const e of[-1,1])CY(k*L/2,e*(w/2-.2),.12,4.4,-4.5,'pBruna');fine()};
ponticello([551.5,-598],[559,-611],2,4.6);ponticello([588,-578],[599.5,-592],2.4,4.6);ponticello([599,-326],[612,-321.5],2,4.6);ponticello([639,-563],[652,-577],2.6,3.9);

// chiosco sul lago: ombrelloni chiari e tavolini
{const P=[[572,-566],[577,-561],[582,-556],[587,-551],[579,-568],[584,-563],[589,-558],[594,-553],[586,-570],[591,-565],[596,-560],[592,-545],[598,-548]].filter(([x,z])=>!casa(x,z,1.6)&&!inA(x,z));if(P.length){g=nasce(584,-558,1950);for(const[x,z]of P){FR=[x,z,.6,HT(x,z)-g.position.y];CY(0,0,.04,2.6,0,'iron');ad(new T.ConeGeometry(1.9,.55,4).rotateY(Math.PI/4),'nvB',0,2.75,0);CY(0,0,.42,.04,.72,'nvT');for(const[a,b]of[[.8,0],[-.8,0],[0,.8],[0,-.8]]){B(a,b,.4,.4,.05,'nvS',.44);B(a*1.22,b*1.22,a?.05:.4,b?.05:.4,.42,'nvS',.48);B(a,b,.3,.3,.44,'iron',0)}}fine()}}
// panchine verso il lago lungo la passeggiata
{const O=[],giro=(p,passo,da)=>{const l=dm(p);let r=da;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];while(r<L){const x=a[0]+u[0]*r,z=a[1]+u[1]*r;for(const s of[1,-1]){const n=[-u[1]*s,u[0]*s];let w=0;for(let d=4;d<34;d+=3)if(inA(x+n[0]*d,z+n[1]*d)){w=1;break}if(w){const X=x-n[0]*2.1,Z=z-n[1]*2.1;if(!casa(X,Z,1)&&!inA(X,Z))O.push([X,Z,Math.atan2(n[0],n[1])]);break}}r+=passo}r-=L}};
giro([2733,-7882,3663,-7248,4177,-6915,4617,-6604,4953,-6399,5351,-6130,5564,-5963],46,20);giro([5564,-5963,5651,-5898,5837,-5788,6029,-5631,6139,-5465,6229,-5422,6444,-5378,6675,-5304,6941,-5231],38,18);giro([7240,-4917,7017,-4798,6788,-4621,6442,-4193,6167,-3750,6056,-3501,5993,-3259],34,12);giro([5563,-1619,5652,-1940,5722,-2256,5842,-2745,5993,-3259],34,14);giro([5563,-1619,5442,-1213,5079,-47,4934,995],38,16);
// panchine vere (OpenStreetMap): guardano l'acqua se e' vicina, altrimenti il sentiero piu' vicino. Quelle inventate restano solo dove per 120 metri i dati non ne hanno
{const f=BASE.oggi&&BASE.oggi.f;if(f&&f.pan){const V=[];const pe=BASE.strade.filter(q=>q[1]).map(q=>dm(q[3]));for(const[a,b,k]of f.pan){let x=a/10,z=b/10;if(Math.hypot(x,z)>2400||casa(x,z,.4)||inA(x,z))continue;let n=null;for(let d=4;d<30&&!n;d+=3)for(let i=0;i<16;i++){const A=i*Math.PI/8;if(inA(x+Math.sin(A)*d,z+Math.cos(A)*d)){n=[Math.sin(A),Math.cos(A)];break}}if(!n){let m=25;for(const l of pe)for(let i=1;i<l.length;i++){const p=l[i-1],q=l[i],dx=q[0]-p[0],dz=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*dx+(z-p[1])*dz)/(dx*dx+dz*dz||1))),X=p[0]+t*dx-x,Z=p[1]+t*dz-z,D2=Math.hypot(X,Z);if(D2<m&&D2>.05){m=D2;n=[X/D2,Z/D2]}}}V.push([x,z,n?Math.atan2(n[0],n[1]):hsh(a,b,171)*6.28,k])}
const I=O.filter(o=>!V.some(v=>Math.hypot(v[0]-o[0],v[1]-o[1])<120));O.length=0;O.push(...V,...I);O.sort((a,b)=>Math.floor(a[0]/160)-Math.floor(b[0]/160)||a[1]-b[1]);minori.panV=[V.length,I.length]}}
for(let i=0;i<O.length;i+=8){const t=O.slice(i,i+8);g=nasce(t[0][0],t[0][1],1950);for(const[x,z,r,sb]of t){const c=Math.cos(r),s=Math.sin(r);FR=[x,z,r,HT(x,z)-g.position.y];for(const e of[-.75,.75]){B(e,0,.07,.42,.44,'iron',0);if(!sb)B(e,-.24,.07,.06,.5,'iron',.42)}for(const k of[-.14,0,.14])B(0,k,1.8,.12,.05,'wood',.44);if(!sb)for(const y of[.6,.76])B(0,-.27,1.8,.04,.12,'wood',y)}fine()}minori.panche=O.length;minori.panL=O}
FR=null}
// ---- Stazione ferroviaria: fabbricato rifatto nel 1951, pensiline di ferro, binari, treni e piazzale, guardando foto libere di Wikimedia Commons (lato strada: Arbalete, 6 ottobre 2012, CC BY-SA 3.0) e la foto aerea; interni e treni verosimili
{const A=[-807.2,-221.7],U=[.8473,-.5311],V=[.5311,.8473],P=(s,t)=>[A[0]+s*U[0]+t*V[0],A[1]+s*U[1]+t*V[1]],ST=(x,z)=>{x-=A[0];z-=A[1];return[x*U[0]+z*U[1],x*V[0]+z*V[1]]},Q=7.62,H=.32,BK=-13.8,
apri=(s,t,y=1950)=>{const p=P(s,t);g=nasce(p[0],p[1],y)},
quadro=(s0,s1)=>{const L=lato0(P(s0,0),P(s1,0));FR[3]=Q-g.position.y;return L},
fine=()=>{FR=null;g.userData.case=1;S.add(g);minori.push(g)},
asta=(p,q,r,m,k=5)=>{const a=new T.Vector3(...p),d=new T.Vector3(...q).sub(a),l=d.length(),e=new T.CylinderGeometry(r,r,l,k);e.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));ad(e,m,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2)},
tetto=(x0,x1,z0,z1,y,h,m='coppo')=>{const c=(z0+z1)/2,r=(z1-z0)/2,a=[x0,y,z1],b=[x1,y,z1],d=[x1,y,z0],e=[x0,y,z0],i=[Math.min(x0+r,(x0+x1)/2),y+h,c],j=[Math.max(x1-r,(x0+x1)/2),y+h,c],v=[a,b,j,a,j,i,d,e,i,d,i,j,b,d,j,e,a,i].flat(),q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setAttribute('uv',new T.Float32BufferAttribute(new Array(v.length/3*2).fill(0),2));q.computeVertexNormals();ad(q,m,0,0,0)};
for(const[n,c]of[['stT','#efe9da'],['stC','#dcd8cd'],['stF','#56635d'],['stP','#a9aaa3'],['stG','#b9b4a8'],['stY','#d9b23a'],['stK','#2c3338'],['stR','#b8322c'],['stI','#e4d6b4'],['trB','#eceeeb'],['trV','#1f8a5c'],['trA','#1f8f8c'],['trL','#2b4f9b'],['trG','#8f979b'],['trM','#8a4b35'],['auB','#e8e9ea'],['auN','#2d3036'],['auR','#9e2b2b'],['auA','#3d5d86'],['auG','#8d9297'],['stL','#f3eee0'],['stU','#9aa8a1'],['stV','#7d9a74'],['stW','#5f7d5a'],['stO','#d9a684']])nuovo(n,c);mt.stL.emissive=col('#8f8a7c');mt.stU.emissive=col('#39423e');
mt.stM=new T.MeshLambertMaterial({map:cv(1024,1024,(q,w)=>{q.fillStyle='#d9b595';q.fillRect(0,0,w,w);for(let r=0;r<128;r++)for(let k=0;k<33;k++){q.fillStyle=['#c99673','#cf9f7c','#bf8a68','#d4a883'][hsh(r,k,51)*4|0];q.globalAlpha=.9;q.fillRect(k*32-(r%2)*16+1,r*8+1,30.5,6.6)}q.globalAlpha=1})});mt.stM.map.wrapS=mt.stM.map.wrapT=T.RepeatWrapping;
// finestra con la cornice bianca
const fin=(x,y,w,h,z,d=1)=>{const r=d>0?0:Math.PI;B(x,z,w+.44,.16,h+.44,'stT',y-.22);RQ(x,y,z+d*.09,w,h,r,'stK');B(x,z+d*.1,.07,.05,h,'stT',y);B(x,z+d*.1,w,.05,.06,'stT',y+h*.68)},
tapp=(x,y,w,h,z,k,m='stV',n='stW')=>{/* tapparella abbassata per una parte k */B(x,z+.115,w,.05,h*k,m,y+h*(1-k));for(let i=1;i<h*k/.17;i++)B(x,z+.145,w,.02,.025,n,y+h-i*.17)},
porta=(x,w,h,z,d)=>{const r=d>0?0:Math.PI;B(x,z,w+.36,.16,h+.2,'stT',0);RQ(x,0,z+d*.09,w,h,r,'stK');B(x,z+d*.1,.08,.05,h,'stF',0);B(x,z+d*.1,w,.05,.08,'stF',2.3)};

// ======== fabbricato viaggiatori: corpo centrale a due piani con l'atrio aperto
apri(11.6,-7,1873);{const L=quadro(0,23.2),z0=BK,D=13.8,zc=BK/2,a=5,b=18.2,ph=4.1,op=[7.6,11.6,15.6];
for(const[x0,x1]of[[0,a],[b,L]])B((x0+x1)/2,zc,x1-x0,D,ph+.6,'stM',-.6);B(L/2,zc,L,D,5.3,'stM',ph);
for(const z of[-.25,BK+.25]){let x=a;for(const o of[...op,99]){const e=Math.min(b,o-1.35);B((x+e)/2,z,e-x,.5,ph+.6,'stM',-.6);x=o+1.35}B((a+b)/2,z,b-a,.5,1.1,'stM',3)}
for(const o of op)for(const z of[-.25,BK+.25]){for(const e of[-1.3,1.3])B(o+e,z,.12,.56,3,'stT',0);B(o,z,2.7,.56,.14,'stT',2.95);B(o,z,2.6,.08,.08,'stF',2.3);for(const e of[-1,1])RQ(o+e*1.02,0,z+e*.02,.5,2.3,0,'stK')}
// interno: pavimento chiaro, pareti, soffitto, biglietterie automatiche, tabellone
B((a+b)/2,zc,b-a,D-.2,.06,'stI',-.02);for(const x of[a+.05,b-.05])B(x,zc,.12,D-1,ph,'stL',0);B((a+b)/2,zc,b-a,D-1,.1,'stL',ph-.1);for(const x of[8.3,14.9])B(x,zc,.3,8,.06,'accesa',ph-.16);
for(const z of[-4.2,-5.8,-7.4]){B(a+.45,z,.6,1,2,'stR',0);B(a+.77,z,.04,.7,.6,'stK',1.05);B(a+.77,z,.05,.95,.3,'stT',1.7)}B(b-.2,zc,.12,4.4,1.5,'stK',2.2);for(let k=0;k<7;k++)B(b-.27,zc,.02,3.9,.07,'stY',2.36+k*.18);for(const z of[-3.6,-10]){B(b-.7,z,.5,2.4,.08,'wood',.45);for(const e of[-.9,.9])B(b-.7,z+e,.4,.08,.45,'iron',0)}
// piano di sopra: cinque finestre verso la piazza e cinque verso i binari
for(let k=0;k<5;k++){const x=3.2+k*4.2;fin(x,6,1.35,2.15,z0,-1);fin(x,5.75,1,2.75,0);tapp(x,5.75,1,2.75,0,.42,'stO','stI');B(x,.13,.98,.06,.72,'stT',5.75);for(let i=-3;i<4;i++)B(x+i*.13,.17,.02,.02,.66,'stC',5.78)}for(const[x,r]of[[-.03,-Math.PI/2],[L+.03,Math.PI/2]]){RQ(x,6.2,-6.9,1.3,1.9,r,'stK')}
B(L/2,zc,L+.24,D+.24,.22,'stC',5.15);B(L/2,zc,L+1.3,D+1.3,.2,'stT',9.35);tetto(-.7,L+.7,z0-.7,.7,9.55,2.5);B(16,-9,.7,.7,2.2,'stM',10.6);B(16,-9,.95,.95,.18,'stC',12.8);
// tettoia di cemento sottile sull'ingresso, gradini e nome
B(L/2,2.7,L+3.6,5.6,.2,'stL',3.72);B(L/2,5.42,L+3.6,.16,.42,'stT',3.6);for(const x of[-.9,3.6,5.6,9.6,13.6,17.6,21.6,24.1]){B(x,3.5,.58,.58,3.5,'stM',-.1);B(x,3.5,.74,.74,.34,'stT',3.4)}{const o=mt.stT;B(18.9,5,.9,.3,.8,'stC',2.75);ad(new T.CylinderGeometry(.34,.34,.06,20).rotateX(Math.PI/2),'stT',18.9,3.15,5.18);B(18.9,5.23,.03,.02,.26,'stK',3.15);B(18.82,5.23,.18,.02,.03,'stK',3.14);ad(new T.CylinderGeometry(.05,.08,11.5,8),'stT',26.5,5.75,2.6)}B(L/2,3,L+4,6.2,.12,'stG',-.06);B(L/2,3.1,L+4.6,6.8,.08,'stC',-.06);for(const x of[4,11.6,19.2])B(x,2.6,1.4,.24,.05,'accesa',3.68)}fine();
// ali a un piano
for(const[s0,s1,t1,h]of[[-31.5,0,-2.1,5.6],[23.2,54.7,-1.8,5.6],[54.7,62.2,-6.3,4.4],[62.2,93.2,-1.8,5.6]]){apri((s0+s1)/2,-7,1873);const L=quadro(s0,s1),D=t1-BK,zc=(t1+BK)/2;B(L/2,zc,L,D,h+.6,'stM',-.6);B(L/2,zc,L+.1,D+.12,.5,'stC',-.35);B(L/2,zc,L+(h>5?.9:0),D+.9,.2,'stT',h);if(h>5)tetto(-.5,L+.5,BK-.5,t1+.5,h+.2,1.95);else B(L/2,zc,L,D,.15,'stG',h+.2);
const n=Math.max(1,Math.round(L/5.2));for(let k=0;k<n;k++){const x=(k+.5)*L/n;h>5?(fin(x,1.15,1.95,2.5,t1),k%4===1?0:tapp(x,1.15,1.95,2.5,t1,[.55,.3,.9,.7][(k+(s0>30?1:0))%4]),B(x+L/n/2-.3,t1+.3,.22,.5,.16,'stF',h-.75)):porta(x,1.7,2.6,t1,1);if(k%2)porta(x,1.5,2.7,BK,-1);else fin(x,1.1,1.6,1.9,BK,-1)}
if(h>5)for(const x of[s0<0?-.02:L+.02])RQ(x,1.1,zc,1.6,2,s0<0?-Math.PI/2:Math.PI/2,'stK');fine()}
for(const[s0,s1,t0,t1]of[[0,5,BK,0],[18.2,23.2,BK,0],[-31.5,0,BK,-2.1],[23.2,54.7,BK,-1.8],[54.7,62.2,BK,-6.3],[62.2,93.2,BK,-1.8],[8.95,10.25,-.5,0],[12.95,14.25,-.5,0],[8.95,10.25,BK,BK+.5],[12.95,14.25,BK,BK+.5]])griglia([[P(s0,t1),P(s1,t1),P(s1,t0),P(s0,t0)]],10,1873,{});

for(const x of[-.9,3.6,5.6,9.6,13.6,17.6,21.6,24.1])griglia([[P(x-.3,3.8),P(x+.3,3.8),P(x+.3,3.2),P(x-.3,3.2)]],4,1950,{});
// ======== marciapiedi: bordo chiaro, striscia gialla, sottopassi
const MA=[[-40,94,-20.6,BK],[-100,-40,-20.6,-16.6],[94,200,-20.6,-16.6],[-100,200,-32.5,-27.9],[-95,200,-44.4,-39.8]];
for(const[s0,s1,t0,t1]of MA)for(let s=s0;s<s1-1;s+=50){const e=Math.min(s1,s+50);apri((s+e)/2,(t0+t1)/2);const L=quadro(s,e),w=t1-t0;B(L/2,(t0+t1)/2,L,w-.5,H+.5,'stG',-.5);for(const[z,d]of t1>-17&&t1!==-27.9?[[t0,1]]:[[t0,1],[t1,-1]]){B(L/2,z+d*.24,L,.5,H+.56,'stC',-.55);B(L/2,z+d*1.05,L,.32,.012,'stY',H)}fine()}
// scale del sottopasso, con ringhiera
const buchi=[];for(const[s,t]of[[-8,-30.2],[62,-30.2],[-8,-42.1],[62,-42.1]]){apri(s,t);const L=quadro(s,s+9);B(L/2,t,L,2,.02,'stK',H+.005);for(const e of[-1,1]){B(L/2,t+e*1.06,L+.1,.12,1,'stC',H);B(L/2,t+e*1.06,L,.05,.06,'iron',H+1.1)}B(L,t,.12,2.2,1,'stC',H);for(let k=0;k<9;k++)B(.2+k*.36,t,.34,1.9,.02,k%2?'stG':'stP',H+.02);fine();buchi.push([s,s+9,t-1.1,t+1.1])}
for(const[a,b,c,d]of buchi)griglia([[P(a+3,d),P(b,d),P(b,c),P(a+3,c)]],2,1950,{});
// una colonna ogni dieci metri: mensole di ferro e bordo smerlato
const smerlo=(L,y,z)=>{if(small){B(L/2,z,L,.04,.34,'stF',y-.34);return}const p=[[0,0],[L,0],[L,-.2]],n=Math.round(L/.42);for(let k=n;k>0;k--)p.push([(k-.5)*L/n,-.4],[(k-1)*L/n,-.2]);spes(p,.03,'stF',0,y,z)},
colonna=(x,z,lt)=>{CY(x,z,.12,4.2,H,'stF');B(x,z,.42,.42,.5,'stF',H);B(x,z,.34,.34,.14,'stF',3.1);for(const e of lt){asta([x,3.2,z],[x,4.15,z+e*.7],.05,'stF');asta([x,4.15,z+e*.7],[x,4.62,z+e*2],.05,'stF')}for(const e of[-1,1]){asta([x,3.2,z],[x+e*.6,4.1,z],.045,'stF');asta([x+e*.6,4.1,z],[x+e*1.7,4.58,z],.045,'stF')}};
for(let i=0;i<14;i++){const s0=-38+i*10.2,s1=s0+10.2;apri(s0+5,-30);const L=quadro(s0,s1);
if(s0<93){const z=-18.7,L1=Math.min(L,94-s0);colonna(0,z,[-.8,1]);B(L1/2,z,L1,.14,.24,'stF',4.62);const e=new T.BoxGeometry(L1+.02,.1,7.25);e.rotateX(.055);ad(e,'stP',L1/2,5.02,-17.2);const f=new T.BoxGeometry(L1,.05,7);f.rotateX(.055);ad(f,'stU',L1/2,4.93,-17.2);smerlo(L1,4.86,-20.85);B(L1/2,-17,.1,7,.16,'stF',4.76)}
for(const z of[-30.2,-42.4]){colonna(0,z,[-1,1]);B(L/2,z,L,.16,.26,'stF',4.62);for(const e of[-1,1]){const q=new T.BoxGeometry(L+.02,.1,2.75);q.rotateX(e*.09);ad(q,'stP',L/2,5.02,z+e*1.33);const f=new T.BoxGeometry(L,.05,2.6);f.rotateX(e*.09);ad(f,'stU',L/2,4.93,z+e*1.33);smerlo(L,4.92,z+e*2.68-.015)}B(L/2,z,.1,5.2,.14,'stF',4.75);if(i%2){B(L/2,z,1.9,.5,.08,'wood',H+.46);B(L/2,z,1.9,.08,.4,'wood',H+.6);for(const e of[-.8,.8])B(L/2+e,z,.08,.45,.46,'iron',H)}B(L/2,z,2.4,.16,.05,'accesa',4.6)}fine()}
// cartelli blu con il nome, orologio
{const t=cv(512,96,(q,w,h)=>{q.fillStyle='#173f8a';q.fillRect(0,0,w,h);q.strokeStyle='#fff';q.lineWidth=4;q.strokeRect(5,5,w-10,h-10);q.fillStyle='#fff';q.font='bold 62px Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('MANTOVA',w/2,h/2+4)}),m=new T.MeshLambertMaterial({map:t}),e=new T.PlaneGeometry(3.2,.6),p=[];for(const z of[-19.6,-30.2,-42.4])for(const s of[-25,16,57,86])for(const r of[0,1])p.push([s,z+(r?-.03:.03),r]);const o=new T.InstancedMesh(e,m,p.length),K=new T.Object3D(),an=Math.atan2(-U[1],U[0]);p.forEach(([s,z,r],i)=>{const q=P(s,z);K.position.set(q[0],Q+3.6,q[1]);K.rotation.y=an+r*Math.PI;K.updateMatrix();o.setMatrixAt(i,K.matrix)});o.frustumCulled=false;inOggi(o);
apri(11,-20);const L=quadro(0,20);for(const x of[11.6]){B(x,-15.2,.1,2.6,.1,'stF',4.2);for(const e of[-1,1]){const c=new T.CylinderGeometry(.42,.42,.1,20);c.rotateZ(Math.PI/2);ad(c,'stK',x+e*.06,3.7,-16.2);const f=new T.CylinderGeometry(.36,.36,.02,20);f.rotateZ(Math.PI/2);ad(f,'stT',x+e*.12,3.7,-16.2);lanc(12,.05,.24,'stK',x+e*.14,3.7,-16.2,e*Math.PI/2);lanc(60,.035,.36,'stK',x+e*.15,3.7,-16.2,e*Math.PI/2)}}fine()}

