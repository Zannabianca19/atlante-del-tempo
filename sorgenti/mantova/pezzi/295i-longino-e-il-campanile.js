// ---- LA COLONNA DI LONGINO e IL CAMPANILE DEL GRADARO
// Colonna: marmo rosso di Verona, alta circa 3 m, diametro 40 cm, croce di ferro, lapide di marmo; base ricavata da una pietra romana, forse il contrappeso di un torchio (Lombardia Beni Culturali M0330-00061/62/63). Posta da Pio II nel 1459-60, spostata all'Accademia verso il 1860-70, in Palazzo Ducale dopo il 1915; un progetto la vuole riportare al suo posto (Comune di Mantova, Percorsi del sacro 2026). Nella veduta di Bertazzolo (1628) e' il n. 88
// Punto: "a meta' di una solitaria strada" fra il piazzale del Gradaro e via Cappadocia (tesi Sartorelli): qui verosimile. Campanile: solo dalla veduta (n. 128), altissimo, con cella e cupolino, fra chiesa e chiostro; misure e anni immaginati
{const uni3=minori.uni3,M=minori.mat3,uomo=minori.uomo,mV=new T.MeshLambertMaterial({vertexColors:true}),PI=Math.PI,cy=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),bx=(w,h,d,x=0,y=0,z=0)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
{const X=442,Z=776,Y=Math.max(...[[-1,-1],[1,1],[-1,1],[1,-1]].map(([a,b])=>HT(X+a,Z+b)))+.02,ry=PI,G=new T.Group(),l=[],PR='#b9a98c',RO='#a8553f',q=(g,c,...m)=>l.push([g,c,M(...m)]);G.userData={y:1459,f:1865};G.position.set(X,Y,Z);G.rotation.y=ry;S.add(G);minori.push(G);
q(bx(2.2,.5,1.9),PR,0,-.12,0);q(bx(1.7,.22,1.5),'#a89879',0,.22,0);
// la pietra romana: rotonda sotto, quadrata sopra, con gli intagli a coda di rondine
q(cy(.52,.66,.62,22).scale(1,1,.8),PR,0,.62,0);q(bx(.82,.42,.72),'#b3a285',0,1.08,0);for(const e of[-1,1])q(bx(.16,.44,.1),'#6f6250',0,.62,e*.47);
q(bx(.62,.12,.62),'#c98a74',0,1.34,0);q(cy(.27,.3,.12),RO,0,1.46,0);q(cy(.18,.2,2.8,24),RO,0,2.92,0);q(cy(.27,.19,.24),'#c98a74',0,4.42,0);q(bx(.52,.1,.52),'#d3a18c',0,4.58,0);q(bx(.24,.2,.24),'#e6dcc6',0,4.72,0);q(bx(.045,.85,.045),'#2f2d2c',0,5.2,0);q(bx(.5,.045,.045),'#2f2d2c',0,5.36,0);
// due candele ai piedi e un mazzo di fiori
for(const e of[-1,1]){q(cy(.05,.05,.24,8),'#efe8d6',e*.62,.45,.55)}for(let k=0;k<7;k++)q(new T.SphereGeometry(.06,6,5),['#c94a4a','#e8c25a','#efe8d6'][k%3],-.2+Math.sin(k*2.1)*.14,.42+k%3*.05,.66+Math.cos(k*1.7)*.05);
const gen=(t,...m)=>{const w=M(...m);for(const[g,c,k]of t)l.push([g,c,k?w.clone().multiply(k):w])};gen(uomo({v:1,c:'#4a5a6a',ca:'#3a281c',a:[-1.1,-1.1],o:[-.1,-.1]}),-1.1,HT(X+1.1,Z-2.3)-Y,2.3,PI-.3);gen(uomo({c:'#7a5a3a',k:'#4a4238',ca:'#5a4a3a',a:[-1,-1],o:[-.1,-.1]}),-2,HT(X+2,Z-2)-Y,2,PI-.7);
const o=new T.Mesh(uni3(l),mV);o.castShadow=o.receiveShadow=true;G.add(o);
// lapide in latino: parole vere dell'iscrizione, solo l'inizio che la scheda riporta
const la=new T.Mesh(new T.PlaneGeometry(.557,.525),new T.MeshLambertMaterial({map:cv(256,240,(q,w,h)=>{q.fillStyle='#d9b3a0';q.fillRect(0,0,w,h);q.strokeStyle='#a87a68';q.lineWidth=6;q.strokeRect(6,6,w-12,h-12);q.fillStyle='#4a2a22';q.textAlign='center';q.font='bold 34px Georgia,serif';['LONGINVS','QVI LANCEA','. . .'].forEach((t,i)=>q.fillText(t,w/2,82+i*50))})}));la.position.set(0,1.1,.372);G.add(la);
const fi=[-1,1].map(e=>{const f=new T.Mesh(new T.SphereGeometry(.035,6,6).scale(1,1.9,1),new T.MeshBasicMaterial({color:'#ffcf6a'}));f.position.set(e*.62,.63,.55);G.add(f);return f});minori.scene.push({g:G,c:[X,Z],R:70,f:t=>fi.forEach((f,i)=>f.scale.set(1,1+.2*Math.sin(t*.013+i*2),1))});
griglia([[[X-1.15,Z-1],[X+1.15,Z-1],[X+1.15,Z+1],[X-1.15,Z+1]]],2,1459,{f:1865});minori.longi=[X+.6,Z-5.2,X,Z]}
// ======== il campanile
{const X=518.6,Z=889.2,r=-.278,W=6.2,H=33,Y=HT(X,Z),G=new T.Group();G.userData={y:1450,f:1775};G.position.set(X,Y,Z);G.rotation.y=r;S.add(G);minori.push(G);
const tx=mt.antico.map.clone();tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.needsUpdate=true;const mM=new T.MeshLambertMaterial({map:tx,color:'#dcb39a'}),P=[],U=[],mb=(w,h,d,x,y,z)=>{const g=bx(w,h,d,x,y,z).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i);P.push(a,b,c);U.push((Math.abs(n.getX(i))>.7?c:a)*.17,(Math.abs(n.getY(i))>.7?c:b)*.17)}};
mb(W,H+1,W,0,(H-1)/2,0);for(const a of[-1,1])for(const b of[-1,1])mb(1,H+6.6,1,a*(W/2-.4),(H+6.6)/2,b*(W/2-.4));mb(W+.2,1,W+.2,0,H+6.6,0);
const l=[],q=(g,c,...m)=>l.push([g,c,M(...m)]),BI='#d9cdb6';for(const y of[13,20,27,H])q(bx(W+.5,.32,W+.5),BI,0,y,0);
// feritoie una sopra l'altra e archetti sotto le cornici
for(let k=0;k<4;k++){const m=M(0,0,0,k*PI/2);for(const y of[15.6,18,22.4,25,29.4])l.push([bx(.5,1.5,.14,0,y,W/2),'#1d1512',m]);for(const y of[20,27,H])for(let i=0;i<8;i++)l.push([cy(.26,.26,.2,10).rotateX(PI/2).translate((i-3.5)*.68,y-.42,W/2+.03),'#8a5542',m]);
// cella: due archi con la colonnina
l.push([bx(W-1.8,.9,.7,0,H+.45,W/2-.45),'#a5674f',m],[cy(.16,.18,3,10).translate(0,H+2.3,W/2-.45),BI,m],[bx(.6,.3,.7,0,H+3.95,W/2-.45),BI,m]);const s=new T.Shape(),w=(W-1.8)/2;s.moveTo(-w,0);s.lineTo(-w,2.2);s.lineTo(w,2.2);s.lineTo(w,0);s.absarc(w/2+.06,0,w/2-.06,0,PI);s.lineTo(-.12,0);s.absarc(-w/2-.06,0,w/2-.06,0,PI);s.closePath();l.push([new T.ExtrudeGeometry(s,{depth:.6,bevelEnabled:false,curveSegments:10}).translate(0,H+4.1,W/2-.75),'#a5674f',m])}
q(bx(W+.9,.4,W+.9),BI,0,H+7.2,0);
// tamburo ottagonale e cupolino
q(cy(2.3,2.5,2.6,8),'#b8765a',0,H+8.7,0);for(let k=0;k<8;k++)l.push([bx(.7,1.5,.1,0,H+8.8,2.2),'#1d1512',M(0,0,0,(k+.5)*PI/4)]);q(cy(2.75,2.75,.25,8),BI,0,H+10.1,0);q(new T.SphereGeometry(2.45,16,9,0,6.3,0,PI/2).scale(1,1.15,1),'#7d8a80',0,H+10.2,0);q(cy(.5,.55,1.2,8),BI,0,H+13.4,0);q(new T.ConeGeometry(.65,.9,8),'#7d8a80',0,H+14.4,0);q(new T.SphereGeometry(.2,8,6),'#c79a3a',0,H+15,0);q(bx(.08,1.4,.08),'#2f2d2c',0,H+15.7,0);q(bx(.7,.08,.08),'#2f2d2c',0,H+15.95,0);
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();for(const o of[new T.Mesh(g,mM),new T.Mesh(uni3(l),mV)]){o.castShadow=o.receiveShadow=true;G.add(o)}}
// una campana che dondola piano
const ca=new T.Group(),v=[[0,0],[.3,0],[.42,-.25],[.5,-.8],[.72,-1.25]].map(p=>new T.Vector2(...p));{const o=new T.Mesh(new T.LatheGeometry(v,18),new T.MeshLambertMaterial({color:'#8a6a34',side:T.DoubleSide}));ca.add(o)}ca.position.set(0,H+4.4,0);G.add(ca);minori.scene.push({g:G,c:[X,Z],R:260,f:t=>{ca.rotation.x=Math.sin(t*.0021)*.45}})}}
