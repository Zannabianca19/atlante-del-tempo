// ---- PIAZZA DELLE ERBE, tavoli all'aperto sotto gli ombrelloni chiari dei ristoranti (foto libera di Tournasol7, 4 novembre 2023, CC BY 4.0; quadrato bianco visibile anche nella foto aerea AGEA)
// Veri: ombrelloni bianchi quadrati davanti al balcone del Podesta'. Verosimili: numero, misure, la fila lungo il Palazzo della Ragione, fioriere. Tavolini, sedie e clienti nascono in 220 (minori.dehors)
{const K=minori.facciate(8,1),{bx,M,l,PI}=K,PN='#f3efe6',PL='#d8d2c6',FE='#4a4c4e',u=[.733,-.681],n=[-.681,-.733],
p=(g,c,x,y,z,r=0,rx=0,rz=0)=>l.push([g,c,M(x,y,z,r,rx,rz)]),q=(x,z,s,d)=>[x+u[0]*s+n[0]*d,z+u[1]*s+n[1]*d];
for(const[x,z,r]of minori.dehors){const y=HT(x,z)+.08,W=3.2;
p(new T.CylinderGeometry(.035,.04,2.85,8),FE,x,y+1.42,z);p(bx(.62,.1,.62),'#a9a59c',x,y+.05,z,r);p(new T.CylinderGeometry(.06,.06,.3,8),FE,x,y+.25,z);
const g=new T.ConeGeometry(W*Math.SQRT1_2,.62,4,3,true).rotateY(PI/4);p(g,PN,x,y+2.86,z,r);p(new T.ConeGeometry(W*Math.SQRT1_2-.03,.6,4,1,true).rotateY(PI/4).scale(-1,1,1),PL,x,y+2.83,z,r);/* faccia di sotto */
p(new T.CylinderGeometry(.06,.11,.16,10),'#f2ecd8',x+.16,y+2.42,z);p(new T.ConeGeometry(.2,.2,4).rotateY(PI/4),PN,x,y+3.22,z,r);p(new T.SphereGeometry(.045,7,6),FE,x,y+3.34,z);
for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]]){const[X,Z]=q(x,z,a*W/2,b*W/2);p(bx(a?.02:W,.2,a?W:.02),PN,X,y+2.46,Z,r)}
for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){/* stecche */const[X,Z]=q(x,z,a*W/4,b*W/4),L=Math.hypot(W/2,W/2);p(bx(L,.025,.025),FE,X,y+2.8,Z,Math.atan2(-(u[1]*a+n[1]*b),u[0]*a+n[0]*b),0,-.27)}
griglia([[q(x,z,-1.3,-.65),q(x,z,1.3,-.65),q(x,z,1.3,.65),q(x,z,-1.3,.65)]],1.1,1950,{})}
// fioriere ai due capi della fila e agli angoli dell'isola
const fio=(x,z,r)=>{const y=HT(x,z)+.08;p(bx(1.15,.5,.42),'#57504a',x,y+.25,z,r);p(bx(1.2,.06,.47),'#6b635b',x,y+.5,z,r);for(let k=0;k<7;k++){const s=-.45+k*.15,h=hsh(k,x|0,751);p(new T.SphereGeometry(.16+h*.07,7,6),['#4f7040','#5f8149','#456337'][k%3],x+Math.cos(r)*s,y+.62+h*.1,z-Math.sin(r)*s);if(k%2)p(new T.SphereGeometry(.055,6,5),['#d8dbe0','#c9566a'][(h*2)|0],x+Math.cos(r)*s+.06,y+.84,z-Math.sin(r)*s+.07)}griglia([[q(x,z,-.5,-.5),q(x,z,.5,-.5),q(x,z,.5,.5),q(x,z,-.5,.5)]],.9,1950,{})},R=Math.atan2(-u[1],u[0]);
for(const s of[7.1,24.2,27.6,36.5])fio(...q(103.8,-197.6,s,5.4),R+PI/2);for(const[a,b]of[[-2.2,-3.9],[2.2,-3.9]])fio(...q(123.6,-232,a,b),R);
// chi si era fermato a chiacchierare dove oggi ci sono i tavoli (coppie messe in 220) si sposta: lontano da tutti, poi `crocchi` lo riporta in un posto libero
for(let i=3;i<G2.length;i+=5){const a=G2[i],b=G2[i+1];if(b&&[a,b].some(p=>p.x!==undefined&&!p.c&&minori.dehors.some(o=>Math.hypot(o[0]-p.x,o[1]-p.z)<3.2))){a.x=b.x=9000;a.z=b.z=9000;b.x+=.95}}
K.chiudi()}
