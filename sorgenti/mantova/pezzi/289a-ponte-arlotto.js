// ---- PONTE ARLOTTO, dove il Rio esce nel Porto Catena
// Oggi: impianto idrovoro del 1929 (ingegner Pietro Ploner), dalla foto IMM-2s020-0000365 di Lombardia Beni Culturali: due corpi alti ai lati, tre finestroni, tubi delle pompe nell'acqua. Colori e retro verosimili
// Prima: ponte di mattoni a tre archi con i quadrilobi nel parapetto, dalla foto dello smontaggio del 12 agosto 1930 (IMM-2s020-0002253); posizione, data e misure stimate
{mt.vetA=new T.MeshLambertMaterial({color:col('#56656c')});const inizia=(x,z,y,f)=>{g=new T.Group();g.position.set(x,7.35,z);g.userData=f?{y,f}:{y};return g},chiudi=()=>{FR=null;S.add(g);minori.push(g);uni(g)},giu=3.1-7.35;
{const O=[289.62,158.2],a=[-.0713,.9975],n=[.9975,.0713],LT=25.2,W=(u,v)=>[O[0]+a[0]*u+n[0]*v,O[1]+a[1]*u+n[1]*v],y=1930,LE=1.9;inizia(...W(12.6,-4),y);
const lato=(p,q)=>{const L=lato0(p,q);FR[3]=0;return L},fin=(x,y0,w,h,m)=>{RQ(x,y0-.18,.05,w+.44,h+.4,0,'cornice');RQ(x,y0,.08,w,h,0,'vetA');B(x,.12,w+.7,.24,.16,'cornice',y0-.3);for(let k=1;k<(m?6:4);k++)B(x-w/2+k*w/(m?6:4),.1,m&&k===3?.2:.05,.05,h,m&&k===3?'cornice':'iron',y0);for(let k=1;k<4;k++)B(x,.1,w,.05,.05,'iron',y0+k*h/4)};
// corpi: due torri e il centro arretrato
for(const[u0,u1,v0,v1,H,t]of[[0,5.2,0,-8.3,9.5,1],[5.2,20,-.9,-6.3,7.9,0],[20,LT,0,-8.3,9.5,1]]){const c=W((u0+u1)/2,(v0+v1)/2);FR=[c[0],c[1],Math.atan2(n[0],n[1]),0];B(0,0,u1-u0,v0-v1,H-giu+1,'antico',giu-1);if(t){B(0,0,u1-u0+1,v0-v1+1,.3,'cornice',H-.3);B(0,0,u1-u0,v0-v1,.55,'cornice',H);B(0,0,u1-u0+.7,v0-v1+.7,.14,'cornice',H+.55);for(const e of[-1,1])CY(e*2.3,3.6,.03,2.2,H+.6,'iron')}else{B(0,0,u1-u0,v0-v1+.5,.26,'cornice',H-.26);B(0,0,u1-u0,v0-v1+.2,.3,'cornice',H-.75);B(0,0,u1-u0,v0-v1+.7,.12,'cornice',H)}}
{const c=W(12.6,-.5);FR=[c[0],c[1],Math.atan2(n[0],n[1]),0];B(0,0,LT,1,LE-giu+.6,'antico',giu-1)}
// facce: verso il porto (davanti) e verso il canale (retro)
for(const d of[1,0]){const V=d?[0,-.9]:[-8.3,-6.3],q=(u0,u1,v)=>d?lato(W(u1,v),W(u0,v)):lato(W(u0,v),W(u1,v));
for(const u of[0,20]){const L=q(u,u+5.2,V[0]);for(const x of[.42,L-.42])B(x,.06,.84,.16,9.2-LE,'cornice',LE);B(L/2,.08,L+.1,.26,.75,'cornice',LE-.05);fin(L/2,LE+1.25,1.9,2.95,0);fin(L/2,LE+5.05,1.9,1,0);for(let k=0;k<4;k++)B(L/2,.03,L,.08,.05,'stone',-.1-k*.9);B(L/2,.12,L,.3,1.35,'stone',giu-.4)}
const L=q(5.2,20,V[1]);B(L/2,.08,L,.24,.6,'cornice',LE-.05);for(const x of[.2,L*.34,L*.66,L-.2])B(x,.06,.75,.16,7.2-LE,'cornice',LE);for(const x of[L*.17,L*.5,L*.83])fin(x,LE+1.15,2.9,2.6,1);
if(d){B(L/2,.75,L,1.6,.26,'stone',LE-.26);for(let k=0;k<=8;k++)B(k*(L-.1)/8+.05,1.5,.04,.04,1,'iron',LE);for(const y of[.5,1])B(L/2,1.5,L,.04,.04,'iron',LE+y);
q(5.2,20,0);for(const x of[L*.17,L*.83]){CY(x,1,.46,LE-giu+.4,giu-.7,'pGrigia');CY(x,1,.56,.18,LE-.9,'pGrigia')}
RQ(L/2,giu-.5,.06,2.9,LE-giu,0,'dark');B(L/2,.12,2.7,.12,2.6,'wood',giu+.7);for(const e of[-1,1])B(L/2+e*1.55,.12,.3,.3,LE-giu,'cornice',giu-.3);for(const y of[giu+1.5,giu+3.2])B(L/2,.2,2.9,.12,.16,'iron',y);for(const x of[L*.33,L*.67,L*.04,L*.96])B(x,.2,1.7,.5,1.35,'stone',giu-.4)}}
// testate: porta con i gradini su via Fondamenta, finestra dall'altra parte
{let L=lato(W(0,0),W(0,-8.3));if(Math.cos(FR[2])>0)L=lato(W(0,-8.3),W(0,0));for(const x of[.42,L-.42])B(x,.06,.84,.16,9.2-LE,'cornice',LE);B(L/2,.08,L+.1,.26,.75,'cornice',LE-.05);apre(L/2,LE-.1,.14,2.1,3.4,.3,'cornice');apre(L/2,LE-.1,.18,1.7,3.1,.25,'wood');for(let k=0;k<9;k++)B(L/2,.15+k*.14,2.6,.3+k*.28,.2,'stone',LE-.3-k*.2)}
{let L=lato(W(LT,0),W(LT,-8.3));if(Math.cos(FR[2])<0)L=lato(W(LT,-8.3),W(LT,0));for(const x of[.42,L-.42])B(x,.06,.84,.16,9.2-LE,'cornice',LE);B(L/2,.08,L+.1,.26,.75,'cornice',LE-.05);fin(L/2,LE+1.25,2.9,2.95,1)}
griglia([[W(0,0),W(LT,0),W(LT,-8.3),W(0,-8.3)]],9.5,y);chiudi()}
// il ponte di prima
for(const[y,f,q]of[[1190,1930,0],[1800,1930,1]]){inizia(285.5,171,y,f);const p=[288.4,181.9],r=[289.7,160.5],L=lato0(p,r);FR[3]=0;const c=L/2,R=2.55,ys=giu+1.15,am=[c-6.6,c,c+6.6];
if(!q){const P=[[0,giu-1],[0,.05],[L,.05],[L,giu-1]];for(const x of[...am].reverse()){P.push([x+R,giu-1],[x+R,ys]);for(let k=1;k<12;k++){const t=k*Math.PI/12;P.push([x+Math.cos(t)*R,ys+Math.sin(t)*R*.86])}P.push([x-R,ys],[x-R,giu-1])}spes(P,.6,'antico',0,0,-.3);RQ(c,giu-1,-.29,L-.4,5.1,0,'dark');
for(const x of am){const an=[];for(let k=0;k<=12;k++){const t=k*Math.PI/12;an.push([x+Math.cos(t)*(R+.42),ys+Math.sin(t)*(R*.86+.42)])}for(let k=12;k>=0;k--){const t=k*Math.PI/12;an.push([x+Math.cos(t)*R,ys+Math.sin(t)*R*.86])}spes(an,.12,'rosso',0,0,.3)}
for(const x of[c-9.9+.2,c-3.3,c+3.3,c+9.9-.2]){B(x,.5,1,.7,1.8,'stone',giu-.6);B(x,.42,.7,.4,2.1,'antico',giu+1.2)}
B(c,.18,L+.2,.5,.2,'stone',-.02);B(c,.1,L+.2,.4,.95,'antico',.1);B(c,.1,L+.3,.56,.14,'stone',1.05);for(const x of[.3,c-3.3,c+3.3,L-.3])B(x,.1,.7,.66,1.3,'stone',0);griglia([[[p[0]-.4,p[1]],[r[0]-.4,r[1]],r,p]],1.2,y,{f})}
else for(const x of am)for(const[e,k]of[[-.2,0],[.2,0],[0,-.2],[0,.2]])ad(new T.CircleGeometry(.2,12),'stone',x+e,.58+k,.32);chiudi()}}
