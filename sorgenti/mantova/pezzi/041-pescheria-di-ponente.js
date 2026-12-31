// ---- PESCHERIA DI PONENTE, di fronte a quella di levante: sei arcate del 1536, altre due aggiunte dopo le demolizioni del 1931 (Lombardia Beni Culturali MN360-01091; Museo Urbano Diffuso: sei arcate a est, otto a ovest)
// Mancava nella mappa di base. Posto e lunghezza dalla foto aerea AGEA, corretta della pendenza (i tetti vi cadono circa 0,45 m piu' a sud per ogni metro d'altezza), e dal bordo dell'acqua: circa 29,7 x 6,4 m, cioe' otto campate da 3,7 come quelle di levante; altezze uguali a levante
{const{q0,foro,raggi}=MN.K,A=[-47.8,24.4],d=[-.495,.869],n=[-.869,-.495],P=(s,t)=>[A[0]+d[0]*s+n[0]*t,A[1]+d[1]*s+n[1]*t],W=3.2,L6=22.3,L8=29.7,nuovo1=(y,f)=>{g=new T.Group();g.position.set(P(L6/2,0)[0],7.7,P(L6/2,0)[1]);g.userData=f?{y,f}:{y};S.add(g);minori.push(g)};
minori.pesW=[P(-1,-W-1),P(L8+1,-W-1),P(L8+1,W+1),P(-1,W+1)];
const corpo=(s0,s1,k)=>{const L=MN.pesFac(P(s1,-W),P(s0,-W),k);F(L/2,-W,L+.5,2*W+1.5,1.7,8.68,0,'coppo');B(L/2,-W,L,2*W-.9,.14,'wood',4.9);MN.pesFac(P(s0,W),P(s1,W),k);FR=null;
for(let i=0;i<=k;i++)for(const t of[-W+.4,W-.4]){const s=Math.min(s1-.45,Math.max(s0+.45,s0+i*(s1-s0)/k));griglia([[P(s-.45,t-.4),P(s+.45,t-.4),P(s+.45,t+.4),P(s-.45,t+.4)]],9,s0?1931:1536)}},
testa=(a,b)=>{const L=q0(a,b,7.7);foro(L,8.7,[[L/2,3,2.9,1.5]],.7,'bugnaP');raggi(3,2.9,L/2,9,.7,'bugnaP');spes([[0,8.65],[L/2,10.3],[L,8.65]],.4,'bugnaP',0,0,-.4);B(L/2,.1,L,.36,.3,'stone',5.05);tondo(L/2,7,.06,.62,'cream');tondo(L/2,7,.09,.42);FR=null};
nuovo1(1536);corpo(0,L6,6);testa(P(0,-W),P(0,W));
nuovo1(1536,1931);testa(P(L6,W),P(L6,-W));
nuovo1(1931);corpo(L6,L8,2);testa(P(L8,W),P(L8,-W));}
