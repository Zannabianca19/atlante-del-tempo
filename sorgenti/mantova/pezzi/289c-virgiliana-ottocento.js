// ---- PIAZZA VIRGILIANA nell'Ottocento: prato al centro, strada bianca per le carrozze, fasce di platani con siepi basse, paracarri e panchine di marmo
// Dalle acquetinte M0230-00238 e M0230-00262 e dalla foto IMM-2s020-0001977 (Lombardia Beni Culturali); misure verosimili
{const W=minori.vir,an=annoV;annoV=1866;const G=new T.Group();G.userData={y:1800,f:1920};
const tx=(b,c,k0)=>{const t=cv(256,256,(q,w)=>{let k=k0;const f=()=>(k=k*16807%2147483647)/2147483647;q.fillStyle=b;q.fillRect(0,0,w,w);for(let i=0;i<8000;i++){q.fillStyle=c[f()*c.length|0];q.globalAlpha=.25+f()*.5;q.fillRect(f()*w,f()*w,1+f()*2.4,1+f()*2.4)}for(let i=0;i<22;i++){q.globalAlpha=.1;q.fillStyle=c[i%c.length];q.beginPath();q.ellipse(f()*w,f()*w,16+f()*34,10+f()*22,f()*3,0,7);q.fill()}q.globalAlpha=1});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return new T.MeshLambertMaterial({map:t})},
stendi=(l,m,n)=>{if(!l.length)return;const o=piano(l.map(r=>[r]),5,mia(lay(m,n)),.22);S.remove(o);G.add(o)};
const ter=[],pra=[],P=4.25;for(let a=-68;a<150;a+=P)for(let o=-61.6;o<61.6;o+=P){const c=W(a+P/2,o+P/2);if(!minori.virOk(c[0],c[1],2.2))continue;const q=[W(a,o),W(a+P,o),W(a+P,o+P),W(a,o+P)];if(Math.abs(o+P/2)>27)ter.push(q);else pra.push(q)}
stendi(ter,tx('#96885f',['#7f7a50','#a8976f','#8a8f58','#6f7446','#b3a37c'],3),12);stendi(pra,tx('#d6c9aa',['#c9bb9a','#e2d7bb','#cfc2a2','#bfb18f'],5),12);
// due prati con le testate tonde, divisi da un vialetto
const prato=(a0,a1,r)=>{const p=[];for(let k=0;k<=12;k++){const t=-Math.PI/2+k*Math.PI/12;p.push(W(a1-r+Math.cos(t)*r,Math.sin(t)*r))}for(let k=0;k<=12;k++){const t=Math.PI/2+k*Math.PI/12;p.push(W(a0+r+Math.cos(t)*r,Math.sin(t)*r))}return p};
stendi([prato(-34,24,19),prato(31,96,19)],tx('#7d934f',['#6f8546','#8aa05a','#94a562','#657a3f','#a3ad6c'],7),14);// piazzale e viale di ghiaia davanti a Palazzo Te
{const E=minori.te0;stendi([[E(-76,-34.5),E(4,-34.5),E(4,-46),E(-24,-49),E(-27,-60),E(-27,-114),E(-37,-114),E(-37,-60),E(-40,-49),E(-76,-46)],[[-536,893],[-524,889],[-531,874],[-564,861],[-568,872],[-541,884]]],tx('#cfc0a0',['#c2b291','#dccfb2','#b9a98a','#c9bb9b'],9),12)}
S.add(G);(minori.dopo2=minori.dopo2||[]).push(G);minori.push(G);
g=new T.Group();g.position.set(68,HT(68,-650),-650);g.userData={y:1800,f:1920};const r=Math.atan2(.7,.715);
for(const s of[-1,1])for(let k=-7;k<16;k++){const a=k*8.5;{const p=W(a,s*26.6);if(minori.virOk(p[0],p[1],2)&&Math.hypot(p[0]-163,p[1]+743)>20){FR=[p[0],p[1],0,HT(...p)-g.position.y];CY(0,0,.17,.75,-.05,'stone');ad(new T.SphereGeometry(.17,8,5),'stone',0,.7,0)}}
if(k%4){const p=W(a+4.25,s*28.2);if(minori.virOk(p[0],p[1],3)&&Math.hypot(p[0]-163,p[1]+743)>22){FR=[p[0],p[1],r,HT(...p)-g.position.y];B(0,0,7.2,.8,.85,'bosso',-.05);B(0,0,7,.6,.12,'bosso',.8)}}
if(k%2===0){const p=W(a+4,s*35);if(minori.virOk(p[0],p[1],3)&&Math.hypot(p[0]-163,p[1]+743)>25){FR=[p[0],p[1],r,HT(...p)-g.position.y];B(0,0,1.9,.55,.12,'stone',.42);for(const e of[-.65,.65])B(e,0,.22,.45,.44,'stone',0)}}}
FR=null;S.add(g);minori.push(g);uni(g);annoV=an}
