// ---- corso Garibaldi: negozi e locali nelle posizioni di OpenStreetMap, Baratta e Santa Caterina guardando le foto
for(const[n,c]of[['iBar','#dd9a76'],['iFasc','#eadfcb'],['iCat','#ead9ad'],['iMatC','#c98a62'],['iTerra','#c67f56'],['iAvor','#efe5cf'],['iTort','#cdbd9f']])nuovo(n,c,1);nuovo('pNera','#34322f');nuovo('sFarm','#1f9a55');nuovo('sGel','#d98aa0');nuovo('sBar','#7a3f28');nuovo('sSushi','#a3242c');nuovo('sBici','#2a5fa0');nuovo('sHot','#4a3a4e');nuovo('siepeC','#5d7d3a');nuovo('garib','#a9a7a2');
// finestre secondo l'altezza vera della casa
const fin=(k,h,t)=>{const r=[...riga(k,5.35,1.02,h<8.2?1.5:1.95,t)];if(h>=8.5&&h<10)r.push(...riga(k,h-1.45,.85,.65,''));if(h>=10)r.push(...riga(k,8.45,.98,h<11?1.3:1.75,t));if(h>=12.4&&h<14.4)r.push(...riga(k,h-1.5,.85,.7,''));if(h>=14.4)r.push(...riga(k,11.6,.95,1.6,t));if(h>=17)r.push(...riga(k,14.4,.95,1.6,t));if(h>=20)r.push(...riga(k,17.3,.95,1.6,t));return r},
ca=(w,c,p,s,k,h,t,o)=>({w,c,p,g:s,f:fin(k,h,t),...o});
strada(208,430,[
[[208.2,412.4],[212,386.7],16,1450,[ca(9,'iOcra','pVerdeS','fps',3,9.3,'c',{cam:[.4]}),ca(8.6,'iAvor','pBruna','ssp',3,9.3,'a',{t:'tEcru'}),ca(8.4,'iRosa','pVerdeS','sps',3,9.3,'c')]],
[[206.8,424.9],[208.2,412.4],16,1450,[ca(12.6,'iGiallo','pVerdeS','sfps',4,9.3,'a',{t:'tVerde',cam:[.7]})]],
[[206,433.1],[206.8,424.9],19.7,1450,[ca(8.2,'iMatC','pVerdeS','sp',3,13,'c',{b:[[.5,5.25,1.9]]})]],
[[204.8,444.6],[206,433.1],17.3,1450,[ca(11.6,'iCrema','pBruna','fpss',4,10.6,'c',{cam:[.3]})]],
[[203.7,454.7],[204.8,444.6],17.3,1450,[ca(10.2,'iTort','pGrigia','sps',3,10.6,'a')]],
[[203,463.2],[203.7,454.7],19.8,1450,[ca(8.5,'iOro','pVerdeS','ps',3,13,'a',{b:[[.5,5.25,1.9]],t:'tEcru'})]],
[[201.2,478],[203,463.2],17.5,1450,[ca(7.4,'iPesca','pBruna','fp',3,10.7,'c',{cam:[.5]}),ca(7.5,'iPagl','pVerdeS','sps',3,10.7,'c')]],
[[199.8,491.6],[201.2,478],16,1450,[ca(13.7,'iTerra','pVerdeS','fpsf',5,9.2,'a',{cam:[.2,.8]})]],
[[199.2,498.1],[199.8,491.6],16.3,1450,[ca(6.5,'iAvor','pBruna','pf',2,9.5,'c')]],
[[197.4,512.4],[198.4,505],18.4,1450,[ca(7.5,'iGrigio','pGrigia','ss',3,11.7,'c')]],
[[195.3,528.9],[197.4,512.4],16.3,1450,[ca(8.4,'iOcra','pVerdeS','fps',3,9.6,'c',{cam:[.6]}),ca(8.2,'iRosa','pBruna','pfs',3,9.6,'a')]],
[[194.2,541.9],[195.3,528.9],19.5,1450,[ca(13,'iCorda','pVerdeS','sfpf',4,12.7,'c',{b:[[.625,5.25,1.9]],cam:[.3]})]],
[[219.7,390.2],[219,397.2],16.3,1600,[ca(7,'iPagl','pVerdeS','sp',2,9.6,'a',{t:'tVerde'})]],
[[219,397.2],[217.8,412.2],15.5,1450,[ca(7.5,'iTerra','pBruna','sps',3,8.8,'c'),ca(7.5,'iCrema','pVerdeS','ss',3,8.8,'a',{t:'tEcru'})]],
[[217.8,412.2],[214.9,435.9],17.5,1600,[ca(7.8,'iGiallo','pVerdeS','fps',3,10.8,'c',{cam:[.5]}),ca(8,'iRosa','pBruna','sps',3,10.8,'a',{b:[[.5,5.25,1.9]]}),ca(8.1,'iTort','pVerdeS','sf',3,10.8,'c')]],
[[214.9,435.9],[213.8,447.8],17.5,1600,[ca(12,'iMatC','pVerdeS','spsf',4,10.8,'c',{cam:[.7]})]],
[[213.8,447.8],[213.6,455.8],17.8,1450,[ca(8,'iAvor','pSalvia','ps',3,11.1,'a')]],
[[213.6,455.8],[213.3,467.2],19.3,1450,[ca(11.4,'iOcra','pBruna','spf',4,12.6,'c',{b:[[.375,5.25,1.9]],cam:[.2]})]],
[[213.3,467.2],[213.1,477],15.6,1600,[ca(9.8,'iPesca','pVerdeS','fpf',3,8.8,'a')]],
[[213.1,477],[212.8,496.5],18,1600,[ca(9.7,'iCrema','pBruna','sps',4,11.2,'c',{cam:[.5]}),ca(9.8,'iOro','pVerdeS','fpf',4,11.2,'a',{b:[[.375,5.25,1.9]]})]],
[[212.8,496.5],[212.7,504.2],16,1600,[ca(7.7,'iTerra','pVerdeS','pf',3,9.2,'c')]],
[[212.7,504.2],[211.5,523.9],17.7,1600,[ca(9.9,'iGrigio','pGrigia','fpfs',4,10.8,'c',{cam:[.3]}),ca(9.8,'iPagl','pVerdeS','spf',4,10.8,'c')]],
[[211.5,523.9],[210.3,539.7],17.5,1600,[ca(15.8,'iAvor','pBruna','sffpffs',7,10.6,'c',{i:'sHot'})]]]);
strada(198,600,[
[[191.6,574.9],[194.2,541.9],19.7,1450,[ca(13,'iMun','pVerdeS','ffpff',5,13.1,'c',{b:[[.5,5.25,2.4]],dent:1,cam:[.25,.8]}),ca(10,'iMatC','pBruna','fps',4,13.1,'a'),ca(10.1,'iCrema','pVerdeS','spf',4,13.1,'c',{cam:[.5]})]],
[[187.5,609.8],[191.6,574.9],18.6,1450,[ca(8.6,'iRosa','pVerdeS','fps',3,11.9,'c'),ca(9.2,'iOcra','pBruna','pfs',4,11.9,'a',{cam:[.4]}),ca(8.4,'iTort','pGrigia','sp',3,11.9,'c',{b:[[.5,5.25,1.9]]}),ca(8.9,'iPagl','pVerdeS','fpf',3,11.9,'c')]],
[[184.1,619.4],[187.5,609.8],18.6,1450,[ca(10.2,'iTerra','pVerdeS','spf',4,11.9,'c')]],
[[182.2,626.6],[184.1,619.4],18.6,1450,[ca(7.4,'iAvor','pBruna','ps',3,11.9,'a')]],
[[181.8,638],[182.2,626.6],18.6,1450,[ca(11.4,'iGiallo','pVerdeS','sfp',4,12,'c',{cam:[.7]})]],
[[181.4,645.3],[181.8,638],17.6,1600,[ca(7.3,'iPesca','pBruna','ps',2,11,'a')]],
[[180.6,661.3],[181.4,645.3],18.7,1450,[ca(5.4,'iBianco','pVerdeS','s',2,12.1,'a',{i:'sFarm'}),ca(5.2,'iCorda','pVerdeS','pf',2,12.1,'c'),ca(5.4,'iOro','pBruna','s',2,12.1,'c',{i:'sGel',t:'tRossa'})]],
[[179.8,687.1],[181,673.4],20.8,1450,[ca(13.8,'iMatC','pVerdeS','fpsf',5,14.1,'c',{b:[[.3,5.25,1.9]],cam:[.3]})]],
[[210,542.3],[209.8,550.6],17.3,1450,[ca(8.3,'iOcra','pVerdeS','sp',3,10.4,'c')]],
[[209.8,550.6],[209.4,558.4],21.5,1450,[ca(7.8,'iCrema','pBruna','ps',3,14.6,'c')]],
[[209.4,558.4],[208.8,571.7],17.8,1450,[ca(6.6,'iRosa','pVerdeS','fp',2,10.9,'a'),ca(6.7,'iTort','pGrigia','sf',3,10.9,'c',{cam:[.5]})]],
[[208.8,571.7],[208.3,579.1],20.2,1450,[ca(7.4,'iGiallo','pVerdeS','pf',3,13.3,'c')]],
[[208.3,579.1],[207.5,590],22.2,1600,[ca(10.9,'iMatt','pGrigia','fff',4,15.4,'c')]],
[[206.8,590],[206.3,594.5],23.8,1600,[ca(4.5,'iMatt','pGrigia','p',1,17,'c')]],
[[207,594.6],[206.4,603.7],22.2,1600,[ca(9.1,'iMatt','pGrigia','fff',3,15.4,'c')]],
[[206.4,603.7],[205.3,614.9],16.5,1450,[ca(11.3,'iPagl','pVerdeS','spf',4,9.7,'a',{cam:[.6]})]],
[[205.3,614.9],[204.6,630.5],17.7,1450,[ca(7.8,'iTerra','pBruna','fps',3,10.9,'c'),ca(7.8,'iCrema','pVerdeS','ps',3,10.9,'a',{b:[[.5,5.25,1.9]]})]],
[[204.6,630.5],[203.7,648],16.8,1450,[ca(8.7,'iOcra','pVerdeS','spf',3,10,'c',{cam:[.4]}),ca(8.8,'iAvor','pBruna','fps',3,10,'c')]]]);
const cG=strada(178,800,[
[[176.6,719.8],[179.8,687.1],17.8,1600,[ca(11,'iTort','pVerdeS','fpff',4,11.2,'c',{cam:[.3]}),ca(10.8,'iAvor','pBruna','sfps',4,11.2,'a'),ca(11.1,'iOcra','pVerdeS','fpfs',4,11.2,'c',{cam:[.7]})]],
[[175.3,734.7],[176.6,719.8],16.9,1600,[ca(15,'iRosa','pVerdeS','ffpff',5,10.3,'c')]],
[[174.5,743.8],[175.3,734.7],19.4,1600,[ca(9.1,'iPagl','pBruna','sp',3,12.8,'a',{i:'sBar',t:'tRossa'})]],
[[173.9,751],[174.5,743.8],18.3,1600,[ca(7.2,'iTerra','pVerdeS','ps',2,11.8,'c',{i:'sBar'})]],
[[172.4,768.1],[173.9,751],27.6,1450,[ca(17.2,'iTort','pGrigia','sspss',6,21.1,'t',{b:[[.25,5.25,2.6],[.75,5.25,2.6],[.25,8.35,2.6],[.75,8.35,2.6],[.25,11.5,2.6],[.75,11.5,2.6],[.25,14.3,2.6],[.75,14.3,2.6]]})]],
[[171.8,773.7],[172.4,768.1],16.5,1450,[ca(5.6,'iCrema','pVerdeS','p',2,10,'c')]],
[[171.2,779.7],[171.8,773.7],17.3,1450,[ca(6,'iOcra','pBruna','sp',2,10.8,'a')]],
[[170.7,785.2],[171.2,779.7],18.7,1600,[ca(5.5,'iRosa','pVerdeS','p',2,12.2,'c')]],
[[170.1,791],[170.7,785.2],17,1600,[ca(5.8,'iAvor','pVerdeS','sf',2,10.5,'c')]],
[[167.8,822.5],[170.1,791],19.6,1600,[ca(9.6,'iMatC','pVerdeS','fpf',4,13.1,'c',{cam:[.5]}),ca(10.6,'iCorda','pBruna','sps',4,13.1,'c',{i:'sSushi'}),ca(11.4,'iGiallo','pVerdeS','fpff',4,13.1,'a',{cam:[.6]})]],
[[167.2,830.5],[167.8,822.5],16.5,1600,[ca(8,'iTort','pVerdeS','pf',3,10,'c')]],
[[165.9,847.9],[167.2,830.5],15.3,1450,[ca(8.7,'iPesca','pBruna','fpf',3,8.9,'c',{cam:[.4]}),ca(8.7,'iPagl','pVerdeS','sp',3,8.9,'a')]],
[[164.9,863.4],[165.9,847.9],15.7,1450,[ca(7.7,'iOcra','pVerdeS','fp',3,9.2,'c'),ca(7.8,'iAvor','pBruna','pfs',3,9.2,'c',{cam:[.5]})]],
[[163.8,879.3],[164.9,863.4],15.7,1600,[ca(15.9,'iTerra','pVerdeS','ffpff',6,9.2,'c',{cam:[.2,.7]})]],
[[161.5,904.4],[163.8,879.3],15.7,1600,[ca(8.4,'iCrema','pVerdeS','sps',3,9.1,'a',{t:'tEcru'}),ca(8.3,'iRosa','pBruna','fpf',3,9.1,'c'),ca(8.5,'iGrigio','pVerdeS','fp',3,9.1,'c',{cam:[.5]})]],
[[160.2,920.4],[161.5,904.4],17.8,1450,[ca(16.1,'iOro','pVerdeS','sfpfs',5,11.1,'c',{i:'sGel'})]],
[[193.3,788.6],[192.6,797.9],27.5,1600,[ca(9.3,'iAvor','pGrigia','ss',3,20.9,'t',{i:'sBici'})]],
[[192.6,797.9],[192.1,805],20.5,1600,[ca(7.1,'iOcra','pVerdeS','ps',3,13.9,'c')]],
[[192.1,805],[191.5,811.9],16.9,1600,[ca(6.9,'iPesca','pVerdeS','fp',2,10.3,'c')]],
[[190,830.1],[189.7,836.1],15.4,1600,[ca(6,'iCrema','pBruna','p',2,8.8,'c')]],
[[189.7,836.1],[189.3,842.2],18.6,1600,[ca(6.1,'iRosa','pVerdeS','fp',2,12,'a')]],
[[189.3,842.2],[188.5,853.2],14,1600,[ca(11,'iTort','pVerdeS','pff',4,7.4,'c')]],
[[184.8,958.6],[185,964],17,1600,[ca(5.4,'iAvor','pVerdeS','p',2,10.5,'c')]],
[[187.8,863.5],[186.3,885.8],14.2,1600,[{w:22.4,c:'iBar',p:'pNera',f:[...riga(8,1.35,1.05,1.75,''),...riga(8,5.15,1.05,1.5,'a')]}]],
[[186.3,885.8],[185.5,896],18.1,1600,[{w:10.2,c:'iBar',p:'pNera',f:[1.35,5.15,8.7].flatMap(y=>[.165,.835].map(x=>[x,y,.9,1.6,y<2?'':'a']))}]],
[[185.5,896],[180.7,957.4],14.2,1600,[{w:61.6,c:'iBar',p:'pNera',f:[...riga(22,1.35,1.05,1.75,''),...riga(22,5.15,1.05,1.5,'a')]}]]]);
// Centro culturale Baratta, l'ex macello: mattone chiaro a fasce bianche, corpo centrale con portone ad arco, orologio e campanella
g=cG[1600];for(const[a,b,k]of[[[187.8,863.5],[186.3,885.8],4],[[185.5,896],[180.7,957.4],11]]){const L=lato0(a,b);B(L/2,.06,L,.2,1.3,'iFasc',-.4);B(L/2,.12,L,.26,.3,'iFasc',6.75);for(let i=0;i<=k;i++)for(let j=0;j<9;j++)B(Math.min(L-.25,Math.max(.25,i*L/k)),.05,.5,.16,.4,'iFasc',1.1+j*.66)}
{const L=lato0([186.3,885.8],[185.5,896]),c=L/2;B(c,.08,L,.26,1.3,'iFasc',-.4);B(c,.16,L+.2,.4,.4,'iFasc',7.3);B(c,.2,L+.3,.5,.35,'iFasc',10.95);for(const x of[.27,L-.27])for(let j=0;j<14;j++)B(x,.08,.54,.26,.4,'iFasc',1.1+j*.66);
apre(c,-.1,.2,4.6,6.6,2.3,'iFasc');apre(c,0,.24,3.6,6,1.8,'accesa');for(let e=1;e<6;e++){const a=Math.PI*e/6;ad(new T.BoxGeometry(.05,1.7,.04).rotateZ(a-Math.PI/2),'iron',c+Math.cos(a)*.88,4.2+Math.sin(a)*.88,.27)}RQ(c,0,.27,3.6,3.9,0,'pNera');for(let e=-3;e<4;e++)B(c+e*.51,.28,.04,.03,3.9,'iron');B(c,.26,4.1,.24,.5,'iFasc',3.85);
tondo(c,9.55,.06,.85,'iFasc');tondo(c,9.55,.08,.72,'bBianca');lanc(12,.07,.48,'pNera',c,9.55,.115);lanc(60,.05,.72,'pNera',c,9.55,.13);for(let k=0;k<12;k++)B(c+Math.sin(k*Math.PI/6)*.6,.1,.05,.02,.05,'pNera',9.52+Math.cos(k*Math.PI/6)*.6);
for(const e of[-1,1])B(c+e*.65,-1.2,.45,.7,1.7,'iBar',11.3);B(c,-1.2,1.9,.9,.3,'iFasc',13);B(c,-1.2,2.1,1.1,.12,'coppo',13.3);ad(new T.CylinderGeometry(.16,.3,.45,10),'iron',c,12.3,-1.2)}FR=null;
const mG=nasce(184,890,1950);{const L=lato0([186.3,885.8],[185.5,896]),c=L/2;RQ(c-2.5,2.3,.3,.5,4,0,'iInsR');for(const[d,l]of[[-1,['bVerde','bBianca','bRossa']],[1,['bBlu','bBlu']]]){ad(new T.CylinderGeometry(.03,.03,2.2,5).rotateX(.7),'stone',c+d*.7,6.7,1);l.forEach((m,k)=>ad(new T.PlaneGeometry(.35,1.4),m,c+d*.7+(k-(l.length-1)/2)*.35,6.4,1.5))}}FR=null;
// siepe bassa in mezzo alle due corsie
for(let k=0;k<12;k++){const z=803+k*12.2,x=182.2-(z-803)*.0868,a=[x+.4,z],b=[x-.45,z+9.6];const L=lato0(a,b);B(L/2,0,L,1.15,.2,'stone',-.05);B(L/2,0,L-.3,.8,.45,'siepeC',.1);for(let q=0;q<16;q++)ad(new T.SphereGeometry(.42,7,5),'siepeC',.5+q*(L-1)/15,.5,0,q,[1.15,.55+hsh(q,k,3)*.2,1]);griglia([[[a[0]-.7,a[1]],[a[0]+.7,a[1]],[b[0]+.7,b[1]],[b[0]-.7,b[1]]]],.8,1950,{})}FR=null;mG.userData.case=1;S.add(mG);minori.push(mG);
// chiesa di Santa Caterina (1738): due ordini di colonne binate, nicchie con statue, frontone curvo spezzato
g=nasce(191,821,1738);{const L=lato0([190.95,816.7],[190.45,825.9]),c=L/2;spes([[0,-1],[0,15.3],[1.1,15.5],[2.1,16.5],[3.3,17.7],[c,18.2],[L-3.3,17.7],[L-2.1,16.5],[L-1.1,15.5],[L,15.3],[L,-1]],.6,'iCat',0,0,-.6);
B(c,.2,L+.2,.6,1.2,'iFasc',-.5);for(const[y,h,r]of[[.7,7,.26],[9.4,5,.21]])for(const x of[.45,2.85,L-2.85,L-.45]){B(x,.12,.7,.35,h+.3,'iFasc',y);CY(x,.36,r,h,y+.15,'iFasc');B(x,.36,r*2.7,r*2.7,.3,'iFasc',y);B(x,.36,r*2.9,r*2.9,.42,'iFasc',y+h)}
B(c,.18,L+.1,.5,.45,'iFasc',8.1);B(c,.35,L+.5,.95,.25,'iFasc',8.55);B(c,.18,L+.1,.5,.35,'iFasc',14.65);B(c,.35,L+.5,.95,.25,'iFasc',15);
for(const e of[-1,1]){const x=c+e*(c-1.65);apre(x,2.9,.04,1.35,3.1,.67,'iFasc');apre(x,3,.07,1.05,2.8,.52,'cornice');statua(x,.35,2.9,1.75,.2);B(x,.2,1.6,.35,.18,'iFasc',6.2);RQ(x,10.2,.04,1.3,3,0,'iFasc');RQ(x,10.35,.06,1,2.7,0,'cornice');for(let k=0;k<10;k++){const t=k/9;ad(new T.BoxGeometry(.36,.28,.75).rotateZ(-e*Math.atan(.68*Math.cos(1.5*t))),'iFasc',c+e*(4.1-t*2.1),8.92+Math.sin(t*1.5)*.95,.35)}}
RQ(c,-.1,.05,2.7,5,0,'iFasc');RQ(c,0,.08,1.95,4,0,'wood');B(c,.12,.05,.05,4,'pBruna');for(const y of[.5,2.3])for(const e of[-1,1])RQ(c+e*.5,y,.1,.65,1.3,0,'pBruna');B(c,.2,2.9,.45,.22,'iFasc',4.9);spes([[-1.35,0],[-1.1,.45],[-.5,.85],[0,.95],[.5,.85],[1.1,.45],[1.35,0]],.35,'iFasc',c,5.12,0);
apre(c,9.4,.04,2.5,5,.9,'iFasc');apre(c,9.55,.07,1.85,4.45,.65,'dark');for(let e=-1;e<2;e++)B(c+e*.46,.09,.05,.04,4.2,'iFasc',9.55);for(let k=1;k<5;k++)B(c,.09,1.85,.04,.05,'iFasc',9.55+k*.85);tondo(c,16.4,.04,.55,'iFasc');B(c,-.2,.12,.12,1.5,'iron',18.1);B(c,-.2,.8,.12,.12,'iron',18.9)}FR=null;for(const[a,b]of[[[191.5,811.9],[190.8,813]],[[190.8,813],[192.7,814.5]],[[192.7,814.5],[193.4,816.1]],[[192.6,826.2],[192.2,827.1]],[[192.2,827.1],[191.7,827.8]],[[191.7,827.8],[190.3,828.8]],[[190.3,828.8],[189.5,829]],[[189.5,829],[190,830.1]]]){const L=lato0(a,b);B(L/2,.05,L+.1,.14,13.5,'iCat',-1);B(L/2,.12,L+.25,.35,.3,'iFasc',12.1);B(L/2,.12,L+.2,.3,.25,'iFasc',8.3);B(L/2,.1,L+.15,.25,1.1,'iFasc',-.4)}FR=null;g.userData.case=1;S.add(g);minori.push(g);
// monumento a Garibaldi in piazza dei Mille, rivolto al corso, dentro la sua ringhiera
g=nasce(223.1,714.4,1900);{lato0([223.1,712.4],[223.1,716.4]);const c=2;for(let k=0;k<4;k++)B(c,0,5.2-k*.7,5.2-k*.7,.28,'garib',-.1+k*.28);B(c,0,2.7,2.7,.7,'garib',1);B(c,0,2.2,2.2,.4,'garib',1.7);B(c,0,1.75,1.75,2.3,'garib',2.1);B(c,0,2.2,2.2,.22,'garib',4.4);B(c,0,1.9,1.9,.25,'garib',4.62);
const y=4.87;for(const e of[-1,1]){CY(c+e*.2,.05+e*.08,.17,1.35,y,'garib');B(c+e*.2,.15+e*.08,.27,.5,.14,'garib',y)}ad(new T.CylinderGeometry(.33,.47,1.15,10),'garib',c,y+1.75,0);ad(new T.CylinderGeometry(.36,.72,1.5,10,1,true),'garib',c,y+1.6,-.1);mt.garib.side=T.DoubleSide;for(const e of[-1,1])ad(new T.CylinderGeometry(.12,.1,.85,7).rotateZ(e*.35),'garib',c+e*.5,y+1.8,.1);ad(new T.SphereGeometry(.22,10,8),'garib',c,y+2.6,.03,0,[.95,1.1,1]);ad(new T.SphereGeometry(.16,8,6),'garib',c,y+2.43,.17,0,[1,1.2,.7]);CY(c,.02,.24,.16,y+2.72,'garib');
for(const e of[-1,1]){for(let k=0;k<=24;k++){const t=-3.6+k*.3;B(c+t,e*3.6,.035,.035,1.15,'iron');B(c+e*3.6,t,.035,.035,1.15,'iron')}for(const h of[.15,1.02]){B(c,e*3.6,7.2,.05,.05,'iron',h);B(c+e*3.6,0,.05,7.2,.05,'iron',h)}}
griglia([[[219.4,710.7],[226.8,710.7],[226.8,718.1],[219.4,718.1]]],1.2,1900,{})}FR=null;g.userData.case=1;S.add(g);minori.push(g);
// ---- via Pomponazzo: Palazzo Sordi, chiesa di San Martino e case vicine, guardando foto libere di Wikimedia Commons
for(const[n,c]of[['iSor','#dccfb4'],['pSor','#cfc6b4'],['iMar','#dfc0a8'],['pMar','#efe5d8']])nuovo(n,c,1);nuovo('pLeg','#8a5a3c');
// lato di fronte a Palazzo Sordi: queste facciate finiscono nel 1950, per oggi ci sono quelle viste in foto (295t)
{const n0=minori.length;strada(262,2,[
[[261.4,-0.6],[271,-18.4],19.9,1190,[ca(10,'iOcra','pVerdeS','sfp',4,12.4,'c',{cam:[.4]}),ca(10.2,'iTort','pBruna','psf',4,12.4,'a')]],
[[271,-18.4],[274,-23.9],23.2,1190,[ca(6.3,'iRosa','pVerdeS','ps',2,15.8,'c')]],
[[254.8,24.9],[260.5,7.8],20.8,1310,[ca(9,'iCrema','pVerdeS','fps',3,13.4,'a',{b:[[.5,5.25,1.9]]}),ca(9,'iMatC','pBruna','spf',3,13.4,'c',{cam:[.6]})]]]);for(const G of minori.slice(n0))if(!(G.userData.f<1950))G.userData.f=1950}
const pom=strada(255,45,[
[[240.2,89.1],[241.3,74.8],20.8,1190,[ca(14.3,'iTort','pVerdeS','fspsf',5,13.4,'c',{cam:[.3]})]],
[[240.1,97.9],[240.2,89.1],20.8,1190,[ca(8.8,'iGiallo','pVerdeS','fp',3,13.4,'a')]],
[[236,109.6],[240.1,97.9],24.2,1697,[{w:12.4,c:'iMar',p:'pBruna',f:[]}]],
[[238.7,143.1],[239.3,138.3],20.1,1310,[ca(4.8,'iPesca','pVerdeS','p',1,12.8,'c')]],
[[238.8,159.6],[238.7,143.1],18.2,1190,[ca(8.2,'iAvor','pBruna','sp',3,11,'c'),ca(8.3,'iOro','pVerdeS','fps',3,11,'a',{cam:[.5]})]],
[[283.1,-20.3],[281.1,-16.7],22.3,1190,[ca(4.1,'iCrema','pVerdeS','p',1,14.9,'c')]],
[[281.6,-16.4],[273.9,-2.4],22.3,1190,[ca(8,'iPagl','pVerdeS','spf',3,14.9,'c',{cam:[.4]}),ca(8,'iTerra','pBruna','fps',3,14.9,'a')]],
[[274.4,-2.1],[268.5,9.2],20.2,1190,[ca(12.7,'iCorda','pVerdeS','fpsf',4,12.8,'c',{b:[[.375,5.25,1.9]]})]],
[[252.6,86.1],[252,92.5],17,1310,[ca(6.4,'iAvor','pVerdeS','pf',2,9.6,'c')]],
[[252,92.5],[250.5,109.4],20.1,1310,[ca(8.5,'iOcra','pVerdeS','sps',3,12.7,'a',{b:[[.5,5.25,1.9]]}),ca(8.5,'iRosa','pBruna','fps',3,12.7,'c',{cam:[.5]})]],
[[251,113.9],[248.1,139.4],17.1,1310,[ca(8.6,'iTort','pVerdeS','fpf',3,9.8,'c'),ca(8.5,'iCrema','pBruna','sps',3,9.8,'a',{t:'tEcru'}),ca(8.6,'iMatC','pVerdeS','pf',3,9.8,'c',{cam:[.5]})]],
[[283.3,20.6],[266.9,13.4],20,1680,[{w:17.9,c:'iSor',p:'pNera',f:[]}]],
[[266.9,13.4],[258.3,50.7],20,1680,[{w:38.3,c:'iSor',p:'pNera',f:[]}]],
[[258.3,50.7],[255.9,61.5],23.5,1680,[{w:11.1,c:'iSor',p:'pNera',f:[]}]],
[[255.9,61.5],[251.8,81.3],20,1680,[{w:20.2,c:'iSor',p:'pNera',f:[]}]],
[[251.8,81.3],[269.2,88.4],20,1680,[{w:18.8,c:'iSor',p:'pNera',f:[]}]]]);
g=pom[1680];
{// finestra del piano nobile: persiane di legno, stipiti a conci, balaustra, frontone a punta o curvo
const P='pSor',ped=(x,y,w,cu)=>{const q=[];if(cu){for(let k=0;k<=8;k++){const a=Math.PI*k/8;q.push([-Math.cos(a)*w/2,Math.sin(a)*w*.27])}}else q.push([-w/2,0],[0,w*.27],[w/2,0]);spes(q,.3,P,x,y,0);spes(q.map(p=>[p[0]*.72,p[1]*.68]),.03,'iSor',x,y+.08,.3);B(x,.2,w+.12,.42,.13,P,y-.12)},
conci=(x,y,h,w,k=5)=>{for(let j=0;j<k;j++)B(x,.06,j%2?w*.75:w,j%2?.16:.26,h/k-.05,P,y+j*h/k)},
bal=(x,y,w,z=.1)=>{B(x,z,w,.3,.14,P,y);B(x,z,w,.32,.14,P,y+.78);for(let k=0,n=Math.round(w/.24);k<n;k++)CY(x-w/2+(k+.5)*w/n,z,.07,.66,y+.13,P)},
nobile=(x,cu)=>{bal(x,5.05,1.9);RQ(x,6,.05,1.4,2.45,0,'pLeg');for(let k=0;k<9;k++)B(x,.07,1.3,.03,.05,'pBruna',6.12+k*.26);B(x,.08,.05,.05,2.45,'pBruna',6);for(const e of[-1,1]){conci(x+e*.92,5.95,2.6,.42);B(x+e*.92,.12,.36,.3,.5,P,8.85)}B(x,.1,1.5,.2,.8,P,8.55);spes([[-.32,.75],[.32,.75],[.12,0],[-.12,0]],.3,P,x,8.55,0);ped(x,9.5,2.55,cu)},
terra=x=>{RQ(x,1.95,.05,1.4,2.05,0,'dark');inf(x,1.95,1.4,2.05);for(const e of[-1,1])conci(x+e*.92,1.85,2.2,.4);B(x,.12,2.3,.32,.16,P,1.72);for(const e of[-1,0,1])ad(new T.BoxGeometry(.3,.6,.26).rotateZ(-e*.4),P,x+e*.42,4.35,.1);RQ(x,.3,.05,1.1,.55,0,'dark');for(let e=-2;e<3;e++)B(x+e*.22,.08,.03,.03,.55,'iron',.3)},
cornic=(L,H)=>{B(L/2,.12,L,.3,.2,P,H-1.75);B(L/2,.1,L,.24,.55,P,H-1.2+.3);for(let k=0,n=Math.round(L/.85);k<n;k++){const x=(k+.5)*L/n;B(x,.25,.24,.55,.75,P,H-1.15);B(x,.18,.3,.4,.18,P,H-1.33)}},
cantone=x=>{for(let j=0;j<16;j++)B(x,.06,j%2?.8:1.15,.3,.56,P,.2+j*.66)},
punta=x=>{B(x,-.5,.8,.8,.9,P,12.5);B(x,-.5,1,1,.14,P,13.4);B(x,-.5,.5,.5,.55,P,13.5);ad(new T.ConeGeometry(.42,.7,4).rotateY(Math.PI/4),P,x,14.35,-.5);ad(new T.SphereGeometry(.13,7,5),P,x,14.78,-.5)};
const ala=(a,b,n,s,inizio,fine,pt)=>{const L=lato0(a,b),p=L/n;B(L/2,.06,L,.2,.28,P,1.2);cornic(L,12.6);for(let i=0;i<n;i++){const x=(i+.5)*p;nobile(x,(i+s)%2);terra(x);if((i+s)%2===0&&i<n-1){const m=x+p/2;for(let j=0;j<7;j++)B(m,.05,j%2?.5:.72,.24,.42,P,1.5+j*.5);B(m,.15,.85,.4,.25,P,5);ad(new T.SphereGeometry(.36,9,7),P,m,5.65,.1,0,[.8,1.15,.7])}}
if(inizio)cantone(.5);if(fine)cantone(L-.5);for(const k of pt)punta(k*L)};
ala([266.9,13.4],[258.3,50.7],9,0,1,0,[.12,.38,.64,.9]);ala([255.9,61.5],[251.8,81.3],5,1,0,1,[.2,.5,.85]);ala([283.3,20.6],[266.9,13.4],4,0,0,1,[.4]);ala([251.8,81.3],[269.2,88.4],4,1,1,0,[.6]);
// corpo centrale: portale a bugne, balcone, medaglione con la Madonna, attico
const L=lato0([258.3,50.7],[255.9,61.5]),c=L/2;B(L/2,.12,L,.3,.2,P,10.85);B(L/2,.1,L,.24,.55,P,11.7);for(let k=0;k<13;k++)B((k+.5)*L/13,.25,.24,.55,.75,P,11.45);B(L/2,.35,L+.3,.95,.2,P,12.4);
for(const e of[-1,1]){nobile(c+e*3.95,0);terra(c+e*3.95);for(let j=0;j<8;j++)B(c+e*2.15,.12,j%2?.62:.85,.4,.52,P,.1+j*.6);B(c+e*3.4,.4,1.5,.5,.14,P,.75);for(const k of[-.5,.5])B(c+e*3.4+k,.4,.22,.4,.75,P,0)}
apre(c,-.1,.12,3.9,5,1.95,P);for(let k=0;k<9;k++){const a=Math.PI*(k+.5)/9,r=k%2?1.75:1.85;ad(new T.BoxGeometry(.42,.7,.3).rotateZ(a-Math.PI/2),P,c+Math.cos(a)*r,2.95+Math.sin(a)*r,.2)}apre(c,0,.17,2.75,4.3,1.37,'pNera');B(c,.2,.05,.05,4.2,'iron',0);for(const y of[.5,1.9])for(const e of[-1,1])RQ(c+e*.6,y,.19,.85,1.15,0,'iron');
for(const e of[-1,1])B(c+e*1.6,.5,.35,.9,.7,P,4.45);B(c,.6,4.4,1.3,.22,P,5.05);bal(c,5.25,4.3,1.15);for(const e of[-1,1]){B(c+e*2.1,.6,.24,1.1,.14,P,6.05);B(c+e*2.1,1.15,.34,.36,1,P,5.25);for(let k=0;k<3;k++)CY(c+e*2.1,.3+k*.28,.07,.66,5.38,P)}
RQ(c,5.3,.06,1.6,3,0,'pLeg');for(let k=0;k<11;k++)B(c,.08,1.5,.03,.05,'pBruna',5.45+k*.26);B(c,.09,.05,.05,3,'pBruna',5.3);for(const e of[-1,1]){conci(c+e*1.05,5.3,3.1,.45,6);B(c+e*1.35,.15,.4,.4,1.5,P,8.5)}B(c,.14,2.6,.36,.2,P,8.4);
tondo(c,9.55,.12,.95,P);ad(new T.TorusGeometry(.86,.12,8,24),P,c,9.55,.18);tondo(c,9.55,.14,.75,'iSor');ad(new T.SphereGeometry(.34,9,7),P,c+.05,9.3,.2,0,[1,1.3,.5]);ad(new T.SphereGeometry(.17,8,6),P,c-.05,9.9,.26);ad(new T.SphereGeometry(.2,8,6),P,c+.3,9.45,.3,0,[.9,1.1,.7]);ad(new T.TorusGeometry(1.35,.14,6,14,Math.PI),P,c,9.7,.2);
B(L/2,.1,L,.26,.3,P,12.75);for(const e of[-1,0,1]){const x=c+e*3.5;RQ(x,13.5,.04,2,1.35,0,P);RQ(x,13.65,.06,1.6,1.05,0,'dark');B(x,.08,.05,.04,1.05,P,13.65);B(x,.08,1.6,.04,.05,P,14.15)}for(const x of[.35,c-1.75,c+1.75,L-.35])B(x,.08,.6,.26,2.3,P,13);B(L/2,.2,L+.2,.5,.3,P,15.35);for(const x of[.4,L-.4]){B(x,-.4,.6,.6,.7,P,16.1);ad(new T.ConeGeometry(.35,.9,4).rotateY(Math.PI/4),P,x,17.25,-.4)}FR=null}
// chiesa di San Martino: quattro paraste corinzie, statue, rilievo col santo a cavallo, frontone curvo
g=pom[1697];{const L=lato0([236,109.6],[240.1,97.9]),c=L/2,P='pMar';B(c,.12,L+.1,.4,1.5,P,-.3);
for(const x of[.75,3.75,L-3.75,L-.75]){B(x,.3,1.55,.75,3,P,.6);B(x,.34,1.7,.85,.22,P,3.6);B(x,.34,1.7,.85,.25,P,.9);B(x,.2,1.35,.45,.3,P,3.82);B(x,.16,1.12,.36,8.7,P,4.1);B(x,.2,1.2,.42,.14,P,12.75);for(const y of[12.95,13.4])for(let e=-2;e<3;e++)ad(new T.SphereGeometry(.17,6,5),P,x+e*(.25+(y-12.95)*.06),y+.12,.36,0,[.85,1.35,.7]);for(const e of[-1,1])ad(new T.TorusGeometry(.17,.07,5,9),P,x+e*.58,13.85,.4);B(x,.24,1.5,.55,.22,P,14)}
B(c,.2,L+.1,.5,.5,P,14.22);B(c,.17,L,.42,.75,'iMar',14.72);for(const x of[.75,3.75,L-3.75,L-.75])B(x,.26,1.3,.56,1.25,P,14.22);for(let k=0;k<34;k++)B((k+.5)*L/34,.42,.2,.35,.2,P,15.5);B(c,.4,L+.7,.9,.22,P,15.72);B(c,.55,L+1.1,1.25,.25,P,15.95);
B(c,-.1,L-.2,.7,1.2,'iMar',16.6);B(c,-.05,L,.8,.18,P,17.75);{const q=[];for(let k=0;k<=12;k++){const a=.5+(Math.PI-1)*k/12;q.push([-Math.cos(a)*3.6,Math.sin(a)*3.6-1.72])}spes(q,.6,'iMar',c,17.85,-.4);for(let k=0;k<12;k++){const[x0,y0]=q[k],[x1,y1]=q[k+1];ad(new T.BoxGeometry(Math.hypot(x1-x0,y1-y0)+.06,.24,.85).rotateZ(Math.atan2(y1-y0,x1-x0)),P,c+(x0+x1)/2,17.9+(y0+y1)/2,-.05)}}
B(c,-.1,.12,.12,1.9,'iron',19.8);B(c,-.1,.95,.12,.12,'iron',21);for(const x of[.6,L-.6]){B(x,0,.6,.6,.35,P,17.9);ad(new T.SphereGeometry(.3,8,6),P,x,18.6,0,0,[.9,1.3,.9]);ad(new T.SphereGeometry(.17,7,5),P,x+(x<3?.1:-.1),19.05,0)}
// portale
RQ(c,-.1,.05,3,5.5,0,P);RQ(c,0,.09,2.05,4.7,0,'pNera');B(c,.12,.05,.05,4.7,'iron',0);for(let y=0;y<4;y++)for(const e of[-1,1])RQ(c+e*.5,.35+y*1.08,.11,.75,.85,0,'wood');for(const e of[-1,1])B(c+e*1.25,.15,.35,.35,5.4,P,0);B(c,.22,3.3,.5,.55,P,5.45);{const q=[];for(let k=0;k<=8;k++){const a=.45+(Math.PI-.9)*k/8;q.push([-Math.cos(a)*1.9,Math.sin(a)*1.9-.82])}spes(q,.5,P,c,6.2,0);spes(q.map(p=>[p[0]*.75,p[1]*.68]),.04,'iMar',c,6.28,.5)}B(c,.32,3.6,.7,.18,P,6.02);
// rilievo: San Martino a cavallo e il mendicante
RQ(c,7.6,.04,2.7,4.1,0,P);RQ(c,7.8,.07,2.1,3.7,0,'iMar');B(c,.2,2.8,.45,.2,P,7.5);const s=(x,y,z,a,b,d)=>ad(new T.SphereGeometry(1,10,8),P,c+x,y,z,0,[a,b,d]);s(-.05,9.1,.3,.62,.33,.24);s(.52,9.55,.34,.17,.38,.16);s(.68,9.88,.36,.24,.13,.12);for(const[x,h]of[[-.5,.95],[-.3,.95],[.3,.95],[.52,.8]])B(c+x,.3,.12,.14,h,P,7.95);s(-.05,9.75,.34,.24,.45,.2);s(-.02,10.35,.36,.15,.18,.15);s(-.35,9.8,.24,.32,.5,.14);s(.8,8.55,.34,.18,.55,.16);s(.8,9.2,.36,.13,.15,.13);
B(c,.2,2.9,.45,.25,P,11.65);spes([[-1.6,0],[0,.95],[1.6,0]],.4,P,c,11.9,0);spes([[-1.1,.08],[0,.72],[1.1,.08]],.04,'iMar',c,11.9,.4);
for(const e of[-1,1]){const nx=e<0?2.25:L-2.25;apre(nx,4.9,.05,1.25,3,.62,P);apre(nx,5,.08,.98,2.75,.49,'dark');B(nx,.3,.8,.5,.25,P,4.9);ad(new T.CylinderGeometry(.2,.36,1.35,9),P,nx,5.8,.3);s(nx-c,6.4,.3,.27,.3,.2);s(nx-c,6.88,.32,.13,.17,.14);for(const k of[-1,1])s(nx-c+k*.24,6.2,.4,.09,.27,.12);s(nx-c+.1,5.95,.46,.26,.09,.1);B(nx,.2,1.5,.4,.2,P,4.75);B(nx,.18,1.5,.4,.18,P,7.95);spes([[-.85,0],[0,.6],[.85,0]],.35,P,nx,8.13,0);RQ(nx,9.9,.04,1.3,2.35,0,P);RQ(nx,10.05,.07,1,2.05,0,'dark');for(const k of[-.17,.17])B(nx+k,.08,.04,.03,2.05,'iron',10.05);for(let k=1;k<4;k++)B(nx,.08,1,.03,.04,'iron',10.05+k*.5)}FR=null}
// ---- via Frattini: Sant'Egidio, Casa Andreasi, Palazzo Valenti Gonzaga e casa al n. 5 guardando le foto; le altre case sono verosimili
for(const[n,c]of[['iAndr','#ead6c8'],['iFanc','#c2a07a'],['iVal','#b98a68'],['pVal','#ece6da'],['cotto','#a5603f'],['vEgi','#b9d3bf'],['pEgi','#ece4d6']])nuovo(n,c,1);
strada(168,484,[
[[198.4,505],[174,495.2],18.4,1450,[ca(8.8,'iOcra','pVerdeS','fpf',3,11.7,'c',{cam:[.4]}),ca(8.7,'iAvor','pBruna','pff',3,11.7,'a'),ca(8.8,'iTort','pVerdeS','fpf',3,11.7,'c',{b:[[.5,5.25,1.9]]})]],
[[170.4,493.6],[157.4,487.8],15.1,1450,[ca(14.2,'iRosa','pVerdeS','ffpff',5,8.4,'c',{cam:[.3]})]],
[[157.4,487.8],[147.4,483.6],18.6,1450,[ca(10.8,'iPagl','pBruna','fpf',4,12,'c',{cam:[.6]})]],
[[139.9,473.6],[129.9,470],21.1,1600,[ca(10.6,'iCrema','pVerdeS','fpf',4,14.5,'a')]],
[[186,492],[199.2,498.1],16.3,1450,[ca(14.5,'iMatC','pVerdeS','ffpff',5,9.5,'c',{cam:[.5]})]],
[[175.1,486.6],[186,492],17.2,1450,[ca(12.2,'iPagl','pBruna','fpff',4,10.5,'a')]],
[[166.4,482.5],[175.1,486.6],15.2,1600,[ca(9.6,'iTort','pVerdeS','fpf',3,8.5,'c')]],
[[161.7,479.8],[166.4,482.5],17.8,1600,[ca(5.4,'iTerra','pVerdeS','p',2,11.1,'c')]],
[[152.8,474],[161.7,479.8],15.9,1450,[ca(10.6,'iCrema','pVerdeS','fpf',4,9.2,'c',{cam:[.4]})]],
[[138,453.5],[147.4,463.6],21.6,1450,[ca(13.8,'iOcra','pVerdeS','ffpf',5,14.9,'c',{b:[[.5,5.25,1.9]],cam:[.7]})]],
[[129.6,444.4],[138,453.5],20.5,1450,[ca(12.4,'iAvor','pBruna','fpff',4,13.8,'c',{cam:[.3]})]]]);
const fr=strada(60,370,[
[[86.7,418.8],[72.5,403.4],25.5,1450,[ca(10.4,'iTort','pVerdeS','fpf',4,18.6,'c',{cam:[.5]}),ca(10.5,'iPagl','pBruna','fpf',4,18.6,'a')]],
[[72.5,403.4],[64.4,394.7],23.3,1450,[ca(11.9,'iMatC','pVerdeS','fpf',4,16.3,'c',{b:[[.375,5.25,1.9]]})]],
[[64.4,394.7],[54,377.2],23.3,1450,[ca(10.2,'iCrema','pVerdeS','fpf',4,16.3,'c',{cam:[.4]}),ca(10.2,'iOcra','pBruna','pff',4,16.3,'c')]],
[[53.7,367.4],[50.2,351],15.4,1600,[ca(16.8,'iTort','pVerdeS','ffpff',6,8.2,'c',{cam:[.3,.8]})]],
[[50.2,351],[46.6,339.8],20.3,1600,[{w:11.8,c:'iAndr',p:'pBruna',lis:1,f:[]}]],
[[107.3,420.5],[115.3,429],14.9,1450,[ca(11.7,'iOcra','pVerdeS','fpf',4,8.1,'c')]],
[[101.5,414.2],[107.3,420.5],17.5,1450,[ca(8.6,'iRosa','pVerdeS','pf',3,10.6,'a',{cam:[.5]})]],
[[96,408.2],[101.5,414.2],16.4,1600,[ca(8.1,'iAvor','pBruna','fp',3,9.5,'c')]],
[[92.6,404.4],[96,408.2],19.6,1600,[ca(5.1,'iTerra','pVerdeS','p',2,12.6,'c')]],
[[87.8,399],[92.6,404.4],17.3,1600,[ca(7.2,'iGiallo','pVerdeS','pf',3,10.3,'c')]],
[[61.7,360],[70.3,378.8],18.2,1450,[{w:20.7,c:'iGrigio',p:'pBruna',f:[...riga(6,1.9,1.15,1.9,''),...riga(6,6.3,1.1,2.1,'c')],cam:[.3,.8]}]],
[[55.3,340.9],[58.4,349.3],15.3,1450,[ca(9,'iOcra','pBruna','pfp',3,7.9,'c')]],
[[51.3,324.3],[60.6,338],19.6,1450,[ca(8.3,'iPagl','pVerdeS','fpf',3,12.1,'c',{cam:[.5]}),ca(8.3,'iPesca','pBruna','ff',3,12.1,'c')]]]);
const f5=strada(35,280,[
[[46.6,339.8],[32.1,298],30.4,1680,[{w:44.2,c:'iVal',p:'pBruna',lis:1,f:[],cam:[.15,.35,.65,.85]}]],
[[32.1,298],[27.3,284.3],21.9,1600,[{w:14.5,c:'iFanc',p:'pBruna',lis:1,f:[],cam:[.9]}]],
[[27.3,284.3],[16.5,243.1],23.8,1600,[ca(10.6,'iCrema','pVerdeS','fpf',4,16.4,'c',{cam:[.4]}),ca(10.7,'iMatC','pBruna','fpff',4,16.4,'c',{b:[[.375,5.25,1.9]]}),ca(10.6,'iTort','pVerdeS','fpf',4,16.4,'a',{cam:[.6]}),ca(10.7,'iOcra','pVerdeS','spf',4,16.4,'c')]],
[[45.1,307.1],[50.1,324.9],19.6,1450,[ca(9.2,'iAvor','pVerdeS','fps',3,12.1,'c'),ca(9.3,'iTerra','pBruna','fpf',4,12.1,'c',{cam:[.5]})]],
[[40,285.3],[42.7,296.9],21.4,1450,[ca(11.9,'iGiallo','pVerdeS','fpf',4,13.8,'c',{cam:[.3]})]],
[[38.5,278.1],[40,285.3],18.1,1450,[ca(7.4,'iRosa','pBruna','pf',3,10.6,'c')]],
[[37.5,274.3],[38.5,278.1],18.1,1450,[ca(3.9,'iCrema','pVerdeS','p',1,10.6,'c')]],
[[34.6,261.3],[37.5,274.3],19.8,1450,[ca(13.3,'iTort','pVerdeS','sfpf',5,12.3,'c',{cam:[.6]})]],
[[32.6,250.3],[34.6,261.3],19.8,1450,[ca(11.2,'iMatC','pVerdeS','sps',4,12.3,'a')]],
[[31.9,242.4],[32.6,250.3],22.7,1450,[ca(7.9,'iPagl','pVerdeS','ps',3,15.2,'c',{b:[[.5,5.25,1.9]]})]],
[[37.3,226.5],[31.9,242.4],22.7,1450,[ca(8.4,'iOcra','pBruna','sps',3,15.2,'c',{cam:[.5]}),ca(8.4,'iAvor','pVerdeS','ss',3,15.2,'c',{t:'tEcru'})]]]);
{const vano=(x,y,w,h,m)=>{RQ(x,y,.05,w,h,0,m);if(m==='dark'){B(x,.08,.05,.04,h,'pBruna',y);B(x,.08,w,.04,.05,'pBruna',y+h*.62)}else{B(x,.08,.04,.05,h,'pNera',y);for(let k=1;k<h/.26;k++)B(x,.07,w-.1,.03,.04,'pNera',y+k*.26)}},
corn=(x,y,w,h,s,m)=>{for(const e of[-1,1])B(x+e*(w/2+s/2),.06,s,.22,h+s,m,y);B(x,.06,w,.22,s,m,y+h);B(x,.12,w+s*2+.25,.34,.14,m,y-.14)},
zoc=(L,x,w,d,h,m)=>{for(const[a,b]of[[0,x-w/2],[x+w/2,L]])B((a+b)/2,.05,b-a,d,h,m,-.4)},testa=(x,y,h)=>{ad(new T.CylinderGeometry(.13,.24,h*.62,8),'pVal',x,y+h*.31,.18);ad(new T.SphereGeometry(.17,8,6),'pVal',x,y+h*.62,.18,0,[1.15,1,.7]);ad(new T.SphereGeometry(.11,8,6),'pVal',x,y+h*.83,.2)};
// Casa della Beata Osanna Andreasi: intonaco rosato, finestre a coppie incorniciate di cotto
g=fr[1600];{const L=lato0([50.2,351],[46.6,339.8]);zoc(L,.17*L,2.5,.16,1.1,'iVal');B(L/2,.1,L,.26,.35,'cotto',12.2);for(const r of[.12,.47,.63,.89]){const x=r*L;vano(x,8.5,1,2.1,'pLeg');corn(x,8.5,1,2.1,.17,'cotto');B(x,.2,1.75,.45,.15,'cotto',10.95);B(x,.14,1.5,.32,.14,'cotto',10.78);RQ(x,5.7,.04,1.35,1.75,0,'pVal');corn(x,5.6,1.4,1.85,.1,'cotto');RQ(x,6.15,.06,.6,.8,0,'dark');for(const k of[-.15,.15])B(x+k,.08,.03,.03,.8,'iron',6.15);B(x,.08,.6,.03,.03,'iron',6.5)}
for(const r of[.12,.55,.89])RQ(r*L,11.55,.04,.45,.45,0,'dark');for(const r of[.63,.89]){const x=r*L;RQ(x,1.5,.05,1.15,2.6,0,'dark');corn(x,1.5,1.15,2.6,.12,'cotto');inf(x,1.4,1.45,2.8);B(x,.3,1.6,.6,.16,'pVal',1.25)}RQ(.43*L,1.5,.05,.7,1.9,0,'dark');for(const k of[-.18,0,.18])B(.43*L+k,.08,.03,.03,1.9,'iron',1.5);
const x=.17*L;apre(x,-.1,.05,2.5,3.7,1.25,'cotto');apre(x,-.1,.08,1.85,3.35,.92,'wood');B(x,.11,.05,.05,3.1,'pBruna',0);for(const r of[.35,.8]){B(r*L,-.8,1,.8,1.5,'cotto',13);B(r*L,-.8,1.25,1.05,.18,'cotto',14.5);for(const e of[-1,0,1])B(r*L+e*.42,-.8,.25,1,.35,'cotto',14.68)}}
// Palazzo Valenti Gonzaga: mattoni a vista, cornici bianche, cimase mosse, grande cornicione a mensole
g=f5[1680];{const P='pVal',L=lato0([46.6,339.8],[32.1,298]),c=L/2,H=23,cima=(x,y,w)=>{B(x,.16,w+.75,.42,.16,P,y);const q=[];for(let k=0;k<=10;k++){const t=k/10*2-1;q.push([t*(w/2+.3),.16+.62*Math.pow(Math.cos(t*1.5),2)+(Math.abs(t)>.85?.12:0)])}spes(q,.28,P,x,y,0);ad(new T.SphereGeometry(.24,8,6),P,x,y+.62,.28,0,[1,1.25,.6])};
zoc(L,c,4,.3,1.4,P);for(const r of[.055,.185,.265,.41,.59,.735,.815,.945]){const x=r*L;if(r!==.41&&r!==.59||1){RQ(x,2,.05,1.35,2.5,0,'dark');corn(x,2,1.35,2.5,.24,P);inf(x,2,1.35,2.5);RQ(x,.35,.215,1,.5,0,'dark')}
vano(x,7.3,1.4,3,'dark');corn(x,7.3,1.4,3,.28,P);cima(x,10.6,1.6);for(const e of[-1,1])B(x+e*.98,.1,.26,.3,.8,P,9.3);vano(x,12.6,1.1,1.35,'dark');corn(x,12.6,1.1,1.35,.24,P);vano(x,15.7,1.25,2.4,'dark');corn(x,15.7,1.25,2.4,.24,P);cima(x,18.35,1.35);RQ(x,20,.04,1.2,1.15,0,P);RQ(x,20.15,.07,.85,.85,0,'dark')}
B(c,.14,L,.36,.25,P,21.35);for(let k=0,n=Math.round(L/.62);k<n;k++)B((k+.5)*L/n,.32,.24,.7,.7,P,21.7);B(c,.4,L+.2,.95,.25,P,22.4);
apre(c,-.2,.14,4,5.5,2,P);apre(c,-.1,.2,2.9,4.9,1.45,'wood');B(c,.23,.06,.05,4.8,'pBruna',0);for(const e of[-1,1]){for(let j=0;j<8;j++)B(c+e*1.95,.15,j%2?.6:.85,.4,.56,P,j*.62);B(c+e*1.7,.45,.35,.8,.7,P,5.2)}B(c,.55,4.6,1.2,.22,P,5.9);ringh(c,6.12,4.4,1.1);
const x=c;vano(x,6.2,1.5,3.8,'dark');corn(x,6.2,1.5,3.8,.28,P);cima(x,10.3,1.8);for(const e of[-1,1])CY(e<0?.25:L-.25,.12,.07,H-.4,.1,'pBruna');
g=f5[1600];
// casa al n. 5: in alto cinque nicchie con statue alternate a quattro tondi, tutto incorniciato di cotto
const M=lato0([32.1,298],[27.3,284.3]);zoc(M,.34*M,3.3,.16,.9,'cotto');B(M/2,.12,M,.32,.22,'cotto',10.55);B(M/2,.2,M,.45,.12,'cotto',10.77);B(M/2,.14,M,.36,.3,'cotto',13.4);B(M/2,.24,M,.55,.2,'cotto',13.7);for(let k=0;k<30;k++)B((k+.5)*M/30,.2,.2,.42,.2,'cotto',13.2);
for(let i=0;i<9;i++){const X=(.06+i*.11)*M;if(i%2){RQ(X,11,.03,1.3,2.15,0,'iAndr');tondo(X,12.1,.05,.52,'cotto');tondo(X,12.1,.07,.38,'dark')}else{RQ(X,10.9,.03,1.35,2.35,0,'cotto');apre(X,11,.06,.95,2.1,.47,'iVal');testa(X,11.05,1.75)}B(X+.055*M,.1,.22,.26,2.45,'cotto',10.9)}
for(const r of[.09,.38,.53,.88]){const X=r*M;vano(X,6.3,1.1,2.3,'dark');corn(X,6.3,1.1,2.3,.2,'cotto');B(X,.14,1.75,.34,.25,'cotto',8.8);B(X,.24,2,.55,.16,'cotto',9.05)}for(const r of[.68,.89]){RQ(r*M,1.6,.05,1.15,2,0,'dark');corn(r*M,1.6,1.15,2,.12,'cotto');inf(r*M,1.6,1.15,2)}RQ(.1*M,1.8,.05,.8,1.5,0,'dark');inf(.1*M,1.8,.8,1.5);{const X=.34*M;apre(X,-.1,.05,3.3,4.2,1.65,'cotto');apre(X,-.1,.08,2.6,3.8,1.3,'pBruna');B(X,.11,.05,.05,3.7,'pNera',0)}FR=null}}
// chiesa di Sant'Egidio: verde acqua e bianco, due ordini di paraste, cartiglio, volute e frontone curvo
g=nasce(60,370,1721);g.userData.case=1;S.add(g);minori.push(g);{const P='pEgi',V='vEgi',L=lato0([58.02,349.35],[61.35,360.2]),c=L/2,s=(x,y,z,a,b,d,m=P)=>ad(new T.SphereGeometry(1,10,8),m,x,y,z,0,[a,b,d]);
const q=[[0,-1],[0,12.3]];for(let k=0;k<=8;k++){const t=k/8;q.push([.55+t*1.95,12.4+2.7*t*t])}q.push([2.5,15.7]);for(let k=0;k<=12;k++){const a=Math.PI*(.14+.72*k/12);q.push([c-Math.cos(a)*3.5,14.55+Math.sin(a)*3.1])}q.push([L-2.5,15.7]);for(let k=8;k>=0;k--){const t=k/8;q.push([L-.55-t*1.95,12.4+2.7*t*t])}q.push([L,12.3],[L,-1]);spes(q,.6,V,0,0,-.6);
B(c,.12,L+.1,.4,1.5,P,-.4);const par=(x,w,y,h)=>{B(x,.14,w+.2,.4,.45,P,y);B(x,.1,w,.3,h,P,y);B(x,.16,w+.18,.42,.14,P,y+h-1.15);for(const k of[0,1])for(let e=-1;e<2;e++)s(x+e*w*.36,y+h-.75+k*.32,.3,.14,.2,.13);for(const e of[-1,1])ad(new T.TorusGeometry(.13,.06,5,8),P,x+e*w*.5,y+h-.2,.3);B(x,.18,w+.3,.48,.14,P,y+h-.05)};
for(const e of[-1,1]){for(const d of[1.85,2.85])B(c+e*d,.2,.95,.55,1.9,P,1);B(c+e*2.35,.22,2,.6,.16,P,2.85);for(const d of[1.85,2.85,5.15])par(c+e*d,.72,d>5?1.1:3,d>5?7.7:5.8);
const x=c+e*4.02;B(x,.06,1.5,.2,.14,P,3.15);apre(x,3.3,.04,1.35,2.75,.67,P);apre(x,3.4,.07,1,2.45,.5,'iTort');ad(new T.SphereGeometry(.5,10,6,0,Math.PI,0,Math.PI/2),P,x,5.35,.05,0,[.95,.95,.5]);B(x,.15,1.6,.4,.16,P,6.15);RQ(x,1.5,.04,1.2,1.35,0,P);RQ(x,1.62,.06,.95,1.1,0,V);RQ(x,6.75,.04,1.2,1.5,0,P);RQ(x,6.87,.06,.95,1.25,0,V);
for(const d of[1.7,2.55])par(c+e*d,.62,10.5,4.3);const y=c+e*4.1;RQ(y,10.8,.04,1.3,1.75,0,P);RQ(y,10.92,.06,1.05,1.5,0,V);
for(let k=0;k<8;k++){const t=(k+.5)/8,X=c+e*(c-.55-t*1.95);ad(new T.BoxGeometry(.42,.2,.75).rotateZ(-e*Math.atan(2.77*t)),P,X,12.45+2.7*t*t,-.1)}ad(new T.TorusGeometry(.3,.12,6,12),P,c+e*(c-.75),12.55,.1);
B(c+e*(c-.35),-.1,.6,.6,.4,P,12.35);ad(new T.CylinderGeometry(.14,.24,.3,8),P,c+e*(c-.35),12.9,-.1);s(c+e*(c-.35),13.3,-.1,.27,.34,.27);ad(new T.ConeGeometry(.12,.45,8),P,c+e*(c-.35),13.8,-.1)}
B(c,.16,L+.1,.45,.35,P,8.8);B(c,.1,L,.34,.55,V,9.15);B(c,.26,L+.3,.7,.2,P,9.7);B(c,.38,L+.55,.95,.2,P,9.9);B(c,.15,L,.4,.3,P,10.1);for(const e of[-1,1])B(c+e*2.35,.34,1.95,.8,1.1,P,8.95);
B(c,.18,6.5,.5,.3,P,14.8);B(c,.1,6.3,.35,.4,V,15.1);for(const e of[-1,1])B(c+e*2.15,.3,1.8,.75,.65,P,14.95);for(let k=0;k<14;k++){const a0=Math.PI*(.14+.72*k/14),a1=Math.PI*(.14+.72*(k+1)/14),X0=-Math.cos(a0)*3.55,Y0=Math.sin(a0)*3.1,X1=-Math.cos(a1)*3.55,Y1=Math.sin(a1)*3.1;ad(new T.BoxGeometry(Math.hypot(X1-X0,Y1-Y0)+.06,.32,1).rotateZ(Math.atan2(Y1-Y0,X1-X0)),P,c+(X0+X1)/2,14.6+(Y0+Y1)/2,.05)}
RQ(c,10.7,.05,1.75,2.7,0,P);RQ(c,10.85,.08,1.35,2.3,0,'iTort');B(c,.2,2.05,.5,.18,P,13.4);for(let e=-2;e<3;e++)s(c+e*.33,13.7-Math.abs(e)*.1,.25,.2,.17,.12);tondo(c,14.35,.36,.62,P);ad(new T.TorusGeometry(.52,.1,6,16),P,c,14.35,.38);s(c,14.35,.38,.24,.3,.1);B(c,-.1,.1,.1,1.3,'iron',17.7);B(c,-.1,.6,.1,.1,'iron',18.5);s(c,17.75,-.1,.22,.22,.22);
ad(new T.CylinderGeometry(1,1,.12,20).rotateX(Math.PI/2),P,c,7.1,.12,0,[.95,1.2,1]);ad(new T.TorusGeometry(.95,.14,6,20),P,c,7.1,.18,0,[.95,1.2,1]);s(c,7.1,.14,.7,.9,.1,'iAvor');for(const e of[-1,1]){s(c+e*.95,8,.2,.25,.2,.12);s(c+e*.95,6.2,.2,.25,.2,.12)}for(let k=0;k<3;k++)B(c,.35,2.7-k*.25,1.3-k*.35,.17,'stone',-.1+k*.17);
RQ(c,.3,.05,2.35,4,0,P);RQ(c,.4,.09,1.7,3.55,0,'wood');B(c,.12,.05,.05,3.5,'pBruna',.42);for(let y=0;y<5;y++)for(let e=0;e<4;e++)RQ(c-.62+e*.415,.52+y*.68,.11,.32,.56,0,'pBruna');for(const e of[-1,1])B(c+e*1.05,.14,.28,.34,3.9,P,.35);B(c,.2,2.6,.46,.45,P,4.2);B(c,.3,2.9,.65,.14,P,4.65);for(let k=0;k<8;k++){const a=Math.PI*(k+.5)/8;ad(new T.BoxGeometry(.52,.17,.5).rotateZ(a-Math.PI/2),P,c-(-Math.cos(a))*1.15,4.8+Math.sin(a)*.72,.25)}s(c,5.1,.2,.35,.28,.14);FR=null}
