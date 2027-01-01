// ---- VIA CARLO POMA guardando foto libere su Commons: Geobia (giugno 2013, CC BY-SA 4.0), Sailko (30 dicembre 2017, CC BY 3.0), Gian Luca Sgaggero (8 dicembre 2012, CC BY 2.0)
// Veri: filare di tigli sull'aiuola fra le due corsie (posizioni lette sulla foto aerea; gli alberi sono piantati in 210-alberi.js), paracarri, case accanto al Palazzo di Giustizia, casa crema col portone e il balcone, edificio giallo basso con le bandiere, tinte del lato nord. Verosimili: misure, numero delle finestre, ordine esatto delle tinte sul lato nord (nella foto di scorcio)
{const K=minori.facciate(7.25),{M,PI,bx,tela,macchie,l}=K,{int,muroC,fin,grata,arco,cima,plu,fas,balcone,par,ruv}=minori.ATT,VP='#6f8a6a',MR='#6a4438',BR='#7d5f4c',CO='#ece2cb',ZI=int('#b9a594','#a18d7c','#cdbaaa',.3,140);
// casa comune: piani, passo, persiane, portone
const casa1=minori.ATT.casa=(a,b,H,o)=>{const w=(o.K||K).muro(a,b),L=w.L,n=o.n,p=L/n,y1=o.y1||4.7,y2=o.y2||8.3;muroC(w,0,L,1,H,o.c);const po=o.po===undefined?-1:o.po,sp=(po+.5)*p;for(const[x,y]of po<0?[[0,L]]:[[0,sp-1.05],[sp+1.05,L]])muroC(w,x,y,-.5,1.05,o.z||ZI,.24,3);fas(w,0,L,y1-.55,CO,.14,.26);if(o.f2)fas(w,0,L,y2-.5,CO,.08);if(o.bug)for(let y=1.5;y<y1-.7;y+=.5)w.p(bx(L,.035,.03),o.bug,L/2,y,.085);for(let i=0;i<n;i++){const s=o.S?o.S[i]:(i+.5)*p,t=k=>['a','c','c','a','m'][hsh(i,k,L*7|0)*5|0];if(i===po)arco(w,s,-.2,1.75,3.5,'#4a382b',CO,.18);else{grata(w,s,1.5,1.05,2,o.cg?{cor:CO}:{});if(i%2)w.p(bx(.8,.5,.05),'#2a2724',s,.45,.15)}fin(w,s,y1,1.05,Math.min(2.1,y2-y1-1),t(1),o.p,{cor:CO,cap:o.cap?CO:0});if(H-y2>2.4)fin(w,s,y2,1.05,Math.min(1.9,H-y2-1.3),t(2),o.p,{cor:CO});else if(H-y2>1)w.p(bx(.8,.55,.06),'#3c3a36',s,y2+.25,.1)}
if(o.bal!==undefined){const s=(o.bal+.5)*p;w.p(bx(2.5,.16,.95),'#cfc6b4',s,y1-.12,.5);for(let k=0;k<=18;k++)w.p(bx(.025,.9,.025),'#2b2c2c',s-1.2+k*2.4/18,y1+.4,.92);w.p(bx(2.45,.05,.05),'#2b2c2c',s,y1+.86,.92);for(const e of[-1,1])w.p(bx(.04,.04,.9),'#2b2c2c',s+e*1.2,y1+.86,.5);for(let k=0;k<12;k++)w.p(new T.SphereGeometry(.17,6,5),['#4f6a3a','#64804a','#3f5730'][k%3],s-1+k*.18,y1+.35+hsh(k,1,77)*.5,.85+hsh(k,2,77)*.25)}
if(o.cod)o.cod(w,L,H);cima(w,0,L,H,o.k||CO,'#2f3331',{mo:o.mo});for(const q of o.pl||[.15,L-.2])plu(w,q,H,'#3a3c3a',o.pa||1);if(o.ca)for(const q of o.ca){w.p(bx(.9,1.5,.9),'#e4dccb',q,H+1,-1.5);w.p(bx(1.15,.16,1.15),'#8a5a46',q,H+1.8,-1.5)}return w};
// ======== lato sud
casa1([-429.5,317.2],[-419.4,321.4],11.5,{n:4,c:int('#eadcba','#dccda8','#f2e8cd'),p:VP,po:2,pl:[2.6],ca:[3]});
casa1([-436.3,314],[-429.5,317.2],10.1,{n:3,c:int('#e6e2d4','#d6d2c2','#f0ede2'),p:'#4f7a68',pl:[.15],y2:7.9});
casa1([-441.5,311.5],[-436.3,314],10.3,{n:2,c:int('#e2d6b4','#d3c6a2','#ece2c6'),p:'#4f7a68',pl:[],y2:7.9});
casa1([-365.8,345.8],[-351.9,352.9],14.2,{n:5,c:int('#dccaa4','#cdba93','#e7d8b8'),p:BR,po:1,cg:1,f2:1,pl:[.2],mo:1});
casa1([-351.9,352.9],[-336.6,360.4],10.9,{n:6,c:int('#e6d3aa','#d8c498','#efdfbd'),p:'#8d7462',po:2,bal:2,y2:8.5,pl:[.3,11],cg:1,ca:[5,12],z:int('#a58676','#8f7263','#b99a8a',.3,140)});
// edificio giallo basso con le bandiere
{const w=K.muro([-461.8,299.2],[-449,306.9]),L=w.L,H=5.9,c=int('#e0c796','#d0b684','#ebd6aa');muroC(w,0,L,-.5,H,c);muroC(w,0,L,-.5,.7,ZI,.24,3);for(const s of[1.4,3.9,10.9,13.4]){w.p(bx(1.3,2.2,.06),CO,s,2.9,.08);w.p(bx(1,1.9,.06),'#33393c',s,2.9,.12);for(let k=-1;k<2;k++)w.p(bx(.04,1.9,.04),'#8a8a80',s+k*.3,2.9,.17)}w.p(bx(2.1,3.5,.12),CO,7.4,1.7,.1);w.p(bx(1.5,3.1,.08),'#5b4230',7.4,1.5,.17);fas(w,0,L,4.6,'#ecd7a8',.16,.28);cima(w,0,L,H,'#ecd3a0','#6b5a48');for(const s of[.2,5.6,9.3,L-.2])plu(w,s,H,'#5d5448',.5);for(const[e,c]of[[0,['#3d8f55','#eeece4','#b93f3c']],[.6,['#4b7fb8','#4b7fb8','#4b7fb8']]]){w.p(bx(.04,1.6,.04),'#e5e2d8',6.9+e,4.4,.6,-.5);for(let k=0;k<3;k++)w.p(bx(.18,1,.03),c[k],7+e+k*.18,4.1,.85,-.2)}
// fianco verso il cortile
const v=K.muro([-449,306.9],[-452.8,315.2]);muroC(v,0,v.L,-.5,H,c);cima(v,0,v.L,H,'#ecd3a0','#6b5a48')}
// ======== lato nord
casa1([-309.2,350],[-351.5,331.3],12.7,{n:14,c:int('#d9b888','#caa876','#e5c9a0'),p:MR,po:6,f2:1,cg:1,pl:[.2,14,31,46]});
casa1([-351.5,331.3],[-360.8,327.5],12,{n:3,c:int('#ebe5d3','#dcd5c1','#f4efe2'),p:'#5b3a33',po:1,bug:'#c9c0aa',cap:1,mo:1,pl:[.2],cg:1});
casa1([-360.8,327.5],[-366.9,325],10.8,{n:2,c:int('#dedfb9','#cfd0a8','#e9eacb'),p:'#5d6b5a',pl:[.15],y2:8});
casa1([-366.9,325],[-383.9,318.2],11.4,{n:6,c:int('#d8bb90','#c8aa7e','#e4cca8'),p:'#6b4a3a',po:3,f2:1,pl:[.2,9],y2:8.1});
casa1([-383.9,318.2],[-393,314.6],13.4,{n:3,c:int('#dcc790','#ccb67e','#e8d6a8'),p:'#4e6b57',po:0,f2:1,cap:1,pl:[.2],cg:1});
casa1([-393,314.6],[-402.2,310.9],10.3,{n:3,c:int('#d0a68a','#c09679','#dcb8a0'),p:'#3f4a46',po:1,pl:[.2],y2:7.9});
casa1([-402.2,310.9],[-414.2,306.2],12.1,{n:4,c:int('#e6d8b6','#d6c8a4','#f0e5ca'),p:MR,po:2,f2:1,mo:1,pl:[.2],ca:[6]});
casa1([-414.2,306.2],[-434.5,298.2],12.2,{n:7,c:int('#dcc29c','#ccb18a','#e8d2b2'),p:'#566b58',po:3,f2:1,cg:1,pl:[.2,11]});
// ======== aiuola del filare: cordolo di pietra e ghiaia; paracarri lungo il palazzo; portabici in testa
{const A=minori.strade,as=lay(A.lontano(A.grana2('#8f9092',['#838486','#999998','#898a8c','#949291','#7e7e80'],95)),9),a=[-420.5,308.4],b=[-330.6,352.6],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],W=(s,o)=>[a[0]+u[0]*s+n[0]*o,a[1]+u[1]*s+n[1]*o],r=Math.atan2(-u[1],u[0]),
gh=lay(A.grana2('#9b9081',['#857a6b','#b3a898','#6f665a','#a59a86','#77704f'],96,5200,1,3.4),12),bo=[W(1,-1.3),W(0,0),W(1,1.3),W(L-1,1.3),W(L,0),W(L-1,-1.3)],m=piano([[bo]],5,gh,.4);gh.onBeforeCompile=()=>{};gh.customProgramCacheKey=()=>'gh96';inOggi(m);
for(const o of[-1.4,1.4])for(let s=1;s<L-1;s+=1.5){const[x,z]=W(s+.75,o);l.push([bx(1.49,.34,.18),'#a39d92',M(x,HT(x,z)+.13,z,r)])}for(const[p,q]of[[W(1,-1.4),W(0,0)],[W(0,0),W(1,1.4)],[W(L-1,-1.4),W(L,0)],[W(L,0),W(L-1,1.4)]]){const d=Math.hypot(q[0]-p[0],q[1]-p[1]),x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;l.push([bx(d+.15,.34,.18),'#a39d92',M(x,HT(x,z)+.13,z,Math.atan2(-(q[1]-p[1]),q[0]-p[0]))])}
// asfalto sotto e attorno all'aiuola, da una corsia all'altra
{const w0=[W(-9,-3.6),W(-9,3.2),W(3,4.6),W(L-3,4.6),W(L+9,3.4),W(L+9,-3.4),W(L-3,-4.6),W(3,-4.6)],nc=minori.noCart;inOggi(piano([[w0]],5,as,.24));minori.noCart=(x,z)=>nc&&nc(x,z)||inP(x,z,w0)}
// panchine di pietra fra un albero e l'altro
for(const s of[13,31,49,66,84]){const[x,z]=W(s,0),y=HT(x,z)+.25;l.push([bx(1.7,.12,.5),'#c9c4b8',M(x,y+.44,z,r)]);for(const e of[-.6,.6])l.push([bx(.16,.4,.42),'#b5afa2',M(x+u[0]*e,y+.2,z+u[1]*e,r)])}
for(let k=0;k<6;k++){const[x,z]=W(1.6+k*.55,.2),y=HT(x,z)+.25;for(const e of[-.18,.18])l.push([bx(.045,.75,.045),'#565b5c',M(x+n[0]*e,y+.37,z+n[1]*e,r)]);l.push([bx(.045,.045,.4),'#565b5c',M(x,y+.75,z,r)])}
const p0=[-427,316.4],p1=[-354,350.6],D=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);for(let s=0;s<D;s+=2.4){const x=p0[0]+(p1[0]-p0[0])*s/D+.42*2,z=p0[1]+(p1[1]-p0[1])*s/D-.9*2;par(K,x,z)}}
K.chiudi()}
