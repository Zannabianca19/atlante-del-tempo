// ---- VIA MAINOLDA e VICOLO STORTA guardando tre foto libere su Commons: Aleksandr Zykov (19 gennaio 2019, CC BY-SA 2.0), "ho visto nina volare" (6 settembre 2014, CC BY-SA 2.0), Massimo Telo' (6 febbraio 2018, CC BY-SA 4.0)
// Veri: il sottoportico col paracarro di pietra, la fila delle case e i loro colori, il muro con la nicchia ad arco, la casa rossa, il rampicante, la bottega verde coi lampioncini; in vicolo Storta la casa-torre di mattoni con lo spigolo tondo e le mensole oblique sotto il tetto (casa Mainolda nella scheda 1A060-00442 di Lombardia Beni Culturali; "carcere della Mainolda" nella didascalia della foto) e la casa crema coi garage. Verosimili: misure, posto esatto della casa-torre nel vicolo, finestre fuori dalle foto
{const K=minori.facciate(7.35,1),{M,PI,bx,tela,macchie,muro,lastra,l}=K,{int,muroC,fin,grata,arco,cima,plu,fas,casa,ruv}=minori.ATT,VE='#5f7f5c',BR='#6b453c',CO='#ece2cb',G0='#4b4a47';
// ======== sottoportico
{const a=[-30,-309.6],b=[-19.2,-318.9],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],r=Math.atan2(d[0],d[1]),q=new T.Shape(),y=HT(b[0],b[1]),W=2.1;q.moveTo(-W,2.6);for(let k=0;k<=14;k++){const t=-1+k/7;q.lineTo(t*1.55,2.75+.95*Math.sqrt(1-t*t))}q.lineTo(W,2.6);q.lineTo(W,8.6);q.lineTo(-W,8.6);q.lineTo(-W,2.6);
const g=new T.ExtrudeGeometry(q,{depth:L,bevelEnabled:false});l.push([g,'#a88a68',M(a[0],y,a[1],r)]);l.push([bx(4.8,.14,L+.9),'#8d4f3b',M((a[0]+b[0])/2,y+8.68,(a[1]+b[1])/2,r)]);l.push([bx(4.2,.14,.1),'#2f3033',M(b[0]+d[0]*.42,y+8.55,b[1]+d[1]*.42,r)]);l.push([bx(3.1,.03,.03),'#2a2624',M(b[0]-d[0]*.25,y+2.9,b[1]-d[1]*.25,r)]);
const x=b[0]+d[0]*.5,z=b[1]+d[1]*.5;l.push([bx(.3,1,.26),'#a39a8b',M(x,y+.5,z,r)],[new T.CylinderGeometry(.15,.15,.26,12).rotateX(PI/2),'#a39a8b',M(x,y+1,z,r)])}
// pareti del passaggio: intonaco liscio, zoccolo ruvido, una porta
{const PA=int('#b59a86','#a38873','#c4ab98',.3,140);for(const[a,b,s]of[[[-20.7,-319.5],[-30.6,-310.4],2.6],[[-29.2,-309.1],[-18,-318.3],0]]){const w=muro(a,b),L=w.L;muroC(w,0,L,-.5,8.6,PA,.24);if(s){muroC(w,0,s-.6,-.5,1.3,ruv,.3,1);muroC(w,s+.6,L,-.5,1.3,ruv,.3,1);w.p(bx(1.1,2.4,.08),'#4a5148',s,1.15,.13)}else muroC(w,0,L,-.5,1.3,ruv,.3,1)}}
// ======== lato nord-ovest: dal sottoportico a via Pastro
const ROS=int('#c9a69a','#b9948a','#d8bab0',.3,140),OCR=int('#d3b18c','#c29f78','#e0c3a2',.3,140);
{const w=muro([-13.2,-325.8],[-20.7,-319.5]),L=w.L,H=9.6;muroC(w,0,L,-.5,H,ROS);muroC(w,0,L-1.9,-.5,1.2,ruv,.2,1);w.p(bx(1,2.3,.08),'#4a5148',L-1.3,1.1,.1);for(const k of[0,1])w.p(bx(.4,.45,.2),'#26282a',L-2.3,1.3+k*.6,.14);grata(w,L-3.6,1.5,.9,2.3);grata(w,1.8,1.5,.9,2.3);for(const s of[1.8,L-3.6])fin(w,s,5.4,.95,1.8,'a','#7fa79c');cima(w,0,L,H,'#d9c8b4',G0);plu(w,4.3,H,G0)}
{const w=muro([-8.5,-330.6],[-13.2,-325.8]),L=w.L,H=10.5;muroC(w,0,L,-.5,H,OCR);muroC(w,0,L,-.5,1.3,ruv,.2,1);for(const s of[2.1,4.7]){grata(w,s,1.6,1,2.3);fin(w,s,5.3,1,1.8,'m','#7fb0a4');w.p(bx(.8,.8,.06),'#33393c',s,8.4,.1)}cima(w,0,L,H,'#dcc8a8',G0);w.p(new T.CylinderGeometry(.09,.09,H-3.2,10),'#a9623f',.35,H/2+1.4,.22);w.p(new T.CylinderGeometry(.05,.05,3,8),G0,.35,1.6,.22)}
// casa grigia con la bottega verde
const GRI=int('#d6d5cb','#c5c4b9','#e4e3da');
casa([-4.4,-335.4],[-18.5,-343.9],9,{K,n:5,c:GRI,p:'#4f7f68',po:2,y1:5,y2:8.2,pl:[.2],z:int('#a9a59a','#98948a','#b9b5aa',.3,120)});
{const w=muro([4.4,-344.8],[-4.4,-335.4]),L=w.L,H=9;muroC(w,0,L,-.5,H,GRI);const s=L-2.4;w.p(bx(3.3,3,.1),'#24382f',s,1.5,.1);w.p(bx(2.9,2.3,.06),'#1e2322',s,1.35,.17);w.p(bx(.08,2.9,.08),'#35604a',s,1.45,.2);w.p(bx(3.4,.5,.16),'#3a7556',s,3.2,.14);w.p(bx(3.4,.06,.75),'#3a7556',s,3.5,.4,.25);for(const e of[-1.9,1.9]){w.p(bx(.05,.05,.5),'#26282a',s+e,3,.3);w.p(bx(.24,.34,.24),'#e9e2c8',s+e,2.75,.55);w.p(new T.ConeGeometry(.24,.16,4).rotateY(PI/4),'#26282a',s+e,3,.55)}for(const q of[2,5])grata(w,q,1.5,1,2);for(const q of[2,5,8.2,11])fin(w,q,5,1,1.9,q===5?'c':'a','#4f7f68',{cor:CO});cima(w,0,L,H,'#dad6c8',G0);plu(w,6.7,H,'#dedcd4')}
// casa giallo pallido col rampicante, e il muro basso del cortile
{const w=muro([7.8,-348.7],[4.4,-344.8]),L=w.L,H=8;muroC(w,0,L,-.5,H,int('#e6dcb0','#d8cd9f','#efe7c4'));w.p(bx(1.1,2.3,.08),'#4f5b4c',1.2,1.1,.1);fin(w,1.4,4.7,.95,1.8,'a','#8fa39a',{cor:CO});fin(w,3.8,4.7,.95,1.8,'c','#8fa39a',{cor:CO});cima(w,0,L,H,CO,G0);for(let k=0;k<170;k++){const y=hsh(k,1,101)*4.3,r=.55+.55*Math.sin(Math.min(1,y/4.3)*PI)+.15;w.p(new T.SphereGeometry(.13+hsh(k,2,101)*.13,5,4),['#37502e','#46643a','#2c4227','#58764a'][k%4],3.9+(hsh(k,3,101)-.5)*2*r,y,.15+hsh(k,4,101)*.55*r)}}
{const w=muro([14.8,-356.1],[7.8,-348.7]),L=w.L;muroC(w,0,L,-.5,4.5,int('#dccfae','#cdbf9c','#e8dcc0'));w.p(bx(2.6,2.7,.08),'#5d6b58',3.2,1.3,.1);for(let k=-2;k<3;k++)w.p(bx(.03,2.7,.03),'#47543f',3.2+k*.5,1.3,.15);w.p(bx(L,.12,.5),'#8d4f3b',L/2,4.5,.1);grata(w,7.6,1.5,.9,1.5)}
// ======== lato sud-est
// muro color ocra con la nicchia ad arco
{const w=muro([-18,-318.3],[-10.5,-324.4]),L=w.L,H=9.5;muroC(w,0,L,-.5,H,int('#cdb795','#bba37f','#dbc8a9',.3,150));muroC(w,0,L,-.5,1.4,ruv,.2,1);w.p(new T.ShapeGeometry((()=>{const q=new T.Shape();q.moveTo(-.5,0);q.lineTo(.5,0);q.lineTo(.5,2.9);q.absarc(0,2.9,.5,0,PI,false);q.lineTo(-.5,0);return q})(),10),'#a78f6d',3.6,.3,.22);w.p(bx(.3,.45,.05),'#8a7660',6.1,4.3,.1);fin(w,7.5,5.6,.9,1.6,'a',VE);cima(w,0,L,H,'#d8c5a2',G0,{mo:1});plu(w,L-.3,H,G0)}
casa([-10.5,-324.4],[-7,-327.4],8.8,{K,n:2,c:int('#a9bd9c','#98ad8a','#b9caae'),p:'#4d6650',po:0,y2:7.7,pl:[]});
// casetta bianca col garage verde, in fondo a via Pastro (vista anche nelle foto di quella via)
{const w=muro([-7,-327.4],[-2.3,-331.7]),L=w.L,H=7.6;muroC(w,0,L,-.5,H,int('#e6e6de','#d5d5cc','#f1f1ea',.25,150));w.p(bx(3.2,.25,.2),'#b9b2a4',L/2,2.95,.1);w.p(bx(2.9,2.85,.08),'#2f4a3a',L/2,1.35,.12);for(let k=-3;k<4;k++)w.p(bx(.03,2.85,.03),'#22382b',L/2+k*.41,1.35,.17);fin(w,L*.62,4.5,1,1.5,'c','#4a7350');cima(w,0,L,H,'#dcd8cc',G0);plu(w,L-.15,H,G0)}
// casa rossa, la piu' alta: persiane verdi, cornici grigie col cappello, finestrelle sotto il tetto
{const w=casa([-2.3,-331.7],[7.5,-341.5],10.9,{K,n:5,c:int('#cf6a5c','#c05a4e','#db7b6c'),z:int('#c9c0b2','#b8ae9f','#d6cec2',.3,120),p:VE,po:2,y1:4.8,y2:8.9,cap:1,pl:[.2,5.6,13.6],ca:[9]})}
casa([7.5,-341.5],[12.8,-346.6],9.7,{K,n:3,c:int('#e6e0cd','#d7d0bb','#f0ebdc'),p:'#56775a',po:0,y1:4.6,y2:7.8,pl:[.2]});
casa([12.8,-346.6],[25.9,-359],9.1,{K,n:6,c:int('#e6cf9c','#d7be88','#efdcb2'),p:'#8a8f86',po:3,y1:4.6,y2:7.7,pl:[.2,9],cg:1});
// ======== in fondo: casa crema con le persiane brune e la serranda
const CRE=int('#e9dcae','#dacb99','#f2e8c6');
{const w=casa([28.1,-365.3],[35.3,-374.8],12.3,{K,n:4,c:CRE,p:BR,y1:5,y2:8.9,pl:[6],S:[1.5,4.6,7.6,10.4]});w.p(bx(2.7,3.1,.12),'#ddd0a8',3,1.5,.3);w.p(bx(2.4,2.9,.06),'#cfc29a',3,1.4,.36);for(let k=1;k<16;k++)w.p(bx(2.4,.025,.02),'#a99d78',3,k*.18,.4)}
casa([41.1,-356],[28.1,-365.3],12.3,{K,n:6,c:CRE,p:BR,po:2,y1:5,y2:8.9,pl:[.2,15.6],cg:1});
// ======== vicolo Storta: la casa-torre di mattoni
const MA=tela(512,512,(q,w,h)=>{q.fillStyle='#a79b8c';q.fillRect(0,0,w,h);for(let r=0;r<64;r++)for(let k=-1;k<17;k++){const n=hsh(r,(k+17)%17,102),x=k*32+(r%2)*16+hsh(r,k+2,103)*3;q.fillStyle=n<.07?'#98563f':n<.2?'#9c6650':['#8d7766','#9a8472','#7f6b5d','#a28b79','#87766a'][hsh(k+2,r,104)*5|0];q.fillRect(x+1.2,r*8+1.2,29,5.8)}macchie(q,w,h,['#4b443e','#c3b7a6'],90,.13)});
{const w=muro([11.2,-388.4],[15.8,-400]),L=w.L,H=14.7,MO='#9c8a7a',SC='#201d1c',R=.75;
muroC(w,R,L,-.5,H,MA,.2,4.2);const c=new T.CylinderGeometry(R+.1,R+.1,H+.5,16,1,true,-PI*.72,PI*1.22),u=c.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.72,u.getY(i)*(H+.5)/4.2);w.m(c,MA,R,(H-.5)/2,-R+.1);
muroC(w,R+1.2,L,-.5,.75,ruv,.26,1);
// finestre: in basso con la grata, l'oculo, quelle ad arco, le due grandi murate
for(const[s,y,a,b]of[[4.6,2.1,.75,1.25],[9,2,.9,1.7],[4.9,6.3,.55,.75],[4.7,8.6,.6,1.9]]){w.p(bx(a+.16,b+.16,.04),MO,s,y+b/2,.1);w.p(bx(a,b,.05),SC,s,y+b/2,.12);w.p(bx(a+.3,.1,.2),MO,s,y-.05,.14);if(y<3)for(let k=-1;k<2;k++)w.p(bx(.03,b,.03),'#15120f',s+k*a/4,y+b/2,.17)}
w.p(new T.CylinderGeometry(.42,.42,.05,8).rotateX(PI/2),MO,2.3,5.2,.1);w.p(new T.CylinderGeometry(.3,.3,.06,8).rotateX(PI/2),SC,2.3,5.2,.12);arco(w,2.4,8.6,.65,2.2,SC,MO,.09);
for(const s of[6.9,8.9]){arco(w,s,6.3,1.25,2.5,'#e2d6b6',MO,.16);w.p(bx(1.6,.12,.22),MO,s,6.25,.14);w.p(bx(.5,1.4,.05),'#3c3029',s+.2,7.2,.14)}arco(w,10.6,6.3,.5,2.4,'#8a7767',MO,.08);
// mensole oblique chiare e gronda profonda
for(let k=0;k<11;k++){const s=1.7+k*1.02,q=new T.Shape();q.moveTo(0,0);q.lineTo(.12,0);q.lineTo(1.25,1.75);q.lineTo(1.25,1.95);q.lineTo(0,1.95);q.lineTo(0,0);w.p(new T.ExtrudeGeometry(q,{depth:.3,bevelEnabled:false}).rotateY(-PI/2),'#dfe1dc',s+.15,H-2.1,.08);w.p(bx(.26,.16,1.5),'#4a3527',s+.5,H-.25,.75)}
w.p(bx(L+.2,.1,1.6),'#5b4032',L/2,H-.1,.72);w.p(bx(L+.3,.12,1.75),'#8d4f3b',L/2,H+.02,.75);w.p(new T.CylinderGeometry(.08,.08,L,8).rotateZ(PI/2),'#3b3a38',L/2,H-.05,1.62);w.p(new T.CylinderGeometry(.06,.06,8.2,8),'#8a5545',3.4,8.2,.22);w.p(new T.CylinderGeometry(.06,.06,H-4,8),'#3d4b4a',L-.1,H/2+1.6,.22)}
// finestra con la grata sul risvolto accanto allo spigolo
{const w=muro([12.1,-387.6],[11.2,-388.4]);muroC(w,0,w.L-.3,-.5,14.7,MA,.14,4.2);w.p(bx(.75,.7,.05),'#201d1c',.45,2,.1);for(let k=-1;k<2;k++)w.p(bx(.03,.75,.03),'#15120f',.45+k*.2,2,.15)}
// casa giallo ocra a destra: intonaco scrostato, arco
{const GI=int('#d9b878','#c8a564','#e5ca94',.28,140);for(const[a,b,n,po]of[[[7.9,-380.7],[12.1,-387.6],3,1],[[1.7,-371.8],[7.9,-380.7],4,1]])casa(a,b,14.9,{K,n,c:GI,p:'#6a6a58',po,y1:5.4,y2:9.6,pl:[.25],cod:(w,L,H)=>{for(let i=0;i<9;i++)w.p(new T.CircleGeometry(.12+hsh(i,n,105)*.2,7).scale(1,1.9,1),'#dcd9d0',L-.5-hsh(i,1,105)*.9,4.4+hsh(i,2,105)*2.6,.095)}})}
// a sinistra: casa crema col cornicione, le persiane scure e i garage coi voltini
{const w=muro([15.8,-400],[24,-424]),L=w.L,H=9.6,C1=int('#ead2a6','#dbc092','#f3dfba');muroC(w,0,L,-.5,H,C1);muroC(w,0,L,-.5,.9,ruv,.2,1);const S=[1.9,4.9,8.4,11.8,15.2,18.6,22.3];S.forEach((s,i)=>{if(i<2||i===4){arco(w,s,0,2.3,3.6,i<2?'#e3d8c4':'#4f392d','#d3c9b6',.28);w.p(bx(2.3,2.5,.06),'#5b4337',s,1.25,.14);for(let k=1;k<7;k++)w.p(bx(2.3,.03,.03),'#3c2b23',s,k*.36,.18);w.p(bx(.5,.45,.05),'#2f2b29',s,2.95,.14)}else grata(w,s,1.5,.95,1.9,{cor:CO});fin(w,s,4.5,1,1.9,i%3===1?'c':'a','#4a3a35',{cor:CO});w.p(bx(.85,.6,.05),'#33393c',s,7.75,.1)});fas(w,0,L,7.15,CO,.16,.3);fas(w,0,L,6.85,CO,.08);cima(w,0,L,H,CO,'#2c3038',{mo:1});for(const s of[3.4,13.5,L-.3])plu(w,s,H,'#6a4a40',1)}
K.chiudi()}
