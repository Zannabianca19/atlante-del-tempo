// ---- LANTERNE IN MANO: di notte, nelle epoche passate, una parte di chi cammina porta una lanterna accesa, che dondola col braccio e rischiara per terra
// Verosimile: uso generale prima dell'illuminazione delle strade; quante persone e che forma avessero le lanterne a Mantova non e' documentato qui. Nel 1866, coi lampioni, sono meno
{const N=small?14:40,K=new T.Matrix4(),A=new T.Matrix4(),P=new T.Vector3(),J=new T.Object3D(),
fe=fondi([[new T.CylinderGeometry(.062,.07,.02,6).translate(0,-.285,0),[.12,.1,.08]],[new T.ConeGeometry(.078,.075,6).translate(0,-.05,0),[.14,.12,.09]],[new T.TorusGeometry(.03,.006,4,8).translate(0,.01,0),[.12,.1,.08]],...[0,1,2,3,4,5].map(k=>[new T.CylinderGeometry(.006,.006,.2,3).translate(Math.cos(k*1.0472)*.058,-.185,Math.sin(k*1.0472)*.058),[.12,.1,.08]])]),
me=(g,m,n=N)=>{const o=new T.InstancedMesh(g,m,n);o.count=0;o.visible=false;o.frustumCulled=false;S.add(o);return o},
ferro=me(fe,new T.MeshLambertMaterial({vertexColors:true})),vetro=me(new T.CylinderGeometry(.05,.052,.19,6).translate(0,-.185,0),new T.MeshBasicMaterial({color:'#ffc870'})),
luceP=me(new T.PlaneGeometry(6.4,6.4).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:cv(128,128,(g,w)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#ffb562');q.addColorStop(.18,'#a8692fcc');q.addColorStop(.5,'#4a2a1066');q.addColorStop(1,'#0000');g.fillStyle='#000';g.fillRect(0,0,w,w);g.fillStyle=q;g.fillRect(0,0,w,w)}),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-38})),
bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));const fiam=new T.Points(bg,new T.PointsMaterial({map:aloni.material.map,size:1.5,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,color:'#ffb45e'}));fiam.frustumCulled=false;fiam.visible=false;S.add(fiam);
const tutti=[ferro,vetro,luceP,fiam];
minori.lanterne=(L,t,alto)=>{const k=Math.min(1,now.win/1.5),on=era<8&&k>.15&&!alto;for(const o of tutti)o.visible=on;if(!on)return;const a=bg.attributes.position,og=era===7?9:3;let n=0;
for(const i of L){if(n>=N)break;const p=G2[i],e=PERS[i];if(e.s<.85||i%og!==1)continue;const fermo=!p.c,l=fermo&&i%2?-1:1,ph=fermo?0:t*Math.abs(p.v)*3.7/e.s+i*1.7+(l>0?Math.PI:0),s=Math.sin(ph)*.24,y=HT(p.X,p.Z);
J.position.set(p.X,y+.1,p.Z);J.rotation.set(0,p.rr,0);J.scale.setScalar(e.s);J.updateMatrix();
// la mano: in fondo al braccio che oscilla; la lanterna resta quasi a piombo
K.copy(J.matrix).multiply(A.makeTranslation(l*(e.d?era===7?.52:era===6?.46:.4:.29),1.425-.66*Math.cos(s),-.66*Math.sin(s)+.02)).multiply(A.makeRotationX(s*.35));ferro.setMatrixAt(n,K);vetro.setMatrixAt(n,K);P.set(0,-.18,0).applyMatrix4(K);a.setXYZ(n,P.x,P.y,P.z);
const f=1+.05*Math.sin(t*9+i)+.04*Math.sin(t*23+i*3);J.position.set(P.x,y+.15,P.z);J.rotation.set(0,i,0);J.scale.setScalar(f);J.updateMatrix();luceP.setMatrixAt(n,J.matrix);n++}
for(const o of[ferro,vetro,luceP]){o.count=n;o.instanceMatrix.needsUpdate=true}bg.setDrawRange(0,n);a.needsUpdate=true;fiam.material.opacity=k*(.8+.06*Math.sin(t*13));luceP.material.opacity=k*.62}}
