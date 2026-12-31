// ======== fermate degli autobus: posizioni vere da OpenStreetMap; [x, z, pensilina]
const FE=[];{const V0=VI.filter(o=>!o.k&&o.w>=4.4);for(const[x,z,p]of[[-1561,1348,1],[-692,-249,1],[-1835,1316],[-1788,946],[-1804,950],[-1843,1299],[-333,-131],[-704,-269,1],[-1467,875],[-1055,766],[-1064,748],[-1245,160],[6,1031],[-313,-96],[-222,-28],[-242,-65],[-827,-105,1],[-506,-112],[-536,-122],[-1825,329],[-1808,315],[1469,-660],[1431,-628],[1467,-657],[164,923,1],[252,-758,1],[318,-84],[220,349],[235,323],[164,1210,1],[148,1170,1],[-220,1356,1],[-838,1234],[-841,1182],[-1325,1048],[-1541,873],[-1458,944],[-305,587],[-257,225],[-635,766]]){let b=null;for(const o of V0)for(let k=1;k<o.l.length;k++){const a=o.l[k-1],c=o.l[k],ux=c[0]-a[0],uz=c[1]-a[1],L=ux*ux+uz*uz;if(!L)continue;const t=Math.max(0,Math.min(1,((x-a[0])*ux+(z-a[1])*uz)/L)),qx=a[0]+ux*t,qz=a[1]+uz*t,d=Math.hypot(x-qx,z-qz);if(d<16&&(!b||d<b[0]))b=[d,qx,qz,ux/Math.sqrt(L),uz/Math.sqrt(L),o.w]}
if(!b)continue;let nx=-b[4],nz=b[3];if((x-b[1])*nx+(z-b[2])*nz<0){nx=-nx;nz=-nz}for(const pe of p?[1,0]:[0]){const D=Math.max(b[0],b[5]/2+(pe?1.5:.7)),X=b[1]+nx*D,Z=b[2]+nz*D;if(casa(X,Z,.2)||pe&&(casa(X+b[3]*1.9,Z+b[4]*1.9,.2)||casa(X-b[3]*1.9,Z-b[4]*1.9,.2)||casa(X+nx*.8,Z+nz*.8,.2)))continue;FE.push({x:X,z:Z,r:Math.atan2(-nx,-nz),p:pe,sx:b[1],sz:b[2]});break}}
const a=FE.filter(f=>f.p),P=flotta('pens',a.length),Q=flotta('palo',FE.length);a.forEach((f,i)=>P.metti(i,f.x,HT(f.x,f.z)+.2,f.z,f.r));FE.forEach((f,i)=>{const e=f.p?2.5:0;const x=f.x+Math.cos(f.r)*e,z=f.z-Math.sin(f.r)*e;Q.metti(i,x,HT(x,z)+.2,z,f.r+(f.p?0:Math.PI/2))});P.l[2].material=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.3,depthWrite:false});a.forEach((f,i)=>P.tinta(i,'#ffffff'));FE.forEach((f,i)=>Q.tinta(i,'#ffffff'));P.fatto();Q.fatto();for(const f of a){const c=Math.cos(f.r),s=Math.sin(f.r),W=(u,v)=>[f.x+c*u+s*v,f.z-s*u+c*v];griglia([[W(-2,-.7),W(2,-.7),W(2,-.45),W(-2,-.45)]],1.4,1950,{})}conta.fermate=FE.length;minori.FE=FE}
// ======== auto in sosta nelle piazzole lungo le strade larghe
{const po=[];for(const[x,z,u,e,h]of baie){if(po.length>=(small?260:800))break;if(h<.2||conta.ZE.some(q=>Math.hypot(q[0]-x,q[1]-z)<8)||trees.some(t=>Math.abs(t[0]-x)<2&&Math.abs(t[1]-z)<2&&t[3]<=1950.5)||Math.hypot(x+780,z+225)<75||minori.inPK(x,z)||FE.some(f=>Math.hypot(f.x-x,f.z-z)<10)||casa(x,z,1.5))continue;po.push([x,z,Math.atan2(-u[1]*e,u[0]*e),u,h])}
const TP=['auto','util','alta','auto','util'],gr={auto:[],util:[],alta:[]};po.forEach((p,i)=>gr[TP[Math.floor(p[4]*1e3)%5]].push(p));for(const k in gr){const f=flotta(k,gr[k].length);gr[k].forEach(([x,z,r,u,h],i)=>{f.metti(i,x,HT(x,z)+.17,z,r);f.tinta(i,TA[Math.floor(h*97)%TA.length])});f.fatto()}po.forEach(([x,z,r,u])=>{const a=[u[0]*2.05,u[1]*2.05],b=[-u[1]*.82,u[0]*.82];griglia([[[x+a[0]+b[0],z+a[1]+b[1]],[x+a[0]-b[0],z+a[1]-b[1]],[x-a[0]-b[0],z-a[1]-b[1]],[x-a[0]+b[0],z-a[1]+b[1]]]],1.4,1950,{})});conta.soste=po.length;conta.po=po}

// ======== rete delle strade: tratti fra un incrocio e l'altro
const rete=(vs,RM)=>{const ch=p=>Math.round(p[0]*5)+','+Math.round(p[1]*5),us=new Map(),E=[],N=new Map();for(const o of vs)for(const p of o.l){const k=ch(p);us.set(k,(us.get(k)||0)+1)}
for(const o of vs){let c=[o.l[0]];for(let k=1;k<o.l.length;k++){c.push(o.l[k]);if(k===o.l.length-1||us.get(ch(o.l[k]))>1){let L=0;const s=[0];for(let j=1;j<c.length;j++)s.push(L+=Math.hypot(c[j][0]-c[j-1][0],c[j][1]-c[j-1][1]));const m=c[c.length>>1];if(L>1&&Math.hypot(m[0],m[1])<RM){const i=E.push({p:c,s,L,a:ch(c[0]),b:ch(c[c.length-1]),w:o.w,u:o.k?0:o.u||0,ms:o.ms||0})-1;for(const q of[E[i].a,E[i].b])N.has(q)?N.get(q).push(i):N.set(q,[i])}c=[o.l[k]]}}}
return{E,N}},
punto=(e,s,o,out)=>{s=Math.max(0,Math.min(e.L,s));let k=1;while(k<e.s.length-1&&e.s[k]<s)k++;const a=e.p[k-1],b=e.p[k],l=e.s[k]-e.s[k-1]||1,t=(s-e.s[k-1])/l,ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l;out[0]=a[0]+(b[0]-a[0])*t-uz*o;out[1]=a[1]+(b[1]-a[1])*t+ux*o;return out},
dopo=(G0,m)=>{const e=G0.E[m.e],n=m.v>0?e.b:e.a,l=(G0.N.get(n)||[]).filter(i=>i!==m.e&&(m.t==='bici'||!G0.E[i].u||(G0.E[i].a===n?1:-1)===G0.E[i].u));if(!l.length){/* in fondo a un senso unico non si torna indietro */if(e.u&&m.t!=='bici'&&nasci(G0,m,m.p[0],m.p[1],160,1500))return;m.v=-m.v;m.s=m.v>0?0:e.L;return}
// di solito si tira dritto, ogni tanto si gira
const A=punto(e,m.v>0?e.L-3:3,0,[]),B0=punto(e,m.v>0?e.L:0,0,[]);let best=l[0],bv=-9;for(const i of l){const f=G0.E[i],d=f.a===n?1:-1,q=punto(f,d>0?3:f.L-3,0,[]),c=((q[0]-B0[0])*(B0[0]-A[0])+(q[1]-B0[1])*(B0[1]-A[1]))/9+Math.random()*1.5;if(c>bv){bv=c;best=i}}m.e=best;m.v=G0.E[best].a===n?1:-1;m.s=m.v>0?0:G0.E[best].L},
nasci=(G0,m,cx,cz,r0,r1)=>{for(let k=0;k<40;k++){const i=Math.floor(Math.random()*G0.E.length),e=G0.E[i],s=Math.random()*e.L,p=punto(e,s,0,[]),d=Math.hypot(p[0]-cx,p[1]-cz);if(d<r0||d>r1||mv.some(n=>n!==m&&(n.t==='bici')===(m.t==='bici')&&Math.hypot(n.p[0]-p[0],n.p[1]-p[1])<m.lung/2+n.lung/2+3))continue;m.e=i;m.s=s;m.v=m.t!=='bici'&&e.u||(Math.random()<.5?1:-1);punto(e,s,m.v*m.o(e),m.p);m.r=null;return true}return false};
const RA=rete(VI.filter(o=>!o.k&&o.w>=4.9),1900),ci=minori.cicli&&minori.cicli.length?minori.cicli:BASE.strade.filter(q=>q[1]===1&&q[0]>=20).map(q=>({l:dm(q[3]),w:q[0]/10,k:1})),RB=rete(VI.filter(o=>o.w>=4.4&&(o.k?1:o.d)).concat(ci),1500);
const NA=small?28:76,NF=small?3:8,NB=small?2:6,NC=small?12:34,N3=[NA-2*Math.floor(NA/3),Math.floor(NA/3)],FL={auto:flotta('auto',N3[0]),util:flotta('util',N3[1]),alta:flotta('alta',N3[1]),furgone:flotta('furgone',NF),bus:flotta('bus',NB),bici:flotta('bici',NC)},mv=[];
const agg=(t,n,G0,vel,lung,o,ti)=>{for(let i=0;i<n;i++){const m={t,i,G0,vm:vel*(.85+Math.random()*.3),vv:vel,lung,o,p:[0,0],e:0,s:0,v:1,r:null};if(!nasci(G0,m,50,-50,0,1100))nasci(G0,m,0,0,0,9e3);FL[t].tinta(i,ti[Math.floor(Math.random()*ti.length)]);mv.push(m)}};
const dx=e=>e.u?0:Math.min(2.1,e.w/4+.05);agg('auto',N3[0],RA,9.5,4.4,dx,TA);agg('util',N3[1],RA,9,3.7,dx,TA);agg('alta',N3[1],RA,9.5,4.5,dx,TA);agg('furgone',NF,RA,8.5,5.4,dx,['#ecebe6','#ecebe6','#d8b23c','#7f8b95']);agg('bus',NB,rete(VI.filter(o=>!o.k&&o.w>=5.9),2100),8,11,e=>e.u?0:Math.min(2.2,e.w/4+.2),['#ecefec']);agg('bici',NC,RB,4.2,1.8,e=>e.w>4?Math.min(2.4,e.w/2-.9):.6,TB);
const q=[0,0];
minori.traffico=(dt,piedi)=>{if(!oggi.visible)return;dt=Math.min(.1,dt);if(minori.semUp)minori.semUp(dt);const cx=piedi?C.position.x:O.target.x,cz=piedi?C.position.z:O.target.z;
for(const m of mv){const e=m.G0.E[m.e],fine=m.v>0?e.L-m.s:m.s;let vx=m.vm;if(m.t!=='bici'){/* ognuno va al limite della sua strada, piu' o meno */vx=m.vm/9.2*(e.ms?Math.min(14,e.ms/3.9):9);if(fine<9)vx=Math.min(vx*.75,5.2)}
// distanza di sicurezza da chi sta davanti e dal pedone
const hx=m.r===null?0:Math.cos(m.r),hz=m.r===null?0:-Math.sin(m.r);if(m.r!==null){if(piedi){const a=cx-m.p[0],b=cz-m.p[1],f=a*hx+b*hz,l=Math.abs(-a*hz+b*hx);if(f>-.5&&f<m.lung/2+9&&l<1.9)vx=f<m.lung/2+4?0:Math.min(vx,2.2)}
for(const n of mv){if(n===m||n.r===null)continue;const a=n.p[0]-m.p[0];if(a>18||a<-18)continue;const b=n.p[1]-m.p[1];if(b>18||b<-18)continue;const f=a*hx+b*hz;if(f<=0)continue;const l=Math.abs(-a*hz+b*hx),d=f-(m.lung+n.lung)/2;if((l<(n.t==='bici'?1:1.5)||n.t!=='bici'&&d<1.5&&l<2.1&&Math.cos(n.r-m.r)>.5&&f>.8)&&d<7&&(Math.cos(n.r-m.r)>.2||n.fermo<2&&m.i<n.i))vx=Math.min(vx,d<1.6?0:n.vv*.9+.4)}}
// semafori e stop
if(m.t!=='bici'&&m.r!==null){for(const q of minori.sem||[]){if(q.s===2)continue;const a=q.x-m.p[0],b=q.z-m.p[1];if(a>22||a<-22||b>22||b<-22||hx*q.u[0]+hz*q.u[1]<.6)continue;const d=a*hx+b*hz-m.lung/2,l=Math.abs(b*hx-a*hz);if(d<-.6||l>q.w/2+.8||q.s===1&&d<4)continue;vx=Math.min(vx,d<.9?0:.5+d*.5)}for(const q of minori.stop5||[]){const a=q.x-m.p[0],b=q.z-m.p[1];if(a>16||a<-16||b>16||b<-16||hx*q.u[0]+hz*q.u[1]<.6)continue;const d=a*hx+b*hz-m.lung/2,l=Math.abs(b*hx-a*hz);if(d<-.4||l>q.w/2+.8)continue;if(m.sto===q)vx=Math.min(vx,3);else if(d<.9){vx=0;if(m.vv<.15&&(m.ats=(m.ats||0)+dt)>1.2){m.sto=q;m.ats=0}}else vx=Math.min(vx,.5+d*.5)}}
if(m.t==='bus'&&m.r!==null)for(const f of FE){const a=f.x-m.p[0],b=f.z-m.p[1];if(f===m.ult||a>16||a<-16||b>16||b<-16)continue;const d=a*hx+b*hz,l=b*hx-a*hz;if(d<-1.5||d>13||l<.5||l>11)continue;if(d<1){vx=0;if(m.vv<.3&&(m.att=(m.att||0)+dt)>6){m.ult=f;m.att=0}}else vx=Math.min(vx,.6+d*.55);break}
m.vv+=Math.max(-7*dt,Math.min(2.6*dt,vx-m.vv));m.fermo=m.vv<.3?(m.fermo||0)+dt:0;if(m.fermo>30&&Math.hypot(m.p[0]-cx,m.p[1]-cz)>45){nasci(m.G0,m,cx,cz,120,520);m.fermo=0;m.vv=m.vm;continue}
m.s+=m.v*m.vv*dt;if(m.s<=0&&m.v<0||m.s>=e.L&&m.v>0){dopo(m.G0,m)}
const E1=m.G0.E[m.e];punto(E1,m.s,m.v*m.o(E1),q);if(m.r===null){m.p[0]=q[0];m.p[1]=q[1];const f=punto(E1,m.s+m.v*2,m.v*m.o(E1),[]);m.r=Math.atan2(-(f[1]-q[1]),f[0]-q[0])||0}
else{const k=1-Math.exp(-dt*(m.t==='bus'?2.6:4)),a=(q[0]-m.p[0])*k,b=(q[1]-m.p[1])*k;m.p[0]+=a;m.p[1]+=b;if(Math.hypot(a,b)>.012){let d=Math.atan2(-b,a)-m.r;d=Math.atan2(Math.sin(d),Math.cos(d));m.r+=d*Math.min(1,dt*6)}}
if(Math.hypot(m.p[0]-cx,m.p[1]-cz)>(piedi?430:1500))nasci(m.G0,m,cx,cz,piedi?(m.t==="bici"?60:110):0,piedi?400:1300);
FL[m.t].metti(m.i,m.p[0],HT(m.p[0],m.p[1])+.17,m.p[1],m.r||0)}
for(const t in FL)FL[t].fatto()};
minori.traffico(.03,false);minori.mv=mv};
// ---- altre otto chiese, guardando foto libere di Wikimedia Commons; le facciate di prima dei rifacimenti e i lati non fotografati sono verosimili
{for(const[n,c]of[['siA','#e4d8c6'],['siC','#efe8da'],['maA','#eaddc6'],['maC','#f4ecdc'],['orG','#dba443'],['orO','#dc9a55'],['orM','#efeadf'],['apA','#eadfc2'],['apC','#f3ecd9'],['nuA','#e6b994'],['nuC','#efcdae'],['nuB','#a98666'],['spA','#e6decb'],['spC','#efe9da']])nuovo(n,c,1);nuovo('nuP','#5c6675');
const GI=Math.PI*2,fine=()=>{FR=null;g.userData.case=1;S.add(g);minori.push(g)},fronte=(a,b,q)=>{const L=lato0(a,b);FR[3]=q-g.position.y;return L},
semi=(x,y,r1,r2,a0,a1,k=8)=>{const p=[];for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r1,y+Math.sin(a)*r1])}for(let i=k;i>=0;i--){const a=a0+(a1-a0)*i/k;p.push([x+Math.cos(a)*r2,y+Math.sin(a)*r2])}return p},
lati4=(R,f)=>{let A=0;R.forEach((p,i)=>{const q=R[(i+1)%R.length];A+=p[0]*q[1]-q[0]*p[1]});R.forEach((p,i)=>{const q=R[(i+1)%R.length];A>0?f(q,p,i):f(p,q,i)})},
mura=(R,h,q,m)=>lati4(R,(a,b)=>{const L=fronte(a,b,q);spes([[-.05,-1.2],[-.05,h],[L+.05,h],[L+.05,-1.2]],.06,m,0,0,0)}),
urna=(x,y,z,m,s=1)=>{B(x,z,.5*s,.5*s,.3*s,m,y);ad(new T.LatheGeometry([[.12,0],[.1,.18],[.3,.45],[.34,.75],[.2,.95],[.1,1],[.14,1.12],[.02,1.35]].map(p=>new T.Vector2(p[0]*s,p[1]*s)),12),m,x,y+.3*s,z)},
quadro=(x,y,z,w,h,mc,mi)=>{RQ(x,y,z,w,h,0,mc);RQ(x,y+.12,z+.02,w-.24,h-.24,0,mi)},
vetro=(x,y,z,w,h,nx,ny)=>{RQ(x,y,z,w,h,0,'dark');for(let k=1;k<nx;k++)B(x-w/2+k*w/nx,z+.02,.05,.04,h,'iron',y);for(let k=1;k<ny;k++)B(x,z+.02,w,.04,.05,'iron',y+k*h/ny)},
porta=(x,y,z,w,h)=>{RQ(x,y,z,w,h,0,'pBruna');B(x,z+.03,.06,.05,h,'dark',y);for(const e of[-1,1])for(let k=0;k<4;k++)quadro(x+e*w/4,y+.25+k*(h-.3)/4,z+.02,w/2-.3,(h-.3)/4-.2,'dark','wood')},
croce=(x,y,z,h=1.5)=>{B(x,z,.07,.07,h,'iron',y);B(x,z,h*.55,.07,.07,'iron',y+h*.62);ad(new T.TorusGeometry(h*.17,.025,5,14),'iron',x,y+h*.64,z)},
// zoccolo interrotto dalla porta
zocc=(L,hw,z,o,d,h,m,y)=>{for(const e of[-1,1])B(L/2+e*(hw+(L/2+o/2-hw)/2),z,L/2+o/2-hw,d,h,m,y)},
// facciata semplice di mattoni com'era prima del rifacimento
antica=(a,b,q,H,s,y0,y1)=>{g=nasce((a[0]+b[0])/2,(a[1]+b[1])/2,y0);g.userData.f=y1;const L=fronte(a,b,q),c=L/2;spes([[0,-1.2],[0,H],[c,H+s],[L,H],[L,-1.2]],1,'antico',0,0,-.9);
for(const e of[-1,1]){spes([[c,H+s],[c+e*(c+.35),H-.14],[c+e*(c+.35),H+.1],[c,H+s+.24]],1.5,'coppo',0,0,-1);B(c+e*(c-.4),.12,.8,.3,H,'antico',-.5);B(c+e*c*.48,.1,.5,.26,H+s*.42,'antico',-.5);apre(c+e*c*.72,3.4,.13,.75,2.6,.6,'cotto');apre(c+e*c*.72,3.5,.15,.45,2.3,.4,'dark')}
spes(semi(c,H*.72,1.35,1,0,GI,28),.14,'cotto',0,0,.1);tondo(c,H*.72,.13,1.02,'dark');apre(c,-.1,.12,3,4.6,1.5,'cotto');apre(c,-.1,.15,2.2,3.9,1.1,'wood');fine()},
// campanile: muri di mattoni sui quattro lati e disegno della cella
torre=(R,H,q,m,y0,f)=>{let x=0,z=0;for(const p of R){x+=p[0]/4;z+=p[1]/4}g=nasce(x,z,y0);mura(R,H,q,m);lati4(R,(a,b,i)=>{const L=fronte(a,b,q);f(L,i)});FR=null;return[0,0,q-g.position.y]};
const dm1=l=>l.map(p=>[p[0]/10,p[1]/10]);
const sta=(x,y,z,h,ry=0)=>{ad(new T.LatheGeometry([[.001,0],[.17,0],[.16,.3],[.12,.58],[.16,.76],[.06,.84],[.001,.85]].map(p=>new T.Vector2(p[0]*h,p[1]*h)),9),'stone',x,y,z,ry,[1,1,.75]);ad(new T.SphereGeometry(.07*h,8,6),'stone',x,y+.92*h,z)},
griglie=(x,y,z,w,h)=>{RQ(x,y,z,w,h,0,'dark');for(let k=1;k*.24<w;k++)B(x-w/2+k*.24,z+.03,.03,.03,h,'iron',y);for(let k=1;k*.4<h;k++)B(x,z+.03,w,.03,.03,'iron',y+k*.4)},
// cornicioni in salita di un timpano
spio=(c,w,y,h,d,z,m,t=.28)=>{for(const e of[-1,1])spes([[c,y+h],[c+e*w/2,y],[c+e*w/2,y+t],[c,y+h+t]],d,m,0,0,z)},
lesena=(x,w,y,h,z,m,cap=1)=>{B(x,z+.06,w+.2,.36,.3,m,y);B(x,z+.02,w,.28,h,m,y);if(cap){B(x,z+.05,w+.12,.34,.1,m,y+h-.7);for(let r=0;r<2;r++)for(let k=-1;k<2;k++)ad(new T.SphereGeometry(.13,6,5),m,x+k*w*.32,y+h-.45+r*.2,z+.18,0,[1,1.3,.7])}B(x,z+.08,w+.24,.42,.16,m,y+h-.16)},
dent=(x0,x1,y,z,s,m)=>{const n=Math.round((x1-x0)/s);for(let k=0;k<n;k++)B(x0+(k+.5)*(x1-x0)/n,z,s*.55,.2,.18,m,y)},
corteccia=(a,b,h,m,q)=>{const L=lato0(a,b);if(q!==undefined)FR[3]=q-g.position.y;spes([[-.05,-1.4],[-.05,h],[L+.05,h],[L+.05,-1.4]],.06,m,0,0,0);return L};

// ======== MADONNA DELLA VITTORIA, 1496: mattoni, occhio rotondo e portale a sesto acuto sul fianco
g=nasce(-150,-413,1496);{const R=dm1([[-1358,-4140],[-1412,-4044],[-1597,-4140],[-1559,-4214],[-1508,-4187],[-1494,-4215],[-1455,-4197],[-1429,-4246],[-1327,-4193]]);mura(R,12.1,8.1,'matC');
{const L=fronte([-155.9,-421.4],[-159.7,-414],8.1),c=L/2,H=12.1,T1=15.1;spes([[-.05,-1.2],[-.05,H],[c,T1],[L+.05,H],[L+.05,-1.2]],.5,'matC',0,0,-.4);
for(const e of[-1,1]){const n=12;for(let k=0;k<n;k++){const t=(k+.5)/n;B(c+e*t*c,.17,.17,.2,.28,'cotto',T1-.75-t*(T1-H))}spes([[c,T1-.38],[c+e*c,H-.38],[c+e*c,H-.2],[c,T1-.2]],.16,'matO',0,0,.1);spes([[c,T1-.05],[c+e*(c+.4),H-.2],[c+e*(c+.4),H],[c,T1+.2]],1.4,'coppo',0,0,-1)}
spes(semi(c,10,1.35,.98,0,GI,30),.12,'cotto',0,0,.1);tondo(c,10,.12,1,'pioS');for(const d of[-.33,.33]){B(c+d,.15,.05,.04,1.85,'iron',9.08);B(c,.15,1.85,.04,.05,'iron',10+d)}
apre(c-.2,-.1,.12,2.35,4.5,1.17,'cotto');apre(c-.2,-.05,.14,1.95,4.25,.97,'dark');for(const e of[-1,1])for(let k=0;k<3;k++)quadro(c-.2+e*.47,.2+k*1,.17,.86,.92,'pBruna','wood');B(c-.2,.18,2,.08,.12,'pBruna',3.2);RQ(c+2.1,3.3,.13,.95,.75,0,'iBianco')}
{const L=fronte([-159.7,-414],[-141.2,-404.4],8.1),x=12.6;for(let k=0;k<44;k++)B((k+.5)*L/44,.14,.2,.18,.3,'cotto',11.35);B(L/2,.14,L+.1,.24,.16,'matO',11.12);B(L/2,.25,L+.3,.6,.18,'coppo',12);
B(L/2,.1,L+.2,.24,1.5,'matO',-1.1);for(const[a,y,w,h]of[[3.2,8.2,.75,2],[8.3,8.2,.75,2],[17.4,8.2,.75,2],[3.6,3.1,.75,2.1],[17.6,3.1,.75,2.1]]){RQ(a,y-.1,.09,w+.3,h+.2,0,'cotto');griglie(a,y,.11,w,h)}
{const p=[];for(const[w,h,z,m]of[[3,6,.1,'cotto'],[2.5,5.5,.13,'matO'],[1.9,4.95,.16,'dark']])spes([[x-w/2,-.1],[x-w/2,h-w*.86],...[1,2,3,4,5].map(k=>{const a=k/6*Math.PI/3;return[x+w/2-w*Math.cos(a),h-w*.86+w*Math.sin(a)]}),[x,h],...[5,4,3,2,1].map(k=>{const a=k/6*Math.PI/3;return[x-w/2+w*Math.cos(a),h-w*.86+w*Math.sin(a)]}),[x+w/2,h-w*.86],[x+w/2,-.1]],.05,m,0,0,z)}porta(x,0,.23,1.8,3.2)}fine()}

// ======== SANTI SIMONE E GIUDA: facciata bassa con quattro lesene, timpano e guglia; campanile di mattoni
antica([-175.1,-427.1],[-164.5,-420.2],8,7.6,2.8,1190,1775);
g=nasce(-169.6,-424,1775);{const L=fronte([-175.1,-427.1],[-164.5,-420.2],8),A='siA',C='siC',c=6.1,m=3.6;
for(const[p,q,h]of[[-.05,c-m,7.5],[c+m,L+.05,8.3]]){spes([[p,-1.2],[p,h],[q,h],[q,-1.2]],1.2,A,0,0,-1.15);B((p+q)/2,-.4,q-p+.15,1.7,.16,C,h);const x=(p+q)/2;quadro(x,1.3,.06,q-p-.35,h-1.9,C,A);B(x,.1,q-p,.2,1.1,'stone',-.9);RQ(x,2.9,.09,1.2,2.1,0,'siC');griglie(x,3,.11,.95,1.85)}
spes([[c-m,-1.2],[c-m,9.3],[c+m,9.3],[c+m,-1.2]],1.3,A,0,0,-1.05);zocc(2*m,1.05,.38,.3,0,0,C,0);for(const e of[-1,1]){B(c+e*(m+1.05)/2,.38,m-1.05,.3,1.2,'stone',-1);for(const d of[2.15,3.15])lesena(c+e*d,.55,.2,7.5,.32,C);RQ(c+e*1.55,3.1,.27,.4,1.5,0,'dark')}
B(c,.36,2*m+.1,.36,.3,C,7.7);B(c,.32,2*m,.26,.65,A,8);dent(c-m,c+m,8.65,.55,.3,C);B(c,.5,2*m+.5,.8,.2,C,8.83);B(c,.6,2*m+.8,1.05,.16,C,9.03);tim(c,9.19,2*m+.2,1.75,.0,.45,A);spio(c,2*m+.8,9.1,1.95,1.05,.05,C,.24);
RQ(c,-.1,.28,2.25,4.1,0,C);porta(c,0,.31,1.5,3.5);B(c,.45,2.5,.45,.2,C,4);RQ(c,4.9,.28,1.75,2.6,0,C);griglie(c,5.1,.31,1.3,2.2);B(c,.4,2,.35,.14,C,7.4);for(let k=0;k<2;k++)B(c,.75-.2*k,2.6-.4*k,.9-.4*k,.14,'stone',-.25+k*.13);
B(c,-.3,.9,.9,.7,C,10.9);ad(new T.CylinderGeometry(.16,.42,1.9,6),'siA',c,12.5,-.3);ad(new T.SphereGeometry(.17,8,6),C,c,13.5,-.3);croce(c,13.6,-.3,1.3);
{const l=fronte([-164.3,-420.5],[-157.1,-430.1],8);spes([[0,-1.2],[0,7.1],[l,7.1],[l,-1.2]],.06,A,0,0,0);B(l/2,.08,l,.16,1,'stone',-.8);for(const x of[4,7,9.6])griglie(x,1.8,.09,.6,1.7);CY(6,.14,.07,7,-.2,'pBruna')}fine()}
{const o=torre([[-163.6,-437.2],[-160.6,-435],[-162.8,-432],[-165.8,-434.2]],16.6,8,'matC',1190,L=>{const c=L/2;B(c,.1,L+.2,.3,.22,'cotto',11.9);apre(c,12.6,.08,1.75,3,.87,'cotto');apre(c,12.7,.11,1.35,2.7,.67,'dark');B(c,.14,1.4,.1,.8,'iron',12.7);B(c,.18,L+.35,.45,.25,'cotto',16.4);apre(c,8.6,.09,.35,1,.17,'dark')});const y=o[2]+16.6;ad(new T.ConeGeometry(3.1,1.4,4).rotateY(Math.PI/4),'coppo',0,y+.75,0,Math.atan2(2.2,3));fine()}

// ======== SAN MAURIZIO: facciata convessa a due ordini, 1726-1731
antica([-381.5,85.7],[-365.7,71.9],7.1,13,5,1450,1731);
g=nasce(-373.6,78.8,1731);{const L=fronte([-381.5,85.7],[-365.7,71.9],7.1),c=L/2,A='maA',C='maC',F=2.3,t=x=>(x-c)/c,zc=x=>F*(1-Math.pow(t(x),4)),ang=x=>Math.atan(4*F*Math.pow(t(x),3)/c),
fascia=(x0,x1,d,y,h,m,d0=-1.4)=>{const P=[],n=Math.max(4,Math.round((x1-x0)/1.1));for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n;P.push([x,-(zc(x)+d)])}for(let k=n;k>=0;k--){const x=x0+(x1-x0)*k/n;P.push([x,-(zc(x)+d0)])}ad(new T.ExtrudeGeometry(sago(P),{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2),m,0,y,0)},
bl=(x,w,d,y,h,m,dz=0)=>B(x,zc(x)+d/2+dz,w,d,h,m,y,ang(x)),
par=(x,w,y,h)=>{bl(x,w+.18,.36,y,.3,C);bl(x,w,.24,y,h,C);bl(x,w+.1,.3,y+h-.95,.1,C);const r=ang(x);for(let j=0;j<2;j++)for(let k=-1;k<2;k++)ad(new T.SphereGeometry(.15,6,5),C,x+k*w*.33*Math.cos(r),y+h-.65+j*.27,zc(x)+.28-k*w*.33*Math.sin(r),0,[1,1.4,.8]);bl(x,w+.26,.46,y+h-.17,.17,C)},
pan=(x,y,w,h,m=A,s=.1)=>{const z=zc(x),r=ang(x);RQ(x,y,z+.06,w,h,r,C);RQ(x,y+s,z+.08,w-2*s,h-2*s,r,m)},
nic=(x,y,w,h,s)=>{const f=(w,h,m,d,dy)=>ad(new T.ShapeGeometry(sago([[-w/2,0],...sestoA(w,w/2,7).map(p=>[p[0],p[1]+h-w/2]),[w/2,0]])),m,x,y+dy,zc(x)+d,ang(x));f(w+.55,h+.4,C,.06,-.05);f(w,h,'baD',.09,.08);bl(x,w+.8,.45,y-.25,.22,C);bl(x,w+.9,.32,y+h+.45,.14,C);if(s)sta(x,y,zc(x)+.22,h*.78,ang(x))};
fascia(0,L,0,-1.2,13,A);fascia(0,L,.3,-1.2,1.9,'stone');fascia(0,L,.16,.7,1.6,C);fascia(0,L,.26,2.2,.16,C);
const P1=[3.1,6.6,7.8,9.98],P2=[3.1,6.9,8];for(const e of[-1,1]){for(const d of P1){const x=c+e*d;bl(x,.95,.42,.7,1.62,C);par(x,.68,2.4,8.1)}for(const[d,w]of[[4.85,2.2],[8.9,1]])pan(c+e*d,.95,w,1.1);nic(c+e*4.85,3.2,1.15,3,1);pan(c+e*4.85,7.7,1.7,1.1,A);bl(c+e*4.85,1,.14,8,.45,C);pan(c+e*4.85,9.25,1.7,.8,A);nic(c+e*8.9,3.4,.6,2.4,0);pan(c+e*8.9,7.7,.8,.9)}
// prima cornice
fascia(-.05,L+.05,.2,10.5,.4,C);fascia(0,L,.08,10.9,.75,A);fascia(-.1,L+.1,.4,11.65,.16,C);fascia(-.25,L+.25,.75,11.81,.2,C);fascia(-.35,L+.35,.95,12.01,.2,C);fascia(-.3,L+.3,.8,12.21,.12,'ptC');
// secondo ordine con le volute ai lati
const x0=c-8.6,x1=c+8.6;fascia(x0,x1,-.15,12.2,8.7,A);fascia(x0,x1,.02,12.3,1.15,C);for(const e of[-1,1]){for(const d of P2){bl(c+e*d,.85,.4,12.3,1.2,C);par(c+e*d,.6,13.5,5.6)}nic(c+e*5,14.1,1.1,2.8,1);pan(c+e*5,18,1.5,.8);for(let k=0;k<7;k++){const u=(k+.5)/7,x=c+e*(8.65+1.6*(1-u)*(1-u));spes([[c+e*8.55,12.3+k*.62],[x,12.3+k*.62],[x-e*.2,12.95+k*.62],[c+e*8.55,12.95+k*.62]],.6,C,0,0,zc(c+e*8.95)-.55)}B(c+e*9.85,zc(c+e*9.85)-.05,.8,.8,.5,C,12.3);sta(c+e*9.85,12.8,zc(c+e*9.85)-.05,2)}
fascia(x0-.05,x1+.05,.1,19.1,.35,C);fascia(x0,x1,0,19.45,.55,A);fascia(x0-.15,x1+.15,.35,20,.16,C);fascia(x0-.3,x1+.3,.65,20.16,.2,C);fascia(x0-.35,x1+.35,.8,20.36,.18,C);
// mezzi timpani curvi e attico centrale
for(const e of[-1,1]){const n=9;for(let k=0;k<n;k++){const u=(k+.5)/n,d=8.8-u*4.2,h=2.5*Math.sin(u*1.45);const x=c+e*d;B(x,zc(x)-.4,.56,1,h+.05,A,20.5,ang(x));ad(new T.BoxGeometry(.72,.3,1.5).rotateZ(-e*Math.atan(3.62*Math.cos(u*1.45)/4.6)),C,x,20.62+h,zc(x)-.1,ang(x))}urna(c+e*7,22.1,zc(c+e*7)-.1,'stone',.9)}
fascia(c-4.1,c+4.1,-.1,20.5,4.4,A);for(const e of[-1,1]){bl(c+e*3.6,.75,.35,20.6,4.2,C);urna(c+e*3.6,25.9,zc(c+e*3.6)-.2,'stone',.7)}fascia(c-4.2,c+4.2,.35,24.8,.2,C);fascia(c-4.4,c+4.4,.6,25,.2,C);
spes(semi(c,20.6,6.1,4.6,1.0,Math.PI-1.0,12),1.3,A,0,0,zc(c)-1);spes(semi(c,20.6,6.35,5.95,.95,Math.PI-.95,14),1.75,C,0,0,zc(c)-1);RQ(c,21.1,zc(c)+.0,3.1,3.2,0,C);RQ(c,21.3,zc(c)+.03,2.7,2.8,0,'baD');for(let k=0;k<11;k++)ad(new T.SphereGeometry(.24+.1*hsh(k,3,5),7,5),C,c-1+hsh(k,1,5)*2,21.7+hsh(k,2,5)*1.9,zc(c)+.1,0,[1,1.2,.6]);
B(c,zc(c)-.3,.8,.8,.5,C,26.8);croce(c,27.3,zc(c)-.3,1.7);
// finestrone, stemma, lapide e portale
{const z=zc(c);quadro(c,13.6,z+.05,3.1,5,C,A);vetro(c,13.8,z+.1,2.4,4.2,5,7);for(const e of[-1,1])B(c+e*1.45,z+.16,.34,.3,4.6,C,13.6);B(c,z+.22,3.7,.5,.2,C,18.2);spes(semi(c,17.6,1.9,1.55,.45,Math.PI-.45,10),.5,C,0,0,z);
quadro(c,8,z+.04,2.6,2.1,C,A);ad(new T.SphereGeometry(.75,12,8),C,c,9,z+.05,0,[1.1,.85,.3]);RQ(c,6.7,z+.06,2.3,.85,0,C);RQ(c,6.78,z+.08,2.1,.68,0,'dark');RQ(c,-.1,z+.32,3.1,5.7,0,C);RQ(c,-.05,z+.34,2.7,5.35,0,'iBianco');porta(c,0,z+.37,2.2,4.9);for(let k=0;k<2;k++)B(c,z+.7-.25*k,3.6-.5*k,1-.3*k,.14,'stone',-.2+k*.13)}
for(const e of[-1,1])for(const d of[2.6,3.7]){CY(c+e*d,zc(c)+2.2,.3,.45,-.05,'cotto');ad(new T.IcosahedronGeometry(.55,1),'bosso',c+e*d,.85,zc(c)+2.2)}fine()}

// ======== SANT'ORSOLA, 1608-1612: tamburo a otto lati, facciata di marmo con le colonne sul corso, fianco di mattoni
g=nasce(-561,-124,1612);{const A='orG',M='orM',L=fronte([-570.3,-120.75],[-549.4,-121.95],8.1),c=L/2;
spes([[0,-1.2],[0,11.5],[L,11.5],[L,-1.2]],1.4,A,0,0,-1.4);for(const e of[-1,1]){const p=c+e*1.45,q=c+e*(c-.05);B((p+q)/2,.35,Math.abs(q-p),.7,1.8,'stone',-1.2);B((p+q)/2,.28,Math.abs(q-p),.55,2.2,M,.6);B((p+q)/2,.36,Math.abs(q-p)+.1,.72,.18,M,2.8);
for(const d of[2.75,3.65,8.2,9.3]){const x=c+e*d;B(x,.62,.82,.85,3.95,M,-1);B(x,.62,.95,.98,.16,M,2.95);CY(x,.62,.4,.22,3.1,M);ad(new T.CylinderGeometry(.27,.33,4.6,14),M,x,5.6,.62);ad(new T.CylinderGeometry(.44,.28,.55,8),M,x,8.12,.62);B(x,.62,.86,.86,.14,M,8.4);RQ(x,3.1,.02,.7,5.4,0,M)}
const x=c+e*5.95;quadro(x,.9,.57,1.9,1.5,'stone',M);RQ(x,3.3,.04,1.8,3.6,0,M);apre(x,3.7,.07,1.15,2.8,.57,'orO');B(x,.2,1.9,.4,.16,M,3.45);B(x,.25,2,.4,.16,M,6.85);tim(x,7,2,.62,0,.35,M);for(const[a,b]of[[2.75,3.65],[8.2,9.3]]){const m=c+e*(a+b)/2;B(m,.62,1.95,1,.45,A,8.55);B(m,.62,1.9,.95,.6,A,9);B(m,.7,2.2,1.25,.18,M,9.6);B(m,.78,2.5,1.5,.18,M,9.78)}}
B(c,.12,L,.24,.45,M,8.55);dent(0,L,9.4,.3,.34,M);B(c,.3,L+.2,.7,.18,M,9.6);B(c,.36,L+.4,.9,.18,M,9.78);B(c,.05,L,.3,1.4,A,9.96);B(c,.12,L+.2,.5,.16,M,11.36);tim(c,9.96,8,2.1,.1,1,A);spio(c,8.9,9.9,2.3,1.4,.05,M,.25);
spes(semi(c,6.3,1.95,1.7,0,Math.PI,16),.14,M,0,0,0);RQ(c,-.2,.05,3,5.6,0,M);porta(c,.9,.1,1.75,3.6);for(const e of[-1,1]){B(c+e*1.15,.25,.4,.45,4,M,.6);spes(semi(c+e*1.15,5.1,.95,.62,e>0?.5:1.4,e>0?1.75:2.65,6),.5,M,0,0,.05)}B(c,.3,3,.6,.25,M,4.65);B(c,.15,.75,.35,.95,M,4.9);for(let k=0;k<6;k++)B(c,1.6-.2*k,3.7-.14*k,2.6-.4*k,.17,'stone',-.25+k*.17);
// fianco di mattoni verso ovest, con il suo timpano
{const L=fronte([-573.4,-136.1],[-572.6,-125.9],8.1),c=L/2;spes([[0,-1.2],[0,12],[L,12],[L,-1.2]],1.2,'matO',0,0,-1.15);B(c,.12,L+.1,.24,1.7,'matC',-1.1);for(const e of[-1,1])for(const d of[2.55,3.6,4.7])lesena(c+e*d,.62,.6,8.6,.06,'matC',0);B(c,.12,L+.1,.36,.3,'matC',9.2);B(c,.06,L,.2,.6,'matO',9.5);dent(0,L,10.1,.2,.34,'cotto');B(c,.3,L+.4,.7,.3,'cotto',10.3);tim(c,10.6,8.4,2.1,-.3,.45,'matC');spio(c,9,10.5,2.3,1,-.35,'cotto',.26);
spes(semi(c,7.2,1.05,.75,0,GI,24),.12,'cotto',0,0,.04);tondo(c,7.2,.1,.78,'dark');RQ(c,.7,.05,2.4,4,0,'stone');porta(c,.8,.09,1.7,3.4);B(c,.2,2.6,.4,.18,'cotto',4.5);tim(c,4.68,2.6,.85,0,.35,'cotto');for(let k=0;k<5;k++)B(c,1.35-.2*k,3-.1*k,2.2-.4*k,.17,'stone',-.25+k*.17)}
for(const[a,b]of[[[-572.6,-125.9],[-570.4,-125.9]],[[-570.4,-125.9],[-570.3,-120.75]]]){const l=fronte(a,b,8.1);spes([[-.05,-1.2],[-.05,12.3],[l+.05,12.3],[l+.05,-1.2]],.1,'matO',0,0,0);B(l/2,.2,l+.2,.4,.25,'cotto',12.1);if(l>3){quadro(l/2,1.2,.12,3.2,4,'matC','matO');quadro(l/2,6,.12,3.2,5,'matC','matO')}}
// tamburo
{const R=dm1([[-5646,-1412],[-5556,-1417],[-5500,-1366],[-5494,-1286],[-5548,-1225],[-5629,-1220],[-5692,-1273],[-5697,-1353]]);lati4(R,(a,b,i)=>{const l=fronte(a,b,8.1),c=l/2;spes([[-.05,11],[-.05,20.3],[l+.05,20.3],[l+.05,11]],.08,'orO',0,0,0);apre(c,14.9,.1,2.7,2.5,1.35,'orM');apre(c,15,.13,2.3,2.2,1.15,'pioS');for(const d of[-.4,.4])B(c+d,.15,.06,.05,1.9,'iron',15);B(c,.2,l+.3,.4,.35,'orO',18.7);dent(0,l,19.1,.35,.6,'orM');B(c,.45,l+.7,.95,.22,'orM',19.4);B(c,.55,l+.95,1.2,.2,'dark',19.62)})}fine()}
{const o=torre([[-558.8,-147.4],[-555.8,-147.6],[-555.6,-144.6],[-558.6,-144.4]],22,8.1,'orA'in mt?'orA':'baD',1612,L=>{const c=L/2;apre(c,18.6,.08,1.3,2.5,.65,'orM');apre(c,18.7,.11,.95,2.2,.47,'dark');B(c,.15,L+.3,.45,.25,'orM',17.9);B(c,.2,L+.4,.6,.25,'orM',21.7)});const y=o[2]+22;CY(0,0,1.5,.5,y,'baD');ad(new T.ConeGeometry(1.6,3,8),'pioS',0,y+2,0);croce(0,y+3.5,0,1);fine()}

// ======== SANT'APOLLONIA: facciata neoclassica del 1834
antica([255.6,467.3],[257.8,481],6.7,11.5,4,1190,1834);
g=nasce(256.7,474.1,1834);{const L=fronte([255.6,467.3],[257.8,481],6.7),c=L/2,A='apA',C='apC';spes([[0,-1.2],[0,13.1],[L,13.1],[L,-1.2]],1.2,A,0,0,-1.2);zocc(L,1.2,.12,.12,.36,1.5,'stone',-1.2);zocc(L,1.2,.1,.06,.3,.5,C,.3);
for(const e of[-1,1]){for(const d of[2.75,c-.55])lesena(c+e*d,.95,.75,10,.04,C);quadro(c+e*(c/2+1.1),1.6,.03,2.4,8.2,C,A,.06)}
B(c,.14,L+.1,.46,.4,C,10.75);B(c,.08,L,.34,.8,A,11.15);dent(0,L,11.95,.3,.36,C);B(c,.35,L+.6,.95,.2,C,12.13);B(c,.42,L+.85,1.2,.18,C,12.33);tim(c,12.51,L-.2,3,-.7,.75,A);spio(c,L+.8,12.45,3.3,1.55,-.6,C,.28);for(const e of[-1,1])for(let k=1;k<18;k++){const u=k/18;B(c+e*u*(L/2-.5),.3,.18,.2,.18,C,15.3-u*3.05)}croce(c,16,-.2,1.3);
quadro(c,6.9,.05,3.3,2,C,A);spes([[c-.85,7.9],[c,8.45],[c+.85,7.9],[c,7.35]],.08,C,0,0,.07);spes([[c-.5,7.9],[c,8.2],[c+.5,7.9],[c,7.6]],.08,'baD',0,0,.1);
RQ(c,-.1,.06,2.7,4.7,0,C);porta(c,0,.12,1.7,3.9);for(const e of[-1,1])B(c+e*1.1,.2,.36,.34,4.2,C,0);B(c,.24,2.9,.45,.35,C,4.2);B(c,.35,3.4,.7,.16,C,4.55);spes(semi(c,3.55,2.05,1.78,.68,Math.PI-.68,12),.6,C,0,0,0);spes(semi(c,3.55,1.8,.1,.7,Math.PI-.7,12).slice(0,13),.2,A,0,0,.02);for(let k=0;k<2;k++)B(c,.65-.2*k,2.8-.4*k,1-.4*k,.14,'stone',-.25+k*.13);fine()}

// ======== SANTA PAOLA: mattoni, archi ciechi e finestre alte, inizio del Quattrocento
g=nasce(278,752,1416);{const R=dm1([[2639,7444],[2840,7447],[2931,7449],[2933,7600],[2643,7600]]);mura(R,12,6.6,'matC');
const mens=(x0,x1,y,z)=>{const n=Math.round((x1-x0)/.62);for(let k=0;k<n;k++)spes(semi(x0+(k+.5)*(x1-x0)/n,y,.29,.15,0,Math.PI,6),.14,'cotto',0,0,z);B((x0+x1)/2,z+.1,x1-x0,.26,.16,'cotto',y+.32)},
cieco=(x,w,y,z)=>{spes(semi(x,y,w/2,w/2-.28,0,Math.PI,12),.16,'cotto',0,0,z);for(const e of[-1,1])B(x+e*(w/2-.14),z+.08,.28,.16,y+.4,'matO',-.4)},
alta=(x,y,w,h,z)=>{apre(x,y-.15,z,w+.6,h+.45,w/2+.3,'cotto');apre(x,y,z+.03,w,h,w/2,'dark')};
{const L=fronte([264.1,744.4],[264.3,760.5],6.6),c=L/2,H=12,T1=17.2;spes([[0,-1.2],[0,H],[c,T1],[L,H],[L,-1.2]],.6,'matC',0,0,-.5);for(const e of[-1,1]){B(c+e*(c-.6),.3,1.4,.7,13.8,'matC',-.8);for(let k=0;k<3;k++)B(c+e*(c-.6),.3,1.6+k*.22,.9+k*.22,.22,'cotto',12.6+k*.22);B(c+e*3,.22,.9,.5,14.3,'matC',-.8);for(let k=0;k<11;k++){const u=(k+.5)/11;spes(semi(c+e*u*(c-1),T1-1.35-u*(T1-H)*.87,.3,.16,0,Math.PI,6),.2,'cotto',0,0,.1)}spes([[c,T1-.05],[c+e*(c+.3),H-.1],[c+e*(c+.3),H+.18],[c,T1+.24]],1.4,'coppo',0,0,-.8);cieco(c+e*5.2,3,9.6,.1);alta(c+e*5.2,3.6,.7,4.6,.12)}
spes(semi(c,11.4,1.5,1.1,0,GI,28),.16,'cotto',0,0,.1);tondo(c,11.4,.13,1.12,'dark');apre(c,-.1,.12,3.1,5.4,1.55,'cotto');apre(c,-.05,.15,2.5,4.9,1.25,'matO');porta(c,0,.18,1.8,3.4)}
{const L=fronte([264.3,760.2],[293.3,760],6.6);for(const x of[.5,10,19.6,28.6]){B(x,.3,1.1,.7,12.5,'matC',-.8);B(x,.32,1.3,.8,.3,'cotto',11.6)}for(const x of[5.2,14.8,24.1])B(x,.14,.6,.32,12,'matC',-.8);mens(1,L-1,11,.06);B(L/2,.3,L+.4,.8,.2,'coppo',11.95);[2.9,7.6,12.4,17.2,21.9,26.4].forEach((x,k)=>{cieco(x,3.7,8.4,.07);if(k%3!==1)alta(x,3.4,.7,5,.1);else if(k===4){apre(x,-.1,.1,1.5,2.7,.75,'cotto');apre(x,-.1,.13,1.15,2.4,.57,'dark')}})}
// cappella bassa sull'angolo
{const Q=[[265.4,760.2],[271.6,760.2],[271.6,764.6],[265.4,764.6]];mura(Q,5.3,6.6,'matO');lati4(Q,(a,b)=>{const L=fronte(a,b,6.6);if(Math.abs((a[1]+b[1])/2-760.2)<.1)return;mens(.1,L-.1,4.75,.06);B(L/2,.25,L+.7,.7,.16,'coppo',5.25);if(L>5){spes(semi(L/2,3,.72,.38,0,GI,22),.12,'stone',0,0,.06);tondo(L/2,3,.09,.4,'dark')}});FR=null;const y=6.6-g.position.y+5.35;ad(new T.ConeGeometry(3.9,1.1,4).rotateY(Math.PI/4),'coppo',268.5-278,y+.55,762.4-752,0,[1.12,1,.82]);griglia([[[265.4,760.2],[271.6,760.2],[271.6,764.6],[265.4,764.6]]],5.3,1416,{})}fine()}

