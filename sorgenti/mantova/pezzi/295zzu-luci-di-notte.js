// ---- LUCI DI NOTTE sui lampioni di oggi: quelli alti di piazza Sordello, i globi del parco di piazza Virgiliana, le lanterne a muro, i lampioni di piazza Lega Lombarda, le lampade dei portici e sotto gli ombrelloni
// Veri: posto e forma dei lampioni come nei pezzi che li disegnano. Verosimili: colore e forza della luce. Le posizioni arrivano da minori.lumi (le raccoglie `chiudi` in 295k); qui raggio, forza e alone
{const h=[];minori.lumi=minori.lumi.map(([x,y,z])=>{const q=y-HT(x,z),omb=minori.dehors.some(o=>Math.hypot(o[0]-x,o[1]-z)<.5);if(!omb)h.push(x,y-.05,z);return[x,y,z,omb?6:q>5.5?24:16,omb?.5:q>5.5?1:.8]});
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(h,3));const o=new T.Points(g,aloni.material);o.frustumCulled=false;inOggi(o)}
