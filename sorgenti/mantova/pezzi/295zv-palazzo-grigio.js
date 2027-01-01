// ---- IL PALAZZO GRIGIO MODERNO fra piazza Martiri di Belfiore e via Principe Amedeo. Foto libera su Commons: Mattes (15 marzo 2017, CC BY-SA 4.0)
// Veri (lato piazza): pietra grigia a grandi lastre, finestre strette a coppie su tre piani con la cornice chiara, prese d'aria scure fra le coppie sotto la gronda, tetto scuro molto sporgente, attico arretrato con la fascia di finestre, vetrine al pianterreno. Pianta e altezze misurate. Verosimili: gli altri due lati
{const K=minori.facciate(7,1),{PI,bx,muro,lastra,tela,macchie}=K,GR=tela(1024,1024,(q,W,h)=>{q.fillStyle='#c3c3c1';q.fillRect(0,0,W,h);macchie(q,W,h,['#b3b3b2','#d0cfcc','#b9b5b0'],260,.16,1.5);for(let i=0;i<40;i++){q.globalAlpha=.07;q.fillStyle='#8a8580';q.fillRect(hsh(i,1,198)*W,hsh(i,2,198)*h,3+hsh(i,3,198)*10,60+hsh(i,4,198)*160)}q.globalAlpha=1;q.fillStyle='#a5a5a3';for(let k=0;k<4;k++){q.fillRect(0,k*256,W,2);for(let j=0;j<3;j++)q.fillRect(j*341+(k%2)*170,k*256,2,256)}}),CO='#d5d4d0',TE='#4a403b',
fn=(w,s,y,h,t)=>{w.p(bx(1.15,h+.36,.14),CO,s,y+h/2,.1);w.p(bx(.85,h,.06),'#33393d',s,y+h/2,.16);if(t>0){w.p(bx(.83,h*t,.05),'#6f8b99',s,y+h*(1-t/2),.19)}w.p(bx(.85,.05,.06),'#9a8f7c',s,y+h*.42,.2);w.p(bx(1.15,.12,.26),CO,s,y-.1,.17)},
lato=(a,b,n)=>{const w=muro(a,b,.14),L=w.L,c=L/2,p=L/n,H=15;w.m(lastra(L+.28,H+.6,.2,GR,9,9),GR,c,(H-.6)/2);for(let i=0;i<n;i++){const s=(i+.5)*p;
// vetrina
w.p(bx(p-1.1,2.9,.08),'#2f3437',s,1.75,.12);w.p(bx(p-1.3,2.1,.05),'#5d6f74',s,1.4,.18);w.p(bx(p-1.3,.5,.05),'#8a969a',s,2.85,.18);for(const e of[-.5,0,.5])w.p(bx(.07,2.9,.07),'#767a7b',s+e*(p-1.2),1.75,.2);w.p(bx(p-1.1,.09,.08),'#767a7b',s,2.55,.2);
[5.1,9.1,13].forEach((y,k)=>{for(const e of[-.72,.72])fn(w,s+e,y,1.95,[1,.9,.55,.35,0][hsh(i*3+k,e>0?1:0,199)*5|0])});w.p(bx(p-3.1,.75,.1),'#5d625f',s+p/2,14.45,.08)}
for(const s of[.35,L-.35])w.p(bx(1,.28,.6),'#77736d',s,12.6,.3);
w.p(bx(L+2.5,.16,1.7),'#6a5a50',c,H+.02,.75);w.p(bx(L+2.9,.24,1.9),TE,c,H+.2,.8);w.p(bx(L+2.9,.1,.14),'#2f2b29',c,H+.1,1.8)},
att=(a,b)=>{const w=muro(a,b,.1),L=w.L,c=L/2;w.p(bx(L,2.1,.14),'#8b8a86',c,16.15,.06);w.p(bx(L-.3,1.15,.08),'#56646b',c,16.3,.14);for(let s=.4;s<L;s+=1.35)w.p(bx(.1,1.2,.1),'#3a3d3e',s,16.3,.18);w.p(bx(L+1.6,.24,1.3),TE,c,17.45,.45)};
lato([-177.9,23.5],[-167,35.1],3);lato([-197.6,32.6],[-177.9,23.5],4);lato([-167,35.1],[-180.3,59.2],6);
att([-178.8,26.9],[-170.7,35.9]);att([-196.4,35.2],[-178.8,26.9]);att([-170.7,35.9],[-181.9,56.4]);
K.chiudi()}
