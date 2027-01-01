// ---- PIAZZA CANOSSA, l'arredo di oggi, guardando due foto libere su Commons (Sebi1, 2007; Marinomn; tutte e due di pubblico dominio)
// Veri: fontanella bianca con la palla e il giro di paracarri, siepi e vasi davanti alla casa ad archi, dissuasori di ferro con la palla e la fascia di pietra verso la via. Posto della fontana letto dall'ortofoto; verosimili misure e numero dei pezzi
{const K=minori.facciate(0),{PI,bx,M,l}=K,cy=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n),W='#e8e4da',W2='#cfc9bb',FE='#33363a',p=(g,c,x,y,z,r=0,rx=0,rz=0)=>l.push([g,c,M(x,y,z,r,rx,rz)]),
ost=(x,z,r,h)=>griglia([[[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]]],h,1950,{});
{const X=-45.3,Z=-387,Y=HT(X,Z)+.16;/* bordo basso a otto lobi, acqua, pilastrino e palla */
p(cy(3.15,3.2,.2,8),W2,X,Y+.05,Z,PI/8);p(cy(2.5,2.5,.06,24),'#5f7f78',X,Y+.15,Z);p(new T.TorusGeometry(2.6,.16,8,32).rotateX(PI/2),W,X,Y+.2,Z);
for(let k=0;k<12;k++){const a=(k+.5)*PI/6,x=X+Math.cos(a)*2.95,z=Z+Math.sin(a)*2.95;p(cy(.15,.17,.72,10),W,x,Y+.45,z);p(new T.SphereGeometry(.15,10,6),W,x,Y+.81,z)}
p(bx(.95,.3,.95),W2,X,Y+.25,Z,.5);p(bx(.55,1.05,.55),W,X,Y+.85,Z,.5);p(bx(.8,.1,.8),W,X,Y+1.4,Z,.5);p(bx(1.15,.14,1.15),W,X,Y+1.52,Z,.5);p(cy(.12,.2,.14),W2,X,Y+1.66,Z);p(new T.SphereGeometry(.24,16,12),W,X,Y+1.93,Z);
for(let k=0;k<4;k++){const a=.5+k*PI/2,sx=Math.sin(a),cz=Math.cos(a);p(new T.TorusGeometry(.16,.022,5,10,PI),'#6b6f6a',X+sx*.42,Y+1.05,Z+cz*.42,a+PI/2);p(cy(.012,.016,.72,5),'#cfe0e2',X+sx*.58,Y+.7,Z+cz*.58)}
ost(X,Z,2.9,1)}
// siepi e vasi davanti ai tavolini
{const a=[-48.4,-398.3],b=[-33.6,-388.8],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],r=Math.atan2(-u[1],u[0]);for(const[s,d,t]of[[2.4,5.6,0],[3.6,5.9,1],[4.8,5.7,0],[12.9,5.7,0],[14.2,5.8,1],[15.5,5.5,0]]){const x=a[0]+u[0]*s-u[1]*d,z=a[1]+u[1]*s+u[0]*d,y=HT(x,z)+.18;if(t){p(bx(1.5,.5,.55),'#b5694a',x,y+.25,z,r);for(let k=0;k<22;k++)p(new T.IcosahedronGeometry(.24,0),['#4f7a35','#5f8c40','#44692f'][k%3],x+u[0]*(hsh(k,s*9|0,710)-.5)*1.3+(hsh(k,3,711)-.5)*.3,y+.65+hsh(k,s*9|0,712)*.75,z+u[1]*(hsh(k,s*9|0,710)-.5)*1.3+(hsh(k,4,711)-.5)*.3,k)}else{p(cy(.32,.24,.5),'#b5694a',x,y+.25,z);for(let k=0;k<14;k++)p(new T.IcosahedronGeometry(.22,0),['#4f7a35','#6a9648'][k%2],x+(hsh(k,s*9|0,713)-.5)*.6,y+.6+hsh(k,s*9|0,714)*.7,z+(hsh(k,s*9|0,715)-.5)*.6,k)}}}
// fascia di pietra e dissuasori di ferro verso la via
{const P=[[-79.2,-361.6],[-74.5,-358.9],[-69,-357.9],[-63.5,-358.4],[-57.6,-360.6]];let q=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(a[1]-b[1],b[0]-a[0]),n=Math.round(L/1.3);for(let k=0;k<n;k++){const t=(k+.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;p(bx(L/n-.02,.1,.95),['#aaa69f','#b3afa8','#a19d96'][q++%3],x,HT(x,z)+.13,z,r)}
for(let k=0;k<2;k++){const t=(k+.5)/2,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t-.75,y=HT(x,z)+.15;p(cy(.085,.085,.95,10),FE,x,y+.47,z);p(cy(.12,.13,.14,10),FE,x,y+.07,z);p(cy(.11,.11,.05,10),FE,x,y+.82,z);p(new T.SphereGeometry(.1,10,8),FE,x,y+1.03,z);ost(x,z,.1,1)}}}
K.chiudi()}
