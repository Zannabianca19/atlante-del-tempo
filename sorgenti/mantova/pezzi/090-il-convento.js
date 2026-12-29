// ---- il convento: chiostro ad archi, ala alta con le nicchie a coppie, pozzo
g=nasce(495,901.7,1450);{const G0=g;
const arcata=(L,x0,x1,n,r,ys,yt,m)=>{const p=(x1-x0)/n,P=[[x0,yt],[x0,ys]];for(let i=0;i<n;i++){const c=x0+(i+.5)*p;for(let k=0;k<=12;k++){const t=Math.PI*(1-k/12);P.push([c+Math.cos(t)*r,ys+Math.sin(t)*r])}}P.push([x1,ys],[x1,yt]);spes(P,.45,m,0,0,-.45);return p};
const mondo=(x,z)=>[FR[0]+x*Math.cos(FR[2])+z*Math.sin(FR[2]),FR[1]-x*Math.sin(FR[2])+z*Math.cos(FR[2])];
const ostacolo=(x0,x1,z0,z1)=>griglia([[mondo(x0,z0),mondo(x1,z0),mondo(x1,z1),mondo(x0,z1)]],.9,1450,{});
for(const[a,b]of[[[486.8,886.6],[510.3,893.3]],[[479.8,910.4],[486.8,886.6]],[[503.6,916.9],[479.8,910.4]]]){const L=lato0(a,b),n=6,r=1.64,ys=2.72,p=arcata(L,0,L,n,r,ys,6.3,'matG');
for(let i=0;i<n;i++){const x=(i+.5)*p;spes(semi(x,ys,r+.3,r,0,Math.PI,12),.06,'cotto',0,0,0);spes(semi(x,ys,r+.05,r-.03,0,Math.PI,12),.5,'iBianco',0,0,-.44);if(i!==2){B(x,-.22,p,.42,.85,'matG',-.1);B(x,-.22,p,.52,.1,'stone',.75);ostacolo(x-p/2,x+p/2,-.45,0)}}
for(let i=0;i<=n;i++){const x=Math.min(L-.22,Math.max(.22,i*p));B(x,-.22,.5,.5,.2,'iBianco',.8);CY(x,-.22,.15,1.4,.98,'iBianco');B(x,-.22,.36,.36,.14,'iBianco',2.32);B(x,-.22,.5,.5,.24,'iBianco',2.46)}
B(L/2,.06,L,.16,.14,'cotto',5.55);B(L/2,.1,L,.26,.14,'cotto',5.95);for(let k=0;k<L/.4;k++)B((k+.5)*.4,.1,.18,.18,.14,'cotto',5.8)}
// ala verso est: archi su pilastri, sopra nicchie a coppie con le finestrelle
const L=lato0([512.5,885.4],[502.6,920.3]),x0=8.2,x1=32.7,Y=11.4,r=1.78,ys=4.5,ap=(c,r,y)=>{const P=[];for(let k=0;k<=10;k++){const t=k*Math.PI/10;P.push([c+Math.cos(t)*r,y+Math.sin(t)*r])}return P};
spes([[0,-.3],[0,Y],[x0,Y],[x0,-.3],[7.95,-.3],[7.95,2.8],...ap(6.6,1.35,2.8),[5.25,2.8],[5.25,-.3]],.45,'matG',0,0,-.45);spes([[x1,-.3],[x1,Y],[L,Y],[L,-.3],[36.05,-.3],[36.05,2.8],...ap(34.6,1.35,2.8),[33.25,2.8],[33.25,-.3]],.45,'matG',0,0,-.45);
const p=arcata(L,x0,x1,6,r,ys,Y,'iLatte');
for(let i=0;i<6;i++){const x=x0+(i+.5)*p;spes(semi(x,ys,r+.34,r,0,Math.PI,14),.12,'iBianco',0,0,0);spes(semi(x,ys,r+.42,r+.34,0,Math.PI,14),.09,'cotto',0,0,0);if(i!==2){B(x,-.2,p,.5,1.15,'matG',-.1);B(x,-.2,p,.6,.1,'stone',1.05);ostacolo(x-p/2,x+p/2,-.45,.05)}
for(const e of[-1,1]){const c=x+e*.92;spes(semi(c,9.45,.82,.68,0,Math.PI,9),.09,'iBianco',0,0,0);ad(new T.CircleGeometry(.68,14,0,Math.PI),'iPagl',c,9.45,.02);for(const d of[-1,1])B(c+d*.75,.05,.14,.12,1.65,'iBianco',7.8);B(c,.06,1.7,.14,.1,'cotto',9.38);RQ(c,8.05,.03,.72,1.05,0,'cotto');RQ(c,8.12,.05,.52,.9,0,'dark');B(c,.07,.95,.16,.09,'iBianco',9.12);tim(c,9.2,.9,.22,.02,.1,'iBianco')}}
for(let i=0;i<=6;i++){const x=x0+i*p,s=i===0?.25:i===6?-.25:0;B(x+s,-.18,.58,.62,1.35,'matG',-.1);B(x+s,-.2,.46,.5,3.05,'cotto',1.2);B(x+s,-.2,.6,.64,.3,'iBianco',4.2);B(x+s,.04,.5,.12,2.9,'iBianco',7.7)}
const M0=(x0+x1)/2,W=x1-x0;B(M0,.06,W,.16,.28,'cotto',6.62);RQ(M0,6.95,.02,W,.4,0,'iPagl');for(let k=0;k<30;k++)ad(new T.CircleGeometry(.12,8),'iRosaB',x0+(k+.5)*W/30,7.15,.04);B(M0,.08,W,.2,.2,'cotto',7.42);B(M0,.08,W,.2,.14,'iBianco',10.6);B(L/2,.16,L,.36,.24,'cotto',11.1);
// facciata del convento verso il prato: mattoni, poche finestre, porta d'ingresso al chiostro
const pf=(a,b,hh,porta)=>{const L=lato0(a,b);spes([[0,-.4],[0,hh],[L,hh],[L,-.4],...(porta?[[3.6,-.4],[3.6,2.75],[1.4,2.75],[1.4,-.4]]:[])],.16,'matV',0,0,.02);B(L/2,.2,L,.4,.18,'cotto',hh-.25);B(L/2,.14,L,.3,.16,'cotto',hh-.55);for(let k=0;k<L/.42;k++)B((k+.5)*.42,.24,.18,.2,.16,'cotto',hh-.42);return L};
const fin=(x,y,w,h)=>{apre(x,y-.12,.2,w+.3,h+.3,w/2+.1,'cotto');apre(x,y,.22,w,h,w/2,'dark');B(x,.26,w+.35,.14,.1,'stone',y-.12)};
{pf([484.6,880.8],[477.2,878.8],11.4,1);B(2.5,.1,2.5,.24,.22,'stone',2.75);for(const e of[1.3,3.7])B(e,.1,.2,.24,2.85,'stone',-.1);fin(5.2,5.6,.6,1.2);fin(2.5,7.9,.5,1.1);B(2.5,-6.9,.02,.02,.02,'dark',0)}
{const L=pf([477.2,878.8],[464.7,922.9],11.4);for(let k=0;k<9;k++){const x=(k+.5)*L/9;if(k%4!==1)fin(x,1.7,.8,1.5);fin(x,6.1,.8,1.6)}const x=5.5*L/9*1.02;apre(1.5*L/9,-.1,.2,2.1,3.2,1.05,'stone');apre(1.5*L/9,-.1,.23,1.6,2.9,.8,'wood')}
// cappella con la lanterna bianca e il tetto a coppi
FR=null;{const x=518.6-g.position.x,z=889.2-g.position.z,y=20.4-g.position.y;CY(x,z,1.95,1.1,y,'iBianco');CY(x,z,2.15,.16,y+1.05,'cotto');CY(x,z,1.15,2,y+1.2,'iBianco');for(let k=0;k<8;k++){const t=k*Math.PI/4;AR(x+Math.sin(t)*1.17,y+1.5,z+Math.cos(t)*1.17,.45,1.3,t,'dark')}CY(x,z,1.35,.16,y+3.15,'cotto');ad(new T.ConeGeometry(1.4,.65,16),'coppo',x,y+3.62,z)}
// pozzo con l'arco di ferro
{const x=495.05-g.position.x,z=901.75-g.position.z,y=6.5-g.position.y;B(x,z,2.3,2.3,.12,'stone',y);CY(x,z,.78,.95,y+.1,'stone');CY(x,z,.9,.16,y+1,'iTort');CY(x,z,.6,.02,y+1.17,'dark');for(let k=0;k<8;k++){const t=k*Math.PI/4;ad(new T.SphereGeometry(.17,7,5),'iTort',x+Math.sin(t)*.8,y+.85,z+Math.cos(t)*.8)}for(const t of[0,Math.PI/2])ad(new T.TorusGeometry(.62,.025,5,20,Math.PI).scale(1,2,1),'iron',x,y+1.25,z,t);for(const t of[0,Math.PI/2])for(const e of[-1,1])CY(x+Math.cos(t)*.62*e,z+Math.sin(t)*.62*e,.025,.3,y+1,'iron');CY(x,z,.12,.22,y+1.75,'iron');
griglia([[[494.1,900.8],[496,900.8],[496,902.7],[494.1,902.7]]],.9,1450,{})}
G0.userData.case=1;S.add(G0);minori.push(G0)}
// prato del chiostro a quattro aiuole, sagrato con l'erba tra i ciottoli e vialetto di mattoni
{const Z=(p,q)=>[486.8+.9617*p-.2822*q,886.6+.2742*p+.9594*q],F=(x,z)=>[489-.2375*x-.9714*z,862.8+.9714*x-.2375*z],pez=(l,c,n)=>{const m=lay(new T.MeshLambertMaterial({map:cv(256,256,(q,w)=>{q.fillStyle=c;q.fillRect(0,0,w,w);for(let i=0;i<5200;i++){q.fillStyle=i%2?'#ffffff':'#2c3014';q.globalAlpha=.05+hsh(i,n,3)*.11;const s=1+hsh(i,n,4)*2.6;q.fillRect(hsh(i,n,1)*w,hsh(i,n,2)*w,s,s)}q.globalAlpha=1})}),n);m.map.wrapS=m.map.wrapT=T.RepeatWrapping;inOggi(piano(l.map(r=>[r]),5,m,.3));m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'te';m.needsUpdate=true};
pez([[Z(0,0),Z(24.4,0),Z(24.4,24.7),Z(0,24.7)]],'#99917f',11);const ai=(sx,sz)=>[[1,1],[8.4,1],[10.9,3.2],[11.3,7.7],[9.6,9.2],[8.2,11],[3.2,11.2],[1,8.6]].map(([p,q])=>Z(sx?24.4-p:p,sz?24.7-q:q)),to=[];for(let k=0;k<16;k++)to.push([495.05+Math.cos(k*Math.PI/8)*2.7,901.75+Math.sin(k*Math.PI/8)*2.7]);pez([ai(0,0),ai(1,0),ai(0,1),ai(1,1),to],'#74994a',12);
pez([[F(.5,1.3),F(18.4,1.3),F(18.4,9),F(26,9.5),F(27,33),F(.5,33)]],'#a3a472',11);pez([[F(-9,1),F(.3,1),F(.3,33),F(-7,33)]],'#74994a',12);pez([[F(9.6,2.6),F(12.1,2.6),F(13.2,12),F(17.5,33),F(15,33),F(10.8,12)]],'#a87c66',13)}
g=nasce(470,870,1950);{lato0([489,862.8],[484.6,880.8]);for(let k=0;k<7;k++)ad(new T.CylinderGeometry(.16,.18,3.9,7).rotateX(Math.PI/2),'palP',.4+Math.sin(k*2)*.06,.14,4+k*4.1);for(const[x,z]of[[21.6,9.6],[25,9.8]]){B(x,z,.9,.9,.45,'stone',0);for(let k=0;k<5;k++)ad(new T.SphereGeometry(.24,7,5),k%2?'tRossa':'bosso',x+Math.sin(k*1.3)*.22,.62,z+Math.cos(k*1.3)*.22)}FR=null}g.userData.case=1;S.add(g);minori.push(g);FR=null}
// ---- piazza Virgiliana: monumento e museo diocesano guardando foto libere, viali e prati dalla foto aerea, anfiteatro (1821-1919) da cartoline d'epoca
for(const[n,c]of[['marV','#e4e0d6'],['marO','#c9c3b5'],['brV','#343a36'],['dioc','#d9cdb0'],['diocB','#e6dcc4'],['diocS','#a99c80'],['acqV','#a9c4be'],['cedV','#58735f'],['cedS','#46604a'],['ghiV','#d8b39d']])nuovo(n,c,n==='dioc'||n==='marV'?1:0);
nuovo('gradV','#cfc6b2');mt.gradV.side=2;nuovo('copV','#b0603f');mt.copV.side=2;
mt.scrV=new T.MeshLambertMaterial({map:cv(256,384,(q,w,h)=>{q.fillStyle='#e9e5dc';q.fillRect(0,0,w,h);q.fillStyle='#5b564c';q.textAlign='center';q.font='20px Georgia,serif';q.fillText('A',w/2,120);q.font='46px Georgia,serif';q.fillText('VIRGILIO',w/2,176);q.font='20px Georgia,serif';q.fillText('LA',w/2,214);q.fillText('PATRIA',w/2,242)})});
mt.stelV=new T.MeshLambertMaterial({map:cv(128,96,(q,w,h)=>{q.fillStyle='#dedacf';q.fillRect(0,0,w,h);q.fillStyle='#8d887b';q.fillRect(10,10,w-20,h-20);q.save();q.translate(w/2,h/2);q.fillStyle='#e6e2d8';for(let k=0;k<8;k++){q.rotate(Math.PI/4);q.beginPath();q.ellipse(0,-22,7,20,0,0,7);q.fill()}q.beginPath();q.arc(0,0,9,0,7);q.fill();q.restore()})});mt.stelV.map.wrapS=T.RepeatWrapping;
mt.gratV=new T.MeshLambertMaterial({map:cv(96,224,(q,w,h)=>{q.fillStyle='#3a4147';q.fillRect(0,0,w,h);q.fillStyle='#c9c5b8';for(const x of[2,45,88])q.fillRect(x,0,6,h);q.fillRect(0,70,w,5);q.strokeStyle='#1d1c1e';q.lineWidth=3;for(let k=-10;k<16;k++){q.beginPath();q.moveTo(0,k*24);q.lineTo(w,k*24+w*1.25);q.moveTo(w,k*24);q.lineTo(0,k*24+w*1.25);q.stroke()}})});
mt.vetV=new T.MeshLambertMaterial({map:cv(96,208,(q,w,h)=>{const a=q.createLinearGradient(0,0,w,h);a.addColorStop(0,'#8fb3cf');a.addColorStop(1,'#5f7f98');q.fillStyle=a;q.fillRect(0,0,w,h);q.fillStyle='#e8e4d8';q.fillRect(0,0,6,h);q.fillRect(w-6,0,6,h);q.fillRect(w/2-4,0,8,h);q.fillRect(0,0,w,6);q.fillRect(0,64,w,6);q.fillRect(0,h-6,w,6)})});
mt.targV=new T.MeshLambertMaterial({map:cv(256,96,(q,w,h)=>{q.fillStyle='#efeae0';q.fillRect(0,0,w,h);q.fillStyle='#8a3f35';q.textAlign='center';q.font='22px Georgia,serif';q.fillText('CASA DELLO STUDENTE',w/2,30);q.fillText('B. CONTARDO FERRINI',w/2,56);q.fillText('MUSEO DIOCESANO',w/2,82)})});
// immagini su superfici piane (finestre, grate, scritte): raccolte e messe insieme, con la figura intera su ogni riquadro
let QV={};const quadV=(m,x,y,z,w,h,ry=0,n=1)=>{const c=Math.cos(FR[2]),s=Math.sin(FR[2]),q=QV[m]=QV[m]||{p:[],n:[],u:[]},P=(a,b,u,v)=>{const X=x+a*Math.cos(ry),Z=z-a*Math.sin(ry);q.p.push(FR[0]+X*c+Z*s-g.position.x,y+b+(FR[3]||0),FR[1]-X*s+Z*c-g.position.z);q.n.push(Math.sin(ry+FR[2]),0,Math.cos(ry+FR[2]));q.u.push(u,v)},A=[-w/2,0,0,0],B1=[w/2,0,n,0],C1=[w/2,h,n,1],D1=[-w/2,h,0,1];for(const k of[A,B1,C1,A,C1,D1])P(...k)},
chiudiV=()=>{for(const m in QV){const q=QV[m],G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(q.p,3));G.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));G.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));const o=new T.Group(),e=new T.Mesh(G,mt[m]);e.receiveShadow=true;o.add(e);g.add(o)}QV={}};
strada(52.8,-528.5,[
[[72.4,-547.9],[33.2,-509.2],19.2,1190,[{w:55.1,c:'dioc',p:'pBruna',f:[]}]]]);
// viali rosa, prati e sottobosco: contorni ricalcati sulla foto aerea
const VIALI=[[128.3,-757.3],[121.7,-757],[101,-782],[96.5,-779],[116.7,-756],[121.5,-744],[121.7,-733.3],[96.7,-710],[70,-688.3],[55,-694.5],[50,-693.5],[53.3,-683.3],[46.7,-666.7],[26.7,-641.7],[25,-635.5],[11.7,-635],[13.3,-630],[30,-625],[31.7,-615],[41.7,-608.3],[53.3,-605],[60,-608.3],[90,-635],[98.3,-638.3],[105,-620],[116.7,-614],[120,-619],[108,-645],[130,-676.7],[153.3,-698.3],[163.3,-699],[175,-696.7],[185,-690],[188,-695],[176,-716.7],[173.3,-728.3],[179,-733.3],[178.5,-746.7],[163,-759.5],[148.3,-750.7],[143.3,-754],[130,-759.3]],
PRATO1=[[76.7,-681.7],[96.7,-703.3],[118.3,-723.3],[120.7,-730],[126.7,-731.3],[131.7,-727.3],[133.3,-720],[138.3,-711.7],[145,-709.3],[150.7,-707.3],[151.3,-701.7],[145,-696.7],[123.3,-676],[101.7,-655],[95,-654.3],[86.7,-659.3],[79.3,-668.3],[76,-676]],
PRATO2=[[26.7,-631.7],[33,-629.8],[41.7,-631.7],[63.3,-650],[71.7,-660],[70,-665],[63.3,-671.7],[58.3,-670],[27,-637]],PRATO3=[[46.7,-613.3],[48.3,-607.8],[55,-608.3],[89,-638.5],[90,-643.3],[81.7,-651],[76.7,-650],[51.7,-626.7],[47.3,-620]],
AIUOLA=[[[125.5,-748],[129,-751],[133,-751.2],[138,-748.5],[148,-738],[142,-732],[136.5,-732.5],[127.5,-740]],[[173.3,-708],[170.5,-705],[165.5,-704.6],[160.5,-708],[153.5,-715],[153,-720.5],[158.8,-726],[171.5,-714]]],
RADURA=[[0,-608],[5,-598],[18,-597],[22,-582],[-7,-583],[1.7,-593]];
{const pez=(l,c,n,scuro=.11)=>{const m=lay(new T.MeshLambertMaterial({map:cv(256,256,(q,w)=>{q.fillStyle=c;q.fillRect(0,0,w,w);for(let i=0;i<5200;i++){q.fillStyle=i%2?'#ffffff':'#2c3014';q.globalAlpha=.04+hsh(i,n,3)*scuro;const s=1+hsh(i,n,4)*2.6;q.fillRect(hsh(i,n,1)*w,hsh(i,n,2)*w,s,s)}q.globalAlpha=1})}),n);m.map.wrapS=m.map.wrapT=T.RepeatWrapping;inOggi(piano(l.map(r=>[r]),5,m,.3));m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'te';m.needsUpdate=true};
pez([[[49,-552],[30,-549],[10,-553],[-4,-558],[-16,-567],[-24,-578],[-29.5,-594],[-30,-611],[-27.5,-624],[-20,-641],[-11.8,-655],[-16,-667],[-10,-677],[-2,-670],[33,-706],[99,-780],[88,-795],[115,-822],[137,-832],[212,-778],[255,-745],[244,-737],[186,-694],[180,-688],[118,-619],[108,-611],[75,-573],[62,-562]]],'#65783f',11);
pez([VIALI,RADURA],'#bf9f8c',12,.08);pez([PRATO1,PRATO2,PRATO3,...AIUOLA],'#638a42',13)}
// ---- monumento a Virgilio (Luca Beltrami, Emilio Quadrelli, Giuseppe Menozzi, 1927)
g=nasce(162.8,-741,1927);{const a=[155.1,-748.9],b=[170.5,-733.1],L=lato0(a,b),c=L/2,m='marV',
mondo=(x,z)=>[FR[0]+x*Math.cos(FR[2])+z*Math.sin(FR[2]),FR[1]-x*Math.sin(FR[2])+z*Math.cos(FR[2])],ost=(x0,x1,z0,z1,h)=>griglia([[mondo(x0,z0),mondo(x1,z0),mondo(x1,z1),mondo(x0,z1)]],h,1927,{}),
asta=(p,q,r,mm,r2=r)=>{const u=new T.Vector3(...p),v=new T.Vector3(...q),d=v.clone().sub(u),G=new T.CylinderGeometry(r2,r,d.length(),9);G.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())));const k=u.add(v).multiplyScalar(.5);ad(G,mm,k.x,k.y,k.z)},
stelle=(x0,x1,z,y,ry=0)=>quadV('stelV',(x0+x1)/2,y,z,x1-x0,.86,ry,Math.max(1,Math.round((x1-x0)/1.05))),
veste=(x,z,y,h,mm,s=1)=>{const k=h/5,P=[[.98,0],[.92,.5],[.8,1.5],[.74,2.4],[.78,3.1],[.82,3.7],[.62,4.02],[.25,4.2],[.2,4.4]].map(p=>new T.Vector2(p[0]*k*s,p[1]*k));ad(new T.LatheGeometry(P,18),mm,x,y,z,0,[1,1,.74]);for(let i=0;i<13;i++){const t=i*Math.PI*2/13,r=.9*k*s;asta([x+Math.sin(t)*r,y+.02,z+Math.cos(t)*r*.76],[x+Math.sin(t+.12)*r*.8,y+3.1*k,z+Math.cos(t+.12)*r*.6],.1*k,mm,.05*k)}ad(new T.SphereGeometry(.34*k,14,11),mm,x,y+4.66*k,z+.05*k,0,[.88,1.12,1])};
B(c,-5.1,L+.4,10.9,.42,m,-.12);B(c,.42,L-7.6,.75,.2,'marO',-.05);B(c,.1,L-8,.5,.36,m,.05);for(let k=0;k<3;k++)B(c,-3.4-k*.5,L-8.8,6.6-k,.17,k%2?m:'marO',.3+k*.17);
// recinto: parapetti a stelle, pilastrini e cancellata bassa
const par=(x0,x1,z,h0)=>{const w=x1-x0;B(x0+w/2,z,w,.42,h0,m,.25);stelle(x0+.1,x1-.1,z+.215,h0+.25);stelle(x0+.1,x1-.1,z-.215,h0+.25,Math.PI);B(x0+w/2,z,w-.1,.4,.86,m,h0+.25);B(x0+w/2,z,w+.05,.54,.16,'marO',h0+1.1)},pil=(x,z,h)=>{B(x,z,.72,.72,h,m,.2);B(x,z,.9,.9,.16,'marO',h+.12);B(x,z,.6,.6,.2,m,h+.28)};
for(const e of[-1,1]){const x0=e<0?.4:L-4.4,x1=e<0?4.4:L-.4;par(x0,x1,-.2,1.25);pil(e<0?.4:L-.4,-.2,2.75);pil(e<0?4.4:L-4.4,-.2,2.75);
const X=e<0?.4:L-.4;B(X,-5.1,.42,9.6,2.1,m,.25);B(X,-5.1,.54,9.7,.16,'marO',2.35);pil(X,-10,2.5)}
par(.6,L-.6,-10,1.25);for(let k=1;k<6;k++)pil(.4+(L-.8)*k/6,-10,2.45);
{const x0=4.8,x1=L-4.8,n=Math.round((x1-x0)/.2);for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n;B(x,.05,k%8?.03:.07,.03,1.15,'iron',.38);if(k%8===0)ad(new T.SphereGeometry(.06,6,5),'iron',x,1.58,.05)}for(const y of[.5,.82,1.3])B(c,.05,x1-x0,.04,.04,'iron',y)}
// piedistallo
const Z=-6,Y=.8,ST=(w,h,y,mm=m,d=w)=>B(c,Z,w,d,h,mm,Y+y);ST(4.7,.35,0,'marO');ST(4.1,.5,.35);ST(3.8,1.3,.85);ST(4,.16,2.15,'marO');ST(3.5,.3,2.31);ST(2.75,4.6,2.6);
for(const e of[-1,1]){B(c+e*1.17,Z+1.39,.42,.1,4.1,m,Y+2.75);B(c+e*1.17,Z+1.4,.54,.14,.18,'marO',Y+2.62);B(c+e*1.17,Z+1.4,.54,.14,.2,'marO',Y+6.7);for(let k=-1;k<2;k++)B(c+e*1.17+k*.12,Z+1.45,.03,.03,3.7,'marO',Y+2.9);ad(new T.BoxGeometry(.34,.75,.5),'marO',c+e*1.6,Y+2.7,Z+1.45)}
quadV('scrV',c,Y+3.2,Z+1.4,1.8,2.7);ad(new T.TorusGeometry(.62,.1,6,16,Math.PI).rotateZ(Math.PI),'marO',c,Y+6.62,Z+1.4);for(const e of[-1,0,1])ad(new T.SphereGeometry(.13,8,6),'marO',c+e*.62,Y+(e?6.62:6.02),Z+1.45);
ad(new T.SphereGeometry(.42,12,8),'brV',c,Y+1.75,Z+1.9,0,[1.35,.95,.3]);for(const e of[-1,1])ad(new T.TorusGeometry(.2,.06,6,12),'brV',c+e*.55,Y+1.75,Z+1.95);
ST(3.05,.2,7.2,'marO');ST(2.8,.32,7.4);ST(3.35,.2,7.72,'marO');ST(3.55,.12,7.92);ST(2.4,1.15,8.04);ST(2.6,.14,9.19,'marO');ST(2.05,.5,9.33);
// la statua di bronzo, con il braccio destro levato
{const y=Y+9.83,X=c;B(X,Z,1.75,1.6,.16,'brV',y-.02);veste(X,Z,y+.12,4.75,'brV');const s=y+3.72;asta([X-.55,s,Z],[X-1.15,s+.02,Z+.35],.24,'brV',.17);asta([X-1.15,s+.02,Z+.35],[X-1.62,s+.78,Z+.5],.16,'brV',.1);ad(new T.SphereGeometry(.14,8,6),'brV',X-1.68,s+.92,Z+.52,0,[.8,1.3,.5]);for(let k=0;k<3;k++)asta([X-1.7-k*.05+.05,s+1,Z+.52],[X-1.8+k*.09,s+1.24,Z+.55],.035,'brV');
asta([X+.6,s-.05,Z],[X+.78,s-.95,Z+.3],.24,'brV',.18);asta([X+.78,s-.95,Z+.3],[X+.12,s-.72,Z+.72],.17,'brV',.12);asta([X-.6,s+.12,Z+.3],[X+.75,s-1.1,Z+.6],.15,'brV',.24);asta([X+.72,s-.9,Z+.45],[X+.62,y+.7,Z+.62],.17,'brV',.12);asta([X-.5,s+.2,Z-.2],[X+.55,s+.12,Z-.15],.22,'brV');ad(new T.TorusGeometry(.33,.06,6,16).rotateX(Math.PI/2),'brV',X,y+4.68,Z+.04);for(let k=0;k<9;k++){const t=k*Math.PI*2/9;ad(new T.ConeGeometry(.06,.2,5),'brV',X+Math.sin(t)*.33,y+4.78,Z+.04+Math.cos(t)*.33)}}
// i due gruppi di marmo: la poesia pastorale e quella epica
for(const e of[-1,1]){const x=c+e*13.2,z=2.6;B(x,z,2.9,2.9,.3,'marO',-.15);B(x,z,2.6,2.6,.35,m,.15);B(x,z,2.25,2.25,1.9,m,.5);B(x,z,2.65,2.65,.2,'marO',2.4);B(x,z,2.4,2.4,.2,m,2.6);
ad(new T.DodecahedronGeometry(.85,0),'marO',x,3.1,z-.1,e,[1.15,.7,1.05]);veste(x-e*.3,z-.1,2.95,e<0?3.15:2.7,'marO',1.05);veste(x+e*.55,z+.3,2.8,e<0?2.1:2.45,m,1.1);
if(e<0){ad(new T.SphereGeometry(.24,10,7,0,7,0,1.7),'marO',x+.3,5.93,z-.05);ad(new T.BoxGeometry(.07,.28,.5),'marO',x+.3,6.2,z-.1);asta([x+.75,5.3,z],[x+1,4.3,z+.4],.12,m);ad(new T.CylinderGeometry(.5,.5,.1,16).rotateX(Math.PI/2-.2),m,x+.9,3.7,z+.62)}
else{asta([x-.75,4.95,z],[x-.95,4.1,z+.45],.12,m);asta([x-.2,4.3,z+.8],[x+.5,4.5,z+.95],.05,m);ad(new T.SphereGeometry(.32,9,7),m,x-.75,3.15,z+.75,0,[1.4,.8,.8]);ad(new T.SphereGeometry(.16,8,6),m,x-1.15,3.42,z+.85)}
ost(x-1.45,x+1.45,z-1.45,z+1.45,2)}
ost(0,L,-10.4,.35,2);chiudiV();FR=null}g.userData.case=1;S.add(g);minori.push(g);
// ---- le due fontane tonde, le siepi, i tassi potati e i cedri
g=nasce(149,-727,1950);{const X=x=>x-g.position.x,Z=z=>z-g.position.z,yy=(x,z)=>HT(x,z)-g.position.y,siepe=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;B(X(x),Z(z),l,1,.85,'siepP',yy(x,z)-.05,Math.atan2(p[1]-q[1],q[0]-p[0]))};
for(const[x,z]of[[133,-744.6],[166.8,-711]]){const y=yy(x,z);ad(new T.TorusGeometry(4.65,.2,6,40).rotateX(Math.PI/2),'stone',X(x),y+.5,Z(z));ad(new T.CylinderGeometry(4.75,4.85,.55,40,1,true),'stone',X(x),y+.22,Z(z));CY(X(x),Z(z),4.5,.02,y+.4,'acqV');CY(X(x),Z(z),.5,.35,y+.35,'stone');
for(let k=0;k<9;k++){const t=k*Math.PI/4,r=k<8?.55:0,h=k<8?1.5:2.6;ad(new T.ConeGeometry(.07,h,6),'iBianco',X(x)+Math.sin(t)*r,y+.45+h/2,Z(z)+Math.cos(t)*r)}for(const r of[1.1,2.1])ad(new T.TorusGeometry(r,.03,4,28).rotateX(Math.PI/2),'iBianco',X(x),y+.43,Z(z));
const R=[];for(let k=0;k<16;k++)R.push([x+Math.cos(k*Math.PI/8)*4.8,z+Math.sin(k*Math.PI/8)*4.8]);griglia([R],.6,1950,{})}
for(const[p,q]of[[[138.5,-734.2],[141.5,-734]],[[141.5,-734],[146,-738]],[[155,-719],[155.2,-721.5]],[[155.2,-721.5],[159,-725]]])siepe(p,q);
const fila=(p,q,n)=>{for(let k=0;k<n;k++){const t=n>1?k/(n-1):0,x=p[0]+(q[0]-p[0])*t,z=p[1]+(q[1]-p[1])*t,y=yy(x,z);ad(new T.CylinderGeometry(.62,.85,2.1,12),'siepP',X(x),y+1.05,Z(z));ad(new T.SphereGeometry(.62,12,7,0,7,0,Math.PI/2),'siepP',X(x),y+2.08,Z(z),0,[1,.75,1])}};
fila([30.5,-639],[57,-667],7);fila([60.5,-611],[86.5,-635.5],7);fila([82.5,-685.5],[115.5,-721],4);fila([106,-661.5],[141,-695],4);
// panchine lungo i viali
for(const[x,z,r]of[[90,-703,-.76],[106,-717.5,-.76],[118,-668,2.38],[136,-685,2.38],[44,-662,-.76],[73,-620,2.38],[6,-590,1.57],[14,-585,3.14]]){const y=yy(x,z),c=Math.cos(r),s=Math.sin(r);B(X(x),Z(z),1.8,.42,.06,'pBruna',y+.44,r);B(X(x)-s*.2,Z(z)-c*.2,1.8,.05,.4,'pBruna',y+.52,r);for(const e of[-.7,.7])B(X(x)+c*e,Z(z)-s*e,.07,.4,.46,'iron',y,r)}
FR=null}g.userData.case=1;S.add(g);minori.push(g);
const CEDRI=[[142,-767,1],[128,-771,.8],[153,-772,1.05],[172,-764,1],[184,-778,1.15],[187,-752,.95],[187,-736,1.1],[191,-721,.95],[200,-762,1.1],[113,-768,.75]];
minori.virg={liberi:[VIALI,PRATO1,PRATO2,PRATO3,RADURA,...AIUOLA],cedri:CEDRI};
g=nasce(160,-750,1950);CEDRI.forEach(([x,z,s],i)=>{const X=x-g.position.x,Z=z-g.position.z,y=HT(x,z)-g.position.y;CY(X,Z,.32*s,13*s,y,'pBruna');for(let k=0;k<9;k++){const r=(5.6*Math.sqrt(1-Math.pow(k/9.6,2))+.3)*s,q=5;for(let j=0;j<q;j++){const u=hsh(i,k,j),v=hsh(k,j,i+7),t=j*Math.PI*2/q+k*1.1+i+u*.8,d=r*(.3+v*.45);ad(new T.IcosahedronGeometry(1,1),(j+k+i)%3?'cedV':'cedS',X+Math.cos(t)*d,y+(3+k*1.32+u*1.1)*s,Z+Math.sin(t)*d,t,[r*(.42+v*.2),(.5+u*.35)*s,r*(.36+u*.14)])}}ad(new T.IcosahedronGeometry(1,1),'cedV',X,y+15*s,Z,0,[1.5*s,1.1*s,1.3*s]);griglia([[[x-.5,z-.5],[x+.5,z-.5],[x+.5,z+.5],[x-.5,z+.5]]],2,1950,{})});FR=null;g.userData.case=1;S.add(g);minori.push(g);
// ---- prima della facciata: il muro del convento di Sant'Agnese, verosimile
g=nasce(52.8,-528.5,1190);{const L=lato0([72.4,-547.9],[33.2,-509.2]);for(let k=0;k<11;k++){const x=(k+.5)*L/11;if(k!==5){apre(x,1.9,.03,1.05,1.7,.5,'cotto');apre(x,2,.05,.75,1.45,.36,'dark')}apre(x,6.9,.03,1.15,2.1,.55,'cotto');apre(x,7,.05,.8,1.8,.4,'dark')}apre(L/2,-.05,.03,2.9,4,1.4,'cotto');apre(L/2,-.05,.05,2.2,3.6,1.1,'wood');B(L/2,.1,L,.24,.2,'cotto',5.6);B(L/2,.16,L,.36,.3,'cotto',11.7);FR=null}g.userData.case=1;g.userData.f=1795;S.add(g);minori.push(g);
// ---- Museo diocesano: facciata di Paolo Pozzo
g=nasce(52.8,-528.5,1795);{const L=lato0([72.4,-547.9],[33.2,-509.2]),n=13,p=L/n,x=i=>(i+.5)*p,ri=(X,z,w)=>{for(let k=0;k<11;k++)RQ(X,1+k*.46,z,w,.045,0,'diocS')};
for(const[a,b,s]of[[0,1,.14],[12,13,.14],[5,8,.26]])B((a+b)/2*p,s/2,(b-a)*p,s,12.3,'dioc',-.1);
ri(3*p,.02,4*p);ri(10*p,.02,4*p);ri(.5*p,.15,p);ri(12.5*p,.15,p);ri(6.5*p,.27,3*p);B(3.2*p,.16,6.4*p-1,.4,.95,'iBianco',-.2);B(L-3.2*p,.16,6.4*p-1,.4,.95,'iBianco',-.2);for(const e of[-1,1])B(6.5*p+e*(.75*p+.55),.24,1.5*p-1.1,.5,.95,'iBianco',-.2);
B(L/2,.16,L+.1,.4,.2,'diocB',6.02);B(6.5*p,.26,3*p+.1,.5,.2,'diocB',6.02);B(L/2,.1,L,.3,.12,'diocB',6.72);
for(let i=0;i<n;i++){const X=x(i),z=i===0||i===12?.14:i>4&&i<8?.26:0,tr=i===0||i===12;
if(tr){RQ(X,1.7,z+.02,1.6,2.5,0,'diocS');RQ(X,1.76,z+.03,1.48,2.38,0,'diocB')}else if(i!==6){quadV('gratV',X,1.45,z+.03,1.35,2.85)}
if(!tr){const W=i===6?1.15:.72,y0=i===6?4.15:4.32;for(let k=-3;k<4;k++){const a=k*W/3.5,b=k*W/2.05,h=i===6?.95:1;spes([[a-W/7.4,y0],[b-W/4.3,y0+h],[b+W/4.3,y0+h],[a+W/7.4,y0]],.1,'diocB',X,0,z)}}
if(tr||i===5||i===7){B(X,z+.03,1.35,.08,.72,'diocB',5.2);RQ(X,5.28,z+.08,1.12,.55,0,'dioc')}
B(X,z+.05,1.72,.14,3.05,'diocB',6.95);quadV('vetV',X,7.05,z+.14,1.25,2.72);B(X,z+.12,2,.3,.12,'diocB',6.82);if(i===0||i===6||i===12){tim(X,10.12,2.3,.62,z,.32,'diocB');B(X,z+.16,2.3,.36,.12,'diocB',10.02)}else B(X,z+.16,2.1,.36,.16,'diocB',10.05)}
// portone, targa e asta della bandiera
{const X=x(6);RQ(X,.02,.28,2.05,4.1,0,'dark');B(X+.52,.3,.95,.1,3.95,'pBruna',.05);for(const y of[.6,1.5,2.4,3.3])B(X+.52,.36,.7,.04,.06,'dark',y);quadV('targV',X,5.16,.36,2.3,.8);B(X,.6,2.6,.7,.12,'stone',-.04);ad(new T.CylinderGeometry(.045,.05,5,7).rotateX(.7),'iron',X-.1,8,1.9);ad(new T.TorusGeometry(.3,.04,6,14).rotateY(Math.PI/2),'iron',X-.1,6.4,.5)}
// lesene a coppie con i capitelli a volute
for(const[X,z]of[[.35,.14],[p-.35,.14],[L-.35,.14],[L-p+.35,.14],...[5,6,7,8].flatMap(k=>[[k*p-(k===8?.98:.42),.26],[k*p+(k===5?.98:.42),.26]])]){B(X,z+.06,.5,.18,3.5,'diocB',6.95);B(X,z+.08,.66,.26,.22,'iBianco',6.76);B(X,z+.08,.62,.26,.14,'diocB',10.72);for(const e of[-1,1])ad(new T.CylinderGeometry(.12,.12,.2,10).rotateX(Math.PI/2),'diocB',X+e*.24,10.56,z+.12)}
B(L/2,.14,L+.1,.36,.18,'diocB',10.92);B(6.5*p,.26,3*p+.2,.5,.18,'diocB',10.92);modi(L,11.72,.2,.42,.16,'diocB');B(L/2,.3,L+.5,.8,.2,'diocB',11.95);B(L/2,.42,L+.7,1.05,.18,'diocB',12.15);
{const w=3*p+1,X=6.5*p,h=2.25;spes([[-w/2,0],[0,h],[w/2,0]],.5,'dioc',X,12.3,-.1);for(const e of[-1,1]){spes([[0,h],[e*w/2,0],[e*(w/2+.35),0],[0,h+.3]],.95,'diocB',X,12.3,-.1);spes([[0,h+.3],[e*(w/2+.35),0],[e*(w/2+.5),0],[0,h+.48]],6,'coppo',X,12.3,-4.9)}spes([[-w/2,0],[0,h],[w/2,0]],.1,'dioc',X,12.3,-4.9)}
for(const X of[p+.1,3*p,5*p-.2,8*p+.2,10*p,L-p-.1])CY(X,.12,.06,X<p+1||X>L-p-1?11.9:5.9,X<p+1||X>L-p-1?.1:6.1,'iron');chiudiV();FR=null}
// muro di mattoni con il cancello ad arco, accanto alla facciata
{const L=lato0([78,-553.4],[72.4,-547.9]),c=L/2,r=1.55,P=[[0,-.3],[0,5.2],[L,5.2],[L,-.3],[c+r,-.3],[c+r,3]];for(let k=1;k<12;k++){const t=k*Math.PI/12;P.push([c+Math.cos(t)*r,3+Math.sin(t)*r])}P.push([c-r,3],[c-r,-.3]);spes(P,.45,'antico',0,0,-.45);B(c,-.22,L+.1,.7,.18,'cotto',5.2);
for(let k=0;k<=12;k++){const t=c-r+k*r/6;B(t,-.22,.035,.035,3,'iron',.05);if(k%2===0&&k){const u=k*Math.PI/14;ad(new T.BoxGeometry(r,.03,.03).translate(r/2,0,0).rotateZ(u),'iron',c,3.05,-.22)}}for(const y of[.3,1.6,3])B(c,-.22,2*r,.05,.06,'iron',y);for(const e of[-2.4,-1,1,2.4])CY(c+e,1.6,.16,.75,-.1,'stone');griglia([[[78,-553.4],[72.4,-547.9],[72.8,-547.5],[78.4,-553]]],5,1795,{});FR=null}
g.userData.case=1;S.add(g);minori.push(g);
// ---- l'Anfiteatro Virgiliano di Giuseppe Cantoni, dove oggi c'e' il monumento: si vede solo nell'Ottocento
g=nasce(163,-743,1821);{const R=15,n=30,G0=g,arco=(L,w,y0,ys,y1,m)=>{const c=L/2,r=w/2,P=[[0,y0],[0,y1],[L,y1],[L,y0]];P.push([c+r,y0],[c+r,ys]);for(let k=1;k<9;k++){const t=k*Math.PI/9;P.push([c+Math.cos(t)*r,ys+Math.sin(t)*r])}P.push([c-r,ys],[c-r,y0]);spes(P,.5,m,0,0,-.5)};
for(let i=0;i<n;i++){const q=t=>[163+Math.sin(t)*R,-743+Math.cos(t)*R],L=lato0(q(i*Math.PI*2/n),q((i+1)*Math.PI*2/n)),c=L/2;FR[3]=0;arco(L,1.75,-.4,2.6,4.9,'iPagl');arco(L,2.1,6,7.9,9.7,'iPagl');if(i%3)RQ(c,-.3,-.35,1.8,3.85,0,i%3===1?'iCorda':'dark');B(c,-.2,L+.12,.75,.24,'iBianco',4.85);B(c,-.25,L,.5,.95,'iPagl',5.05);B(c,-.2,L+.08,.65,.12,'iBianco',5.95);B(0,.02,.34,.2,4.2,'iBianco',.4);B(0,.02,.34,.2,3.5,'iBianco',6.05);B(c,-.15,L+.12,.9,.25,'iBianco',9.65)}
FR=null;const giro=(P,m)=>ad(new T.LatheGeometry(P.map(a=>new T.Vector2(a[0],a[1])),48),m,0,0,0);giro([[R+.55,9.85],[R-3.4,10.9]],'copV');giro([[R-.4,6],[R-3.4,6],[R-3.4,5],[R-4.3,5],[R-4.3,4],[R-5.2,4],[R-5.2,3],[R-6.1,3],[R-6.1,2],[R-7,2],[R-7,.1],[.01,.1]],'gradV');for(let i=0;i<n/2;i++){const t=(i+.5)*Math.PI*4/n;CY(Math.sin(t)*(R-3.2),Math.cos(t)*(R-3.2),.12,4.9,6,'iBianco')}
G0.userData.case=1;G0.userData.f=1919;S.add(G0);minori.push(G0);g=G0}FR=null
// ---- quattro chiese: Ognissanti, San Barnaba, Santa Teresa e San Leonardo, guardando foto libere di Wikimedia Commons; le facciate di prima dei rifacimenti sono verosimili
{for(const[n,c]of[['ogA','#e0a04e'],['ogC','#e2dccd'],['ogR','#dba585'],['baS','#dca27c'],['baC','#ebe4d0'],['baD','#dcc6ad'],['teG','#ecdcb0'],['teC','#eee6d2'],['leR','#edd5c8'],['leC','#f0e9da'],['ptC','#7d8f86']])nuovo(n,c,1);
nuovo('pioC','#9db0b8');nuovo('pioS','#869aa3');for(const[n,c,a]of[['matC','#b98768',.6],['matO','#a86f52',.5]])mt[n]=new T.MeshLambertMaterial({map:tinta(c,a)});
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

