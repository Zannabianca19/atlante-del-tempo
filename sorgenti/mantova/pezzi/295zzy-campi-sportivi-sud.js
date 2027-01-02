// ---- CAMPI DA CALCIO A SUD DELLA CITTA', letti sulla foto aerea del 2024 (AGEA): posto, direzione e grandezza veri; righe secondo le misure comuni del calcio, porte e reti verosimili
{const Q=minori.campiQ;
const RI=[],P=[],pan=[],K=minori.facciate(0),{bx,M,l}=K;
for(const q of Q){const c=q.slice(0,4),cx=c.reduce((s,p)=>s+p[0],0)/4,cz=c.reduce((s,p)=>s+p[1],0)/4,d=(a,b)=>[(c[b][0]+c[(b+1)%4][0]-c[a][0]-c[(a+3)%4][0])/2,(c[b][1]+c[(b+1)%4][1]-c[a][1]-c[(a+3)%4][1])/2],A=d(0,1),B=[(c[2][0]+c[3][0]-c[0][0]-c[1][0])/2,(c[2][1]+c[3][1]-c[0][1]-c[1][1])/2],la=Math.hypot(...A),lb=Math.hypot(...B),[U,L0,W0]=la>lb?[A,la,lb]:[B,lb,la],ul=Math.hypot(...U),u=[U[0]/ul,U[1]/ul],n=[-u[1],u[0]],L=Math.min(104,L0-6)/2,W=Math.min(65,W0-5)/2,k=Math.min(1,L/50),p=(s,t)=>[cx+u[0]*s+n[0]*t,cz+u[1]*s+n[1]*t],rig=(...a)=>RI.push([a.map(e=>p(...e)),.13]);
if(q[4])pan.push([q[4],[p(-L-3,-W-3),p(L+3,-W-3),p(L+3,W+3),p(-L-3,W+3)]]);
rig([-L,-W],[L,-W],[L,W],[-L,W],[-L,-W]);rig([0,-W],[0,W]);rig(...Array.from({length:33},(_,i)=>[Math.cos(i*.19635)*9.15*k,Math.sin(i*.19635)*9.15*k]));
for(const e of[-1,1]){const a=16.5*k,b=20.15*k,a2=5.5*k,b2=9.16*k;rig([e*L,-b],[e*(L-a),-b],[e*(L-a),b],[e*L,b]);rig([e*L,-b2],[e*(L-a2),-b2],[e*(L-a2),b2],[e*L,b2]);
// porta: pali, traversa, rete come pochi fili
const g=3.66*(k<.8?.68:1),h=k<.8?2:2.44,r=Math.atan2(-n[1],n[0]),o=p(e*L,0),y=HT(...o)+.05,dd=e>0?1:-1,C='#eef0ee',f=(s,t)=>p(e*L+e*s,t);
for(const t of[-g,g]){const a=f(0,t);l.push([bx(.12,h,.12).translate(0,h/2,0),C,M(a[0],y,a[1],r)]);const b=f(1.5,t);l.push([bx(.05,h*.72,.05).translate(0,h*.36,0),C,M(b[0],y,b[1],r)])}
l.push([bx(g*2+.12,.12,.12),C,M(o[0],y+h,o[1],r)]);const bk=f(1.5,0);l.push([bx(g*2,.04,.04),C,M(bk[0],y+h*.72,bk[1],r)]);for(let i=1;i<6;i++){l.push([bx(g*2,.025,.025),'#d3d8d6',M(bk[0],y+h*.72*i/6,bk[1],r)])}for(let i=1;i<9;i++){const t=-g+g*2*i/9,z=f(1.5,t);l.push([bx(.025,h*.72,.025).translate(0,h*.36,0),'#d3d8d6',M(z[0],y,z[1],r)])}}
}
for(const[c,r]of pan)inOggi(piano([[r]],5,lay(minori.strade.lontano(minori.strade.grana2(c,['#35745a','#4c9374','#3a7c61'],811,9000,.8,1.2)),4.2),.24)).receiveShadow=true;
inOggi(nastro(RI,lay(minori.strade.lontano(minori.strade.grana2('#e9ebe4',['#d6dacf','#f6f7f2'],812,900,2,5)),4.6)));K.chiudi();minori.campi=Q.length}
