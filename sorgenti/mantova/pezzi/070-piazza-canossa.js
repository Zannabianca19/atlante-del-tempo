// ---- piazza Canossa: palazzo, Madonna del Terremoto, casa ad archi ed edicola guardando le foto; le altre case sono verosimili
for(const[n,c]of[['bugP','#cdb287'],['bugT','#d2b98f'],['bugU','#dcc395'],['orT','#cf8a4e'],['giT','#dcb765'],['bugL','#d8bd8c'],['marC','#e9e4d8'],['iCrem2','#f1ecdf']])nuovo(n,c,1);nuovo('persC','#d9d6c9');nuovo('ferV','#1f2a26');
// bugnato graffito: ogni bozza ha un disegno diverso (onde, ventagli, vortici, losanghe, zigzag, conchiglie), come nelle foto libere di Palazzo Canossa su Commons
{const tx=cv(1024,1024,(g,W,H)=>{const R1=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},rh=W/10;R1('#cdbd9c',0,0,W,H);
const seg=(f)=>{for(const[c,d,l]of[['rgba(74,54,30,.44)',1.4,3],['rgba(255,250,236,.75)',-1.2,2]]){g.save();g.translate(d,d);g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.beginPath();f();g.stroke();g.restore()}},
dis=[(w,h,r)=>{for(let e=1;e<5;e++)seg(()=>{for(let q=0;q<=14;q++){const X=q*w/14,Y=h*e/5+Math.sin(q*.9+e*.7+r*5)*h*.07;q?g.lineTo(X,Y):g.moveTo(X,Y)}})},(w,h)=>{for(let e=1;e<6;e++)seg(()=>g.arc(w/2,h,e*h*.19,Math.PI,2*Math.PI))},(w,h)=>{for(const c of[.28,.72])seg(()=>{for(let q=0;q<26;q++){const a=q*.52,d=q*h*.017;g.lineTo(w*c+Math.cos(a)*d*1.2,h/2+Math.sin(a)*d)}})},(w,h)=>{for(let e=0;e<4;e++){const k=1-e*.24;seg(()=>{g.moveTo(w/2-w/2*k,h/2);g.lineTo(w/2,h/2-h/2*k);g.lineTo(w/2+w/2*k,h/2);g.lineTo(w/2,h/2+h/2*k);g.closePath()})}},(w,h)=>{for(let e=1;e<5;e++)seg(()=>{for(let q=0;q<=8;q++)g.lineTo(q*w/8,h*(e-.3)/5+(q%2)*h*.17)})},(w,h)=>{for(let e=0;e<9;e++)seg(()=>{const a=Math.PI*(1.06+e*.11);g.moveTo(w/2,h*.96);g.quadraticCurveTo(w/2+Math.cos(a)*w*.2,h*.5,w/2+Math.cos(a)*w*.48,h*.96+Math.sin(a)*h*.9)})},(w,h)=>{for(let e=0;e<8;e++)seg(()=>{g.moveTo(w*e/8,h);g.quadraticCurveTo(w*(e+.9)/8,h*.6,w*(e+1)/8,0)})},(w,h)=>{for(let e=0;e<4;e++)seg(()=>g.rect(e*w*.11,e*h*.13,w-e*w*.22,h-e*h*.26))},(w,h)=>{for(const c of[.2,.5,.8])for(let e=1;e<4;e++)seg(()=>g.arc(w*c,h/2,e*h*.15,0,7))}];
for(let r=0;r<10;r++){const C=[150,110,190,126,166,140,142],S0=C.slice(r%7).concat(C.slice(0,r%7));let x=-(r%2)*70;for(let k=0;x<W;k++){const w=S0[k%7]*(r%3?1:.92),y=r*rh,id=(k%7)+r*7,x1=x+4,y1=y+4,w1=w-9,h1=rh-9;for(const o of x<0?[0,W]:[0]){const X=x1+o,z=g;R1(['#f3e6ca','#e9dabb','#f7ecd4','#e2d1b0','#eedfc0'][Math.floor(hsh(r,k,701)*5)],X,y1,w1,h1);R1('rgba(255,252,240,.8)',X,y1,w1,4);R1('rgba(255,252,240,.55)',X,y1,4,h1);R1('rgba(86,62,34,.55)',X,y1+h1-5,w1,5);R1('rgba(86,62,34,.42)',X+w1-5,y1,5,h1);z.save();z.beginPath();z.rect(X+11,y1+10,w1-22,h1-20);z.clip();z.translate(X+12,y1+11);dis[Math.floor(hsh(r,k,702)*dis.length)](w1-24,h1-22,hsh(r,k,703));z.restore()}x+=w}}
for(let i=0;i<60;i++){g.globalAlpha=.1;g.fillStyle=i%2?'#6b5230':'#fff4d8';g.beginPath();g.ellipse(hsh(i,1,704)*W,hsh(i,2,704)*H,20+70*hsh(i,3,704),14+40*hsh(i,4,704),hsh(i,5,704)*3,0,7);g.fill()}g.globalAlpha=1});tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=8;tx.repeat.set(.85,.85);for(const n of['bugP','bugL']){mt[n].map=tx;mt[n].needsUpdate=true}}nuovo('marS','#8b8270');
const pc=strada(-60,-380,[
[[-77.4,-363.6],[-52.7,-398.7],22.6,1660,[{w:42.9,c:'bugP',p:'persC',lis:1,f:[],cam:[.3]}]],
[[-127.7,-397.3],[-77.4,-363.6],22.6,1660,[{w:60.5,c:'bugP',p:'persC',lis:1,f:[],cam:[.3,.7]}]],
[[-48.4,-398.3],[-33.6,-388.8],18.9,1700,[{w:17.6,c:'bugL',p:'pVerdeS',lis:1,f:[],cam:[.75]}]],
[[-41.7,-407.5],[-48.4,-398.3],18.9,1190,[{w:11.4,c:'iSabbia',p:'pVerdeS',f:riga(3,5.8,1.1,2,'c')}]],
[[-33.6,-388.8],[-23.3,-407.6],18.9,1190,[ca(10.7,'iSabbia','pVerdeS','fpf',4,11.2,'c'),ca(10.7,'iOcra','pVerdeS','fpf',4,11.2,'c',{cam:[.5]})]],
[[-52.7,-398.7],[-44.7,-409.9],22.1,1950,[ca(13.8,'iCrema','pVerdeS','fpf',5,14.5,'c')]],
[[-54.2,-362.6],[-41.9,-355.7],16.4,1754,[{w:14.1,c:'orT',p:'pBruna',lis:1,f:[]}]],
[[-42.8,-363.7],[-51,-368.3],16.4,1754,[{w:9.4,c:'orT',p:'pBruna',lis:1,f:[]}]],
[[-38.4,-372.2],[-42.9,-363.4],17.7,1310,[{w:9.9,c:'iCrem2',p:'pBruna',lis:1,g:'fp',f:[[.25,6.2,2,1.1,''],[.72,6.2,2,1.1,'']]}]],
[[-31.1,-385.8],[-38.4,-372.2],19.1,1310,[{w:15.4,c:'iGiallo',p:'pBruna',g:'fpffp',f:[...riga(5,5.2,1.05,1.8,'c'),...riga(5,8.2,1,1.5,'c')],b:[[.5,5.05,1.9]],cam:[.3]}]],
[[-52.9,-357.3],[-58.3,-354],21.2,1950,[{w:6.3,c:'iCrem2',p:'pBruna',lis:1,g:'pp',f:[...riga(2,4,1.1,1.7,'a'),...riga(2,6.9,1.1,1.6,'c'),...riga(2,9.7,1,1.5,'a')],b:[[.25,9.6,1.4],[.75,9.6,1.4]]}]],
[[-58.4,-354.2],[-67.1,-348.8],21.2,1950,[ca(10.2,'iPesca','pSalvia','sps',4,12.4,'a',{t:'tEcru'})]],
[[-67.1,-348.8],[-61.5,-337.8],21.2,1950,[ca(12.3,'iPesca','pSalvia','fpf',4,12.4,'c')]],
[[-45.2,-352.5],[-52.9,-357.3],21.2,1950,[{w:9.1,c:'iCrem2',p:'pBruna',lis:1,g:'fpf',f:f3(3,12.4,'c')}]],
[[-41.2,-349.9],[-45.2,-352.5],19.3,1950,[ca(4.8,'iRossoR','pVerdeS','p',2,10.6,'c')]],
[[-25.3,-340.2],[-41.2,-349.9],19,1190,[ca(9.3,'iOcra','pVerdeS','fpf',3,10.2,'c',{cam:[.4]}),ca(9.3,'iTort','pBruna','fpf',3,10.2,'c')]],
[[-37.2,-355.2],[-22.4,-346.3],21,1190,[ca(8.6,'iPagl','pVerdeS','fpf',3,12.4,'c'),ca(8.7,'iMatC','pBruna','pff',3,12.4,'c',{cam:[.5]})]],
[[-75.8,-349.2],[-83.1,-357.6],22.1,1950,[ca(11.1,'iAvor','pVerdeS','sps',4,13.3,'a',{t:'tVerde'})]],
[[-84,-344.5],[-75.8,-349.2],22.1,1950,[ca(9.5,'iAvor','pVerdeS','fpf',3,13.3,'c')]],
[[-102.7,-336.1],[-84,-344.5],22.1,1950,[ca(10.2,'iCorda','pBruna','sps',4,13.3,'c'),ca(10.3,'iTort','pVerdeS','fps',4,13.3,'c')]],
[[-71.9,-341.8],[-89.1,-333],25.8,1950,[ca(9.6,'iOcra','pVerdeS','sps',4,16.8,'c',{b:[[.375,5.25,1.9]]}),ca(9.7,'iCrema','pBruna','spf',4,16.8,'c')]],
[[-83.1,-357.6],[-86.7,-361.6],21.2,1190,[ca(5.4,'iTerra','pVerdeS','s',2,12.5,'c')]],
[[-86.7,-361.6],[-101,-371.5],21.2,1190,[ca(8.7,'iCrema','pVerdeS','sps',3,12.5,'c',{cam:[.5]}),ca(8.7,'iRosa','pBruna','fpf',3,12.5,'c')]]]);
{const S1='bugT',M1='marC',
chiuse=(x,y,w,h,m)=>{for(const e of[-1,1]){B(x+e*w/4,.12,w/2-.03,.1,h,m,y);for(let k=1;k<h/.3;k++)B(x+e*w/4,.18,w/2-.16,.03,.05,'pGrigia',y+k*.3)}},
corn=(x,y,w,h,s,m)=>{for(const e of[-1,1])B(x+e*(w/2+s/2),.07,s,.2,h+s,m,y);B(x,.07,w,.2,s,m,y+h);B(x,.12,w+s*2+.2,.3,.14,m,y-.14)},
pancia=(x,y,w,h)=>{inf(x,y,w,h);for(let k=0;k<=6;k++){ad(new T.TorusGeometry(.32,.018,4,8,Math.PI).rotateZ(-Math.PI/2).rotateY(-Math.PI/2),'iron',x-w/2+k*w/6,y+.42,.2)}B(x,.5,w,.03,.04,'iron',y+.42)},
// una facciata di Palazzo Canossa: bozze graffite, finestre basse con timpano, persiane chiare, mezzanino, mensole
fac=(L,H,n,salta,timp)=>{B(L/2,.06,L,.16,.7,S1,-.4);B(L/2,.09,L,.22,.2,S1,5.55);B(L/2,.09,L,.22,.18,S1,10.35);
for(let k=0,m=Math.round(L/1.3);k<m;k++)B((k+.5)*L/m,.3,.32,.62,.55,S1,H-1.05);B(L/2,.1,L,.24,.16,S1,H-1.25);B(L/2,.38,L+.1,.86,.24,S1,H-.45);
for(const i of[2,5,8,11,14])if(i<n&&i!==salta&&i-1!==salta)B(i*L/n,.2,.12,.12,H-4.4,'iron',3.6);for(let i=0;i<n;i++){const x=(i+.5)*L/n;if(i!==salta){RQ(x,1.5,.05,1.3,2.4,0,'dark');corn(x,1.5,1.3,2.4,.26,S1);pancia(x,1.5,1.3,2.4);if(timp){B(x,.2,2.3,.5,.22,S1,4.2);tim(x,4.42,2.3,.85,.05,.4,S1);for(const e of[-1,1]){ad(new T.BoxGeometry(1.5,.16,.62).rotateZ(-e*.62),S1,x+e*.6,4.88,.3);B(x+e*1.2,.13,.5,.3,2.9,S1,1.05);B(x+e*1.2,.17,.62,.38,.16,S1,3.35);B(x+e*1.2,.17,.62,.38,.2,S1,3.95);B(x+e*1.2,.15,.6,.34,.5,S1,.55)}B(x,.16,.42,.3,.55,S1,4.42);ad(new T.SphereGeometry(.17,8,6),S1,x,4.72,.32,0,[1,1.2,.6])}else B(x,.18,1.9,.42,.18,S1,4.2)}
corn(x,6.6,1.35,3.1,.2,S1);chiuse(x,6.6,1.35,3.1,'persC');B(x,.2,2.1,.5,.2,S1,10);RQ(x,11.15,.05,1,.95,0,'dark');corn(x,11.15,1,.95,.17,S1);RQ(x,11.15,.08,.05,.95,0,'pBruna');B(x,.08,1,.03,.05,'pBruna',11.6)}},
cane=(x,z,e)=>{const s=(X,y,Z,a,b,d)=>ad(new T.SphereGeometry(1,10,8),M1,X,y,Z,0,[a,b,d]);B(x,z,.8,1.35,1.1,M1,-.05);B(x,z,.95,1.5,.12,M1,1.05);s(x,1.55,z-.2,.27,.4,.42);s(x,1.8,z+.08,.23,.45,.25);s(x,2.35,z+.22,.2,.22,.24);s(x,2.28,z+.44,.12,.11,.17);for(const k of[-1,1]){s(x+k*.17,2.42,z+.14,.06,.16,.1);ad(new T.CylinderGeometry(.065,.075,.65,7),M1,x+k*.14,1.5,z+.3);s(x+k*.14,1.21,z+.38,.08,.06,.13);s(x+k*.24,1.35,z-.2,.12,.2,.28)}ad(new T.TorusGeometry(.2,.035,6,12).rotateX(Math.PI/2),M1,x,2.12,z+.14)};
g=pc[1660];const A=[-77.4,-363.6],Z=[-52.7,-398.7],L=lato0(A,Z);fac(L,14.1,11,7,1);
{const c=7.5*L/11,F=M1;RQ(c,-.1,.06,3.5,5.4,0,'marS');apre(c,-.1,.09,2.5,4.7,1.25,'wood');B(c,.13,.05,.05,4.6,'pBruna',0);for(let y=0;y<4;y++)for(const e of[-1,1])RQ(c+e*.6,.3+y*.85,.12,.8,.65,0,'pBruna');ad(new T.SphereGeometry(.3,8,6),F,c,4.95,.2,0,[.8,1.1,.5]);
for(const e of[-1,1]){const X=c+e*2.1;B(X,.95,1.25,1.5,1.35,F,-.1);B(X,.95,1.4,1.65,.14,F,1.25);for(const k of[-.33,.33]){CY(X+k,1.35,.2,3.4,1.5,F);B(X+k,1.35,.5,.5,.14,F,1.38);B(X+k,1.35,.48,.48,.2,F,4.9);B(X+k,.15,.4,.3,3.7,F,1.4)}cane(c+e*3.5,.75,e)}
B(c,.95,5.7,1.75,.4,F,5.1);B(c,1,6,1.95,.2,F,5.5);const b=(x,z)=>ad(new T.CylinderGeometry(.07,.11,.7,7),F,x,6.12,z);for(let k=0;k<15;k++)b(c-2.7+k*5.4/14,1.8);for(const e of[-1,1])for(let k=0;k<4;k++)b(c+e*2.75,.4+k*.4);B(c,1.8,5.8,.24,.14,F,6.45);for(const e of[-1,1]){B(c+e*2.75,.95,.24,1.7,.14,F,6.45);B(c+e*2.75,1.8,.32,.32,.9,F,5.7)}
const u=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],P=(x,z)=>[A[0]+u[0]*x-u[1]*z,A[1]+u[1]*x+u[0]*z];for(const e of[-1,1]){const a=c+e*2.8-1.1,d=c+e*2.8+1.1;griglia([[P(a,0),P(d,0),P(d,1.6),P(a,1.6)]],3,1660,{})}}
// torre bianca arretrata sopra il palazzo
const x=.8*L,w=13,zz=-9.5,y0=13.5,h=9.2;B(x,zz,w,12,h,'iCrem2',y0);for(const e of[-1,1])for(let k=0;k<12;k++)B(x+e*(w/2-.3),zz+6,k%2?.7:1,.16,.62,S1,y0+1+k*.66);for(const r of[-.3,0,.3]){const X=x+r*w;RQ(X,y0+4.2,zz+6.04,.9,1.7,0,'dark');for(const e of[-1,1])B(X+e*.55,zz+6.04,.2,.16,1.9,S1,y0+4.2);B(X,zz+6.05,1.5,.24,.2,S1,y0+6)}
for(let k=0;k<14;k++)B(x-w/2+(k+.5)*w/14,zz+6.2,.28,.5,.45,S1,y0+h-.6);for(const e of[-1,1])for(let k=0;k<12;k++)B(x+e*(w/2+.2),zz-5.5+k,.5,.28,.45,S1,y0+h-.6);B(x,zz,w+.14,12.14,.9,S1,y0+h-1.55);B(x,zz,w+.16,12.16,.75,S1,y0);B(x,zz,w+1.3,13.3,.2,S1,y0+h-.12);ad(new T.ConeGeometry(Math.SQRT1_2,1,4).rotateY(Math.PI/4),'coppo',x,y0+h+1.05,zz,0,[w+1.5,2,13.5]);
{const M=lato0([-127.7,-397.3],[-77.4,-363.6]);fac(M,14.1,15,-1,0)}
// casa ad archi in fondo alla piazza (Settecento)
g=pc[1700];
{const M=lato0([-48.4,-398.3],[-33.6,-388.8]),S2='bugU';B(M/2,.09,M,.22,.25,S2,4.75);B(M/2,.09,M,.22,.18,S2,8.35);B(M/2,.3,M+.1,.7,.22,S2,10.75);for(let k=0;k<26;k++)B((k+.5)*M/26,.22,.2,.4,.28,S2,10.45);
for(let i=0;i<5;i++){const x=(i+.5)*M/5;apre(x,-.1,.05,2.9,4.35,1.45,S2);apre(x,-.1,.08,2.4,4.05,1.2,'dark');ad(new T.CircleGeometry(1.12,16,0,Math.PI),'tEcru',x,2.85,.1);B(x,.12,2.4,.06,.09,'pBruna',2.78);for(const k of[-.4,.4])B(x+k,.11,.06,.05,2.8,'pBruna',0);B(x,.14,.36,.3,.5,S2,3.95);for(const e of[-1,1])B(x+e*1.55,.12,.45,.28,.2,S2,2.75);
corn(x,5.6,1.15,2.1,.18,S2);for(const e of[-1,1]){RQ(x+e*.29,5.6,.06,.55,2.1,0,'dark');B(x+e*.98,.14,.56,.07,2.1,'pVerdeS',5.6)}B(x,.2,1.9,.44,.16,S2,7.95);ad(new T.CylinderGeometry(1,1,.1,18).rotateX(Math.PI/2),S2,x,9.45,.06,0,[.72,.5,1]);ad(new T.CylinderGeometry(1,1,.1,18).rotateX(Math.PI/2),'dark',x,9.45,.09,0,[.52,.33,1])}}
// Madonna del Terremoto
g=pc[1754];
{for(const[a,b,k]of[[[-54.2,-362.6],[-41.9,-355.7],[.28,.58,.85]],[[-42.8,-363.7],[-51,-368.3],[.4,.75]]]){const M=lato0(a,b);for(const r of k){RQ(r*M,4.6,.04,.85,1.5,0,'dark');inf(r*M,4.6,.85,1.5)}B(M/2,.04,M,.12,.8,'giT',-.3)}
const W='orT',G='giT',Q='pVal',L=lato0([-51,-368.3],[-54.2,-362.6]),c=L/2,s=(x,y,z,a,b,d,m=Q)=>ad(new T.SphereGeometry(1,9,7),m,x,y,z,0,[a,b,d]);const q=[[-.05,-1],[-.05,7.7]];for(let k=0;k<=7;k++){const t=k/7;q.push([.5+t*(c-2.15),7.8+1.5*t*t])}q.push([c-1.65,10.1]);for(let k=0;k<=10;k++){const a=Math.PI*(.12+.76*k/10);q.push([c-Math.cos(a)*1.78,9.45+Math.sin(a)*1.7])}q.push([c+1.65,10.1]);for(let k=7;k>=0;k--){const t=k/7;q.push([L-.5-t*(c-2.15),7.8+1.5*t*t])}q.push([L+.05,7.7],[L+.05,-1]);spes(q,.6,W,0,0,-.6);
for(const e of[-1,1]){const m=c+e*(c+1)/2,w=c-1;B(m,.14,w,.42,2,G,-.2);B(m,.2,w+.12,.56,.14,G,1.8);B(m,.2,w+.1,.54,.35,G,-.2);for(const d of[1.3,1.72,2.98]){B(c+e*d,.14,.38,.34,3.9,G,1.95);B(c+e*d,.18,.46,.42,.16,G,1.95);B(c+e*d,.18,.46,.42,.4,Q,5.75);for(const k of[-1,1])s(c+e*d+k*.18,6.08,.36,.09,.09,.08)}B(m,.05,w,.16,.4,Q,5.75);for(let k=0;k<4;k++)s(c+e*(1.98+k*.24),5.95,.13,.09,.11,.07);
B(m,.18,w+.06,.46,.55,G,6.2);B(m,.28,w+.22,.7,.16,G,6.75);B(m,.2,w+.1,.5,.45,G,6.9);B(m,.4,w+.4,.95,.16,G,7.35);B(m,.42,w+.5,1.05,.08,'coppo',7.51);
ad(new T.BoxGeometry(1.75,.2,.85).rotateZ(-e*.45),G,c+e*.78,7.95,.25);ad(new T.BoxGeometry(1.8,.07,.95).rotateZ(-e*.45),'coppo',c+e*.8,8.07,.28);B(c+e*(c-.25),-.2,.4,.4,.55,G,7.6);
for(let k=0;k<6;k++){const t=(k+.5)/6;ad(new T.BoxGeometry(.32,.1,.75).rotateZ(-e*Math.atan(2.4*t)),'coppo',c+e*(c-.5-t*(c-2.15)),7.88+1.5*t*t,-.25)}
B(c+e*1.35,.08,.42,.3,1.9,G,8.1);B(c+e*1.35,.14,.52,.42,.2,G,9.95);CY(c+e*(c+.05),.25,.14,.55,-.1,'stone')}
for(let k=0;k<10;k++){const a0=Math.PI*(.12+.76*k/10),a1=Math.PI*(.12+.76*(k+1)/10),X0=-Math.cos(a0)*1.85,Y0=Math.sin(a0)*1.7,X1=-Math.cos(a1)*1.85,Y1=Math.sin(a1)*1.7,l=Math.hypot(X1-X0,Y1-Y0)+.05,r=Math.atan2(Y1-Y0,X1-X0);ad(new T.BoxGeometry(l,.22,.75).rotateZ(r),G,c+(X0+X1)/2,9.5+(Y0+Y1)/2,0);ad(new T.BoxGeometry(l+.04,.07,.95).rotateZ(r),'coppo',c+(X0+X1)/2,9.65+(Y0+Y1)/2,0)}
tondo(c,9.5,.05,.58,G);tondo(c,9.5,.08,.45,Q);ad(new T.TorusGeometry(.56,.07,6,20),G,c,9.5,.08);B(c,-.1,.06,.06,1.2,'iron',11.2);B(c,-.1,.7,.05,.06,'iron',11.85);for(const e of[-1,1])ad(new T.BoxGeometry(.5,.04,.04).rotateZ(e*.785),'iron',c,11.88,-.1);
apre(c,4.35,.05,1.35,2.2,.5,Q);apre(c,4.5,.08,.95,1.9,.4,'dark');for(let k=-2;k<3;k++)B(c+k*.2,.1,.025,.03,1.7,'iron',4.5);for(let k=1;k<7;k++)B(c,.1,.95,.03,.025,'iron',4.5+k*.27);B(c,.14,1.6,.32,.12,Q,4.25);B(c,.08,1.35,.2,.6,Q,3.6);for(let k=0;k<5;k++)s(c-.45+k*.22,3.9+Math.sin(k*2)*.08,.19,.14,.05,.03);for(const e of[-1,1]){s(c+e*.6,6.45,.15,.22,.14,.12);s(c+e*.3,6.75,.17,.25,.13,.12)}s(c,6.95,.2,.22,.24,.14);
RQ(c,.05,.05,1.95,3.15,0,Q);RQ(c,.15,.09,1.35,2.75,0,'wood');B(c,.12,.04,.05,2.7,'pBruna',.15);for(let y=0;y<4;y++)for(const e of[-1,1])RQ(c+e*.33,.28+y*.65,.11,.45,.52,0,'pBruna');for(const e of[-1,1])B(c+e*.82,.13,.22,.28,3,Q,.05);B(c,.18,2.15,.4,.2,Q,3.05);for(const e of[-1,1])s(c+e*.55,3.35,.2,.4,.14,.13);s(c,3.42,.22,.26,.22,.15);B(c,.55,2.4,.9,.14,'stone',-.05)}
FR=null;
// edicola in ferro e tavolini, dal Novecento
g=nasce(-60,-380,1950);g.userData.case=1;S.add(g);minori.push(g);
{lato0([-73.55,-362.05],[-71.65,-362.05]);const x=.95,F='ferV',cil=(r0,r1,h,y,m=F)=>ad(new T.CylinderGeometry(r0,r1,h,8).rotateY(Math.PI/8),m,x,y+h/2,0);cil(1.5,1.55,.9,-.1);cil(1.4,1.4,1.7,.8,'vetr');cil(1.52,1.52,.14,2.45);for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,X=x+Math.sin(a)*1.45,Q=Math.cos(a)*1.45;CY(X,Q,.07,2.6,0,F);const b=k*Math.PI/4,U=x+Math.sin(b)*1.38,V=Math.cos(b)*1.38;ad(new T.BoxGeometry(.05,1.6,.05),F,U,1.6,V);ad(new T.BoxGeometry(1.05,.05,.05).rotateY(b),F,U,1.95,V);for(let j=0;j<4;j++)ad(new T.BoxGeometry(.2,.3,.03).rotateY(b),['tRossa','bBianca','iOro','bBlu'][(j+k)%4],U+Math.cos(b)*(j-1.5)*.25,1.2+(j+k)%2*.36,V-Math.sin(b)*(j-1.5)*.25)}
cil(1.45,2.35,.4,2.5);cil(2.35,2.35,.14,2.4);cil(1.35,1.45,.55,2.9);cil(.75,1.75,.5,3.4);cil(.6,.7,.35,3.9);cil(.12,.85,.6,4.2);CY(x,0,.04,.7,4.7,F);ad(new T.SphereGeometry(.1,8,6),F,x,5.1,0);
const M=lato0([-48.4,-398.3],[-33.6,-388.8]);for(const o of[5.2,12.4]){CY(o,3.4,.05,2.7,0,'pBruna');ad(new T.ConeGeometry(Math.SQRT1_2,1,4).rotateY(Math.PI/4),'tEcru',o,2.85,3.4,0,[3.8,.7,3.4]);for(const e of[-1.1,1.1]){CY(o+e,3.4,.04,.72,0,'iron');ad(new T.CylinderGeometry(.42,.42,.05,14),'bBianca',o+e,.74,3.4);for(const k of[-.75,.75]){B(o+e,3.4+k,.4,.4,.05,'pBruna',.44);B(o+e,3.4+k*1.24,.4,.05,.45,'pBruna',.48);for(const i of[-.16,.16])for(const j of[-.16,.16])B(o+e+i,3.4+k+j,.035,.035,.44,'pBruna',0)}}}
for(const o of[.9,8.8,16.7]){B(o,4.2,.6,1.6,.5,'cotto',0);for(let k=0;k<3;k++)ad(new T.SphereGeometry(.36,8,6),'bosso',o,.75,3.7+k*.5)}}
FR=null;}
// ---- via Cavour: Palazzo Guerrieri Gonzaga e tre palazzi guardando foto e cartoline d'epoca; le altre case sono verosimili, i negozi stanno dove li segna OpenStreetMap
nuovo('iGue','#cfc2a6',1);nuovo('iPalC','#d8c49a',1);nuovo('iPalB','#c9b48c',1);nuovo('iPalA','#dccaa8',1);
// casa d'angolo con via Broletto: questa facciata finisce nel 1950, per oggi c'e' quella vista in foto (295x)
{const n0=minori.length;strada(178,-325,[
[[182.4,-321.4],[174.8,-328.9],24.1,1190,[{w:10.7,c:'iPagl',p:'pVerdeS',n:3,f:f3(4,16.1,'c'),cam:[.4]}]]]);for(const G of minori.slice(n0))if(!(G.userData.f<1950))G.userData.f=1950}
const cvA=strada(120,-376,[
[[174.8,-328.9],[162.3,-339.5],24.1,1190,[{w:6.8,c:'iPagl',p:'pVerdeS',n:2,f:f3(3,16.1,'c')},ca(9.6,'iMatC','pBruna','sps',4,16.1,'c',{b:[[.375,5.25,1.9]],cam:[.6]})]],
[[162.3,-339.5],[149.1,-350.7],18.8,1000,[ca(8.6,'iCrema','pVerdeS','sps',3,10.7,'c',{t:'tEcru'}),ca(8.7,'iTerra','pVerdeS','ssp',3,10.7,'a',{cam:[.5]})]],
[[149.1,-350.7],[136.3,-361.9],20.1,1000,[ca(8.5,'iOcra','pVerdeS','sps',3,12,'c',{t:'tRossa'}),ca(8.5,'iAvor','pBruna','spf',3,12,'c',{cam:[.3]})]],
[[136.3,-361.9],[126.4,-370.5],20.9,1000,[ca(6.5,'iRosa','pVerdeS','sp',3,12.8,'a'),ca(6.6,'iTort','pVerdeS','ps',2,12.8,'c',{b:[[.5,5.25,1.9]],cam:[.4]})]],
[[126.4,-370.5],[113.4,-381.8],21.1,1000,[ca(8.6,'iPagl','pBruna','sps',3,13.1,'c'),ca(8.6,'iMatt','pVerdeS','psp',3,13.1,'a',{cam:[.6]})]],
[[113.4,-381.8],[100.6,-392.9],21.5,1000,[ca(8.4,'iCorda','pVerdeS','ssp',3,13.4,'c',{t:'tVerde',cam:[.5]}),ca(8.5,'iPesca','pBruna','sps',3,13.4,'c',{b:[[.5,5.25,1.9]]})]],
[[100.6,-392.9],[91.7,-400.7],21.5,1190,[ca(11.8,'iAvor','pVerdeS','sps',4,13.4,'c',{cam:[.3]})]],
[[91.7,-400.7],[69,-421.1],20.6,1190,[{w:30.5,c:'iPalA',p:'pBruna',lis:1,f:[...riga(9,6.1,1.2,2.5,'a'),...riga(9,10.4,1.1,1.2,'')],cam:[.2,.5,.8]}]],
[[64.6,-423.9],[54.3,-428.6],21.6,1190,[ca(11.3,'iOcra','pVerdeS','sps',4,14.1,'c',{cam:[.4]})]],
[[54.3,-428.6],[44.3,-433],18.8,1310,[ca(10.9,'iCrema','pVerdeS','fpf',4,11.3,'a',{cam:[.7]})]],
[[44.3,-433],[40.4,-434.7],16.8,1310,[ca(4.3,'iRossoR','pVerdeS','p',2,9.5,'c')]],
[[40.4,-434.7],[29.6,-439.5],21.1,1310,[ca(11.8,'iMatC','pBruna','spf',4,13.7,'c',{b:[[.375,5.25,1.9]],cam:[.6]})]],
[[26.8,-440.8],[5.9,-450],18.6,1190,[ca(11.4,'iTort','pVerdeS','fpf',4,11.2,'c',{cam:[.4]}),ca(11.4,'iPagl','pVerdeS','fpff',4,11.2,'a',{cam:[.6]})]],
[[1.8,-451.7],[-6.8,-456.1],15.4,1190,[ca(9.7,'iRosa','pVerdeS','pf',3,8.2,'c',{cam:[.5]})]],
[[-10.9,-458.1],[-48.2,-480.9],22.1,1950,[ca(10.9,'iAvor','pBruna','sps',4,14.5,'c',{cam:[.4]}),ca(10.9,'iOcra','pVerdeS','fpf',4,14.5,'c',{b:[[.375,5.25,1.9]]}),ca(10.9,'iCorda','pVerdeS','sps',4,14.5,'a',{cam:[.5]}),ca(11,'iPesca','pBruna','fpf',4,14.5,'c')]],
[[-48.2,-480.9],[-70.4,-494.5],19.7,1950,[ca(13,'iCrema','pVerdeS','ffpf',5,12.7,'c',{cam:[.3]}),ca(13,'iTerra','pVerdeS','fpff',5,12.7,'c',{cam:[.7]})]],
[[-98.3,-511.3],[-112.9,-525.4],17.7,1950,[ca(10.1,'iPagl','pVerdeS','fpf',4,10.5,'c',{cam:[.4]}),ca(10.2,'iTort','pBruna','sps',4,10.5,'a')]],
[[-112.9,-525.4],[-118,-525.8],17.7,1950,[ca(5.1,'iTort','pBruna','s',2,10.5,'a')]]]);
const cvB=strada(118,-386,[
[[177.9,-341.1],[188,-332.2],23.2,1190,[ca(13.5,'iMatC','pVerdeS','spsf',5,14.9,'c',{cam:[.4]})]],
[[152.1,-363.6],[167.6,-350.2],23.1,1530,[{w:18,c:'iGue',p:'pVerdeS',lis:1,g:'sfpfs',t:'tEcru',f:riga(5,8.15,1.15,2.3,'a'),cam:[.3,.75]},{w:2.49,c:'iGue',p:'pVerdeS',lis:1,n:1,f:[]}]],
[[167.6,-350.2],[172.8,-347.5],23.1,1530,[{w:5.9,c:'iGue',p:'pVerdeS',lis:1,g:'s',f:riga(2,8.15,1.1,2.3,'a')}]],
[[144.5,-371.9],[152.1,-363.6],22,1000,[ca(11.3,'iPagl','pBruna','sps',4,13.6,'c',{cam:[.5]})]],
[[139.3,-377.2],[144.5,-371.9],22,1000,[ca(7.4,'iRosa','pVerdeS','sp',3,13.6,'a')]],
[[126,-392.2],[139.3,-377.2],23.7,1950,[ca(10,'iCorda','pBruna','sps',4,15.4,'c',{cam:[.4]}),ca(10,'iOcra','pVerdeS','fps',4,15.4,'c',{b:[[.375,5.25,1.9]]})]],
[[107,-413.6],[126,-392.2],22.7,1000,[{w:28.6,c:'iPalC',p:'pBruna',lis:1,f:[...riga(8,5.9,1.2,2.4,'c'),...riga(8,9.8,1.15,1.9,'c'),...riga(8,12.6,.95,.75,'')],cam:[.25,.75]}]],
[[72.8,-430.5],[82.6,-424.8],19.3,1000,[ca(11.3,'iGiallo','pVerdeS','sps',4,11.8,'c',{cam:[.5]})]],
[[68.8,-432.6],[72.8,-430.5],16.9,1310,[ca(4.5,'iTort','pBruna','p',2,9.6,'c')]],
[[62,-435.8],[68.8,-432.6],16.9,1310,[ca(7.5,'iRosa','pVerdeS','sp',3,9.6,'c',{t:'tVerde'})]],
[[40.4,-445.3],[62,-435.8],16.9,1310,[ca(7.8,'iPagl','pVerdeS','fpf',3,9.6,'c',{cam:[.6]}),ca(7.9,'iAvor','pVerdeS','pf',3,9.6,'a',{cam:[.3]}),ca(7.9,'iCrema','pBruna','sps',3,9.6,'c',{cam:[.7]})]],
[[35.6,-447.3],[40.4,-445.3],17.6,1190,[ca(5.2,'iMatC','pVerdeS','p',2,10.4,'c')]],
[[14.6,-456.4],[35.6,-447.3],18.6,1190,[{w:22.9,c:'iPalB',p:'pVerdeS',lis:1,f:riga(7,6.2,1.25,2.6,'a'),cam:[.3,.7]}]],
[[7.4,-459.8],[14.6,-456.4],18.6,1190,[ca(8,'iAvor','pVerdeS','fpf',3,11.3,'c',{cam:[.5]})]],
[[0.5,-462.9],[7.4,-459.8],17.9,1190,[ca(7.6,'iOcra','pBruna','pf',3,10.9,'c')]],
[[-5.6,-466.3],[0.5,-462.9],15.3,1310,[ca(7,'iCrema','pVerdeS','sp',2,8.4,'c',{cam:[.4]})]],
[[-14.1,-471.5],[-5.6,-466.3],16.6,1190,[ca(10,'iTort','pVerdeS','sps',3,9.6,'a')]],
[[-18.5,-474.2],[-14.1,-471.5],18.7,1310,[ca(5.2,'iRossoR','pVerdeS','p',2,11.8,'c')]],
[[-23,-477],[-18.5,-474.2],15.8,1310,[ca(5.3,'iPagl','pBruna','p',2,8.9,'c',{cam:[.5]})]],
[[-36,-484.8],[-27.6,-479.8],18.4,1310,[ca(9.8,'iRosa','pVerdeS','fpf',3,11.5,'c')]],
[[-48.1,-492.3],[-36,-484.8],21.8,1310,[ca(14.2,'iCorda','pVerdeS','ffpf',5,14.9,'c',{b:[[.5,5.25,1.9]],cam:[.3]})]],
[[-68.6,-504.8],[-48.1,-492.3],17.5,1950,[ca(12,'iOcra','pVerdeS','fpf',4,10.6,'c',{cam:[.4]}),ca(12,'iAvor','pBruna','fpff',4,10.6,'a')]],
[[-100.1,-525.6],[-82,-513.8],23.1,1950,[ca(10.8,'iPesca','pVerdeS','fpf',4,16.2,'c',{cam:[.5]}),ca(10.8,'iTort','pBruna','sps',4,16.2,'c')]],
[[-109.9,-539.1],[-100.1,-525.6],18.3,1950,[ca(8.3,'iCrema','pVerdeS','fpf',3,11.3,'c'),ca(8.4,'iMatC','pVerdeS','pf',3,11.3,'c',{cam:[.5]})]],
[[-111.3,-543.5],[-109.9,-539.1],19.5,1950,[ca(4.6,'iPagl','pVerdeS','p',1,12.4,'c')]]]);
{const corn=(x,y,w,h,s,m)=>{for(const e of[-1,1])B(x+e*(w/2+s/2),.1,s,.2,h+s,m,y);B(x,.1,w,.2,s,m,y+h);B(x,.14,w+s*2+.2,.32,.13,m,y-.13)},
// piano terra a fasce di pietra, finestre con inferriata, portone ad arco
pal=(L,H,n,ip,S,m,balc)=>{const p=L/n,c=(ip+.5)*p,W=2.3;for(const[a,b]of[[0,c-W/2-.35],[c+W/2+.35,L]]){B((a+b)/2,.08,b-a,.22,1,S,-.3);for(let y=.75;y<4.6;y+=.48)B((a+b)/2,.03,b-a,.12,.42,m,y)}
for(let y=4.05;y<4.6;y+=.48)B(c,.03,W+.7,.12,.42,m,y);B(L/2,.12,L,.28,.24,S,4.72);B(L/2,.08,L,.18,.14,S,H-1.35);for(let k=0,q=Math.round(L/.9);k<q;k++)B((k+.5)*L/q,.22,.22,.46,.34,S,H-.5);
for(let i=0;i<n;i++){if(i===ip)continue;const x=(i+.5)*p;RQ(x,1.55,.11,1.15,2.1,0,'dark');corn(x,1.55,1.15,2.1,.2,S);inf(x,1.55,1.15,2.1);RQ(x,.1,.21,.8,.36,0,'dark')}
apre(c,-.1,.06,W+.7,4.15,W/2+.35,S);apre(c,-.1,.1,W,3.8,W/2,'wood');B(c,.13,.05,.06,3.7,'pBruna',0);for(const e of[-1,1])for(let y=0;y<3;y++)RQ(c+e*W/4,.25+y*.85,.13,W/2-.3,.65,0,'pBruna');B(c,.16,.42,.34,.6,S,3.75);if(balc)balcone(c,5.75,3.2,1.05)};
g=cvA[1190];pal(lato0([91.7,-400.7],[69,-421.1]),12.8,9,4,'pVal','iPalA',0);
g=cvB[1000];pal(lato0([107,-413.6],[126,-392.2]),14.5,8,6,'pVal','iPalC',1);
g=cvB[1190];pal(lato0([14.6,-456.4],[35.6,-447.3]),11.4,7,5,'pVal','iPalB',0);
// Palazzo Guerrieri Gonzaga: grande arco d'ingresso, ammezzato, lesene di marmo, occhi ovali sotto il tetto
g=cvB[1530];const P='pVal',occhi=(L,a,n)=>{for(let k=0;k<n;k++){const x=a+(k+.5)*(L-a)/n;for(const[r,z,m]of[[1,.05,P],[.72,.08,'dark']])ad(new T.CircleGeometry(1,18),m,x,12.35,z,0,[.52*r,.36*r,1])}},
fas=L=>{B(L/2,.08,L,.2,.24,'cornice',7.05);B(L/2,.13,L,.3,.1,'cornice',7.29);B(L/2,.06,L,.16,.16,'cornice',11.2);B(L/2,.18,L,.4,.2,'cornice',13.6)};
{const L=lato0([152.1,-363.6],[167.6,-350.2]),M=18*L/20.49,c=M/2;fas(L);occhi(M,0,6);for(const x of[.02,.2,.4,.6,.8,.98]){B(x*M,.07,.42,.2,2.35,P,4.65);B(x*M,.1,.56,.26,.18,P,6.87);B(x*M,.1,.56,.26,.16,P,4.6);B(x*M,.05,.36,.14,3.7,P,7.45)}
for(const x of[.1,.3,.7,.9]){RQ(x*M,5.1,.05,.95,1.1,0,'dark');corn(x*M,5.1,.95,1.1,.12,'cornice')}
apre(c,-.1,.12,3.3,6.6,1.65,P);apre(c,-.1,.16,2.6,6.2,1.3,'dark');RQ(c,-.1,.18,2.6,3.9,0,'wood');B(c,.2,.05,.06,3.9,'pBruna',-.1);B(c,.2,2.7,.16,.22,P,3.8);for(let k=1;k<6;k++)B(c-1.3+k*2.6/6,.2,.04,.04,k===3?2.1:k===1||k===5?1.5:1.95,'iron',4);for(let k=1;k<4;k++)B(c,.2,2.3,.04,.04,'iron',4+k*.45)}
{const L=lato0([167.6,-350.2],[172.8,-347.5]);fas(L);occhi(L,0,2);for(const x of[.04,.5,.96]){B(x*L,.07,.42,.2,2.35,P,4.65);B(x*L,.05,.36,.14,3.7,P,7.45)}}
FR=null}
// ---- via Fratelli Bronzetti: casa rossa e case accanto guardando una foto libera, lapide al n. 6; il resto e' verosimile, senza negozi perche' OpenStreetMap non ne segna
nuovo('iRosB','#d8623c',1);nuovo('iBrz','#c98d72',1);nuovo('iRosaB','#c79a83',1);nuovo('iGriB','#c4bdae',1);nuovo('zocB','#6d6965');nuovo('lapB','#dcdad2');nuovo('palB','#26262a');
const bzN=strada(135,246,[
[[40.3,221.4],[63.5,229.2],17.8,1450,[ca(8.1,'iOcra','pVerdeS','fpf',3,10.4,'c',{cam:[.4]}),ca(8.2,'iCrema','pBruna','ff',3,10.4,'a'),ca(8.2,'iTort','pVerdeS','fpf',3,10.4,'c',{cam:[.6]})]],
[[63.5,229.2],[83.5,234.5],18.8,1450,[ca(10.3,'iPagl','pVerdeS','fpf',4,11.3,'c',{cam:[.3]}),ca(10.4,'iAvor','pBruna','ffp',4,11.3,'c',{b:[[.375,5.25,1.9]]})]],
[[83.5,234.5],[109.9,241.9],22.6,1600,[{w:27.4,c:'iBrz',p:'pBruna',lis:1,f:[...riga(8,5.9,1.1,2.2,'a'),...riga(8,9.4,1.05,1.9,'c'),...riga(8,12.5,.9,.9,'')],cam:[.2,.55,.85]}]],
[[109.9,241.9],[113.5,242.4],18.5,1600,[ca(3.6,'iPesca','pVerdeS','p',1,10.9,'c')]],
[[113.5,242.4],[127.8,244.2],19.3,1450,[ca(14.4,'iCorda','pVerdeS','fpff',5,11.7,'c',{cam:[.35,.8]})]],
[[127.8,244.2],[137.9,246.7],18.5,1450,[ca(10.4,'iGriB','pBruna','fpf',4,11,'c',{cam:[.5]})]],
[[137.9,246.7],[149.6,249.6],16.9,1450,[{w:12.1,c:'iRosB',p:'pBruna',lis:1,f:[...[.07,.2,.33,.46,.59].map(r=>[r,4.75,.85,2.1,'a']),[.84,4.75,1.05,2.3,'a']],cam:[.3]}]],
[[152.9,251.1],[166.4,254.8],18.6,1450,[ca(14,'iMatC','pVerdeS','ffpf',5,11.2,'c',{cam:[.3]})]],
[[166.4,254.8],[178.8,258.5],16.6,1600,[ca(12.9,'iPagl','pBruna','fpf',4,9.3,'c',{cam:[.6]})]],
[[178.8,258.5],[192.5,262.8],16.6,1600,[ca(7.2,'iRosa','pVerdeS','fp',3,9.3,'a'),ca(7.2,'iTort','pVerdeS','pf',3,9.3,'c',{cam:[.4]})]],
[[192.5,262.8],[206,267.6],15.6,1600,[ca(14.3,'iOcra','pBruna','ffpff',5,8.4,'c',{cam:[.25,.75]})]],
[[206,267.6],[220,272.2],19.1,1450,[ca(7.3,'iCrema','pVerdeS','pf',3,11.9,'c',{cam:[.5]}),ca(7.4,'iTerra','pVerdeS','fpf',3,11.9,'c')]],
[[220,272.2],[232,276.2],22,1450,[ca(12.6,'iAvor','pVerdeS','fpf',4,14.9,'c',{b:[[.375,5.25,1.9]],cam:[.3]})]]]);
strada(135,252,[
[[52.2,231.2],[37.3,226.5],22.7,1450,[ca(7.8,'iTort','pBruna','fpf',3,15.2,'c',{cam:[.5]}),ca(7.8,'iPagl','pVerdeS','ff',3,15.2,'c')]],
[[77.2,239.1],[52.2,231.2],19.1,1450,[ca(8.7,'iMatC','pVerdeS','fpf',3,11.5,'c',{cam:[.4]}),ca(8.7,'iCorda','pBruna','ffp',3,11.5,'a'),ca(8.8,'iOcra','pVerdeS','fpf',3,11.5,'c',{cam:[.6]})]],
[[88.4,241.9],[77.2,239.1],19,1450,[ca(11.5,'iCrema','pVerdeS','fpff',4,11.4,'c',{cam:[.7]})]],
[[106.6,246.3],[88.4,241.9],21.9,1450,[ca(9.3,'iPesca','pVerdeS','fpf',4,14.3,'c',{cam:[.3]}),ca(9.4,'iTort','pBruna','pff',4,14.3,'c',{b:[[.375,5.25,1.9]]})]],
[[145.2,253.8],[112.9,247.7],19,1450,[ca(16.4,'iRosaB','pBruna','ffpff',6,11.5,'c',{cam:[.25,.75]}),ca(8.2,'iPagl','pVerdeS','fpf',3,11.5,'c'),ca(8.3,'iGriB','pVerdeS','pf',3,11.5,'a',{cam:[.5]})]],
[[161.1,257.7],[149.1,254.8],16.7,1450,[ca(12.3,'iAvor','pVerdeS','fpff',4,9.2,'c',{cam:[.4]})]],
[[174.1,262],[161.1,257.7],19.3,1600,[ca(13.7,'iOcra','pBruna','ffpf',5,11.9,'c',{cam:[.7]})]],
[[196.9,270.1],[174.1,262],19.3,1450,[ca(12.1,'iTort','pVerdeS','fpf',4,12,'c',{cam:[.4]}),ca(12.1,'iMatC','pVerdeS','ffpf',4,12,'a',{cam:[.6]})]],
[[209.9,273.8],[203.3,271.9],18.8,1450,[ca(6.9,'iCrema','pBruna','pf',2,11.6,'c')]],
[[225.6,278.3],[209.9,273.8],19.8,1450,[ca(8.1,'iPagl','pVerdeS','fpf',3,12.6,'c',{cam:[.5]}),ca(8.2,'iRosa','pBruna','fp',3,12.6,'c')]],
[[231.4,280],[225.6,278.3],19,1450,[ca(6,'iTerra','pVerdeS','pf',2,11.9,'c',{cam:[.5]})]]]);
{const cor=(x,y,w,h,s,m)=>{for(const e of[-1,1])B(x+e*(w/2+s/2),.05,s,.14,h+s,m,y);B(x,.05,w,.14,s,m,y+h);B(x,.09,w+s*2+.16,.22,.1,m,y-.1)};
// la casa rossa della foto: zoccolo grigio, portoncino ad arco a sinistra, finestre fitte, lunette sotto il cornicione chiaro
g=bzN[1450];{const L=lato0([137.9,246.7],[149.6,249.6]),H=9.4,x0=.07*L;B((x0+.75+L)/2,.03,L-x0-.75,.1,1.45,'zocB',-.3);B((x0+.75+L)/2,.05,L-x0-.75,.14,.08,'stone',1.15);
apre(x0,-.1,.05,1.5,2.75,.75,'stone');apre(x0,-.1,.08,1.1,2.5,.55,'wood');for(const r of[.33,.52,.84]){RQ(r*L,1.65,.05,.85,1.55,0,'dark');for(let k=-1;k<2;k++)B(r*L+k*.24,.08,.03,.03,1.55,'iron',1.65);B(r*L,.06,1.05,.14,.08,'stone',1.57)}
B(L/2,.12,L,.26,.18,'cornice',H-.62);B(L/2,.2,L+.05,.42,.2,'cornice',H-.42);for(const r of[.07,.2,.33,.46,.59,.84]){ad(new T.CircleGeometry(.42,14,0,Math.PI),'iBrz',r*L,7.75,.03);ad(new T.CircleGeometry(.3,14,0,Math.PI),'zocB',r*L,7.79,.05)}CY(.7*L,.1,.06,H-.5,.1,'pNera')}
// casa dei fratelli Bronzetti, n. 6: portone di pietra e lapide del 1961
g=bzN[1600];{const L=lato0([83.5,234.5],[109.9,241.9]),c=L/2,H=15;for(const[a,b]of[[0,c-1.75],[c+1.75,L]])B((a+b)/2,.04,b-a,.14,.9,'stone',-.3);B(L/2,.07,L,.18,.2,'cornice',4.75);B(L/2,.05,L,.14,.14,'cornice',12);B(L/2,.18,L,.4,.24,'cornice',H-.45);
for(let i=0;i<8;i++){const x=(i+.5)*L/8;if(i===3||i===4)continue;RQ(x,1.45,.05,1.05,1.9,0,'dark');cor(x,1.45,1.05,1.9,.16,'stone');for(let k=-1;k<2;k++)B(x+k*.28,.1,.03,.03,1.9,'iron',1.45)}
apre(c,-.1,.05,3.3,4.2,1.65,'stone');apre(c,-.1,.09,2.6,3.8,1.3,'wood');B(c,.12,.05,.05,3.7,'pBruna',-.1);B(c,.14,.4,.3,.6,'stone',3.75)}
g=nasce(120,245,1950);g.userData.case=1;S.add(g);minori.push(g);
{const L=lato0([83.5,234.5],[109.9,241.9]),x=L/2+3.1;B(x,.05,2.1,.08,.82,'lapB',2.35);for(let k=0;k<8;k++)B(x,.1,[1.2,1.7,1.5,1.75,1.6,1.1,1.3,.5][k],.012,.028,'zocB',3.02-k*.082);for(const e of[-1,1])for(const y of[2.42,3.04])B(x+e*.94,.11,.09,.04,.09,'iron',y)}
// paletti neri lungo il marciapiede
for(const[a,b,n]of[[[127.8,244.2],[137.9,246.7],3],[[137.9,246.7],[149.6,249.6],4]]){const L=lato0(a,b);for(let k=0;k<n;k++){const x=(k+.5)*L/n;CY(x,1.15,.055,.85,-.05,'palB');ad(new T.SphereGeometry(.075,8,6),'palB',x,.84,1.15);CY(x,1.15,.08,.12,-.05,'palB')}}
FR=null}
