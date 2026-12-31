# parcheggi_oggi.py osm.json : aggiunge a mantova/strade.json i parcheggi in superficie di OpenStreetMap (da lanciare dopo strade_oggi.py)
# k: [tipo 0 piazzale / 1 lungo la strada, fondo (0 asfalto, 2 ciottoli, -1 non detto), contorno dm, posti [x dm, z dm, gradi della macchina]]
# f: arredo di strada nelle posizioni di OpenStreetMap {tipo:[x dm, z dm, variante]}: fon fontanelle, pan panchine (1 senza schienale), ces cestini, pal paletti (1 blocchi), pos cassette postali, tel cabine, pic tavoli da picnic, gio giochi
# Contorni veri; posti calcolati (2,5 x 5 m, corsie da 6 m) nel verso che ne fa stare di piu', o in quello indicato in VERSO guardando la foto aerea
import json,sys,math
E=json.load(open(sys.argv[1]))['elements'];F='../../mantova/strade.json';D=json.load(open(F));B=json.load(open('../../mantova/base.json'))['strade']
X=lambda o:(o-10.7935)*78500;Z=lambda a:-(a-45.1565)*111200;I=lambda v:int(round(v*10))
VERSO={}# (x,z del centro): gradi delle file
def dentro(x,z,g):
    r=False;j=len(g)-1
    for i in range(len(g)):
        a,b=g[i],g[j]
        if(a[1]>z)!=(b[1]>z) and x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]:r=not r
        j=i
    return r
def dseg(x,z,a,b):
    dx,dz=b[0]-a[0],b[1]-a[1];l=dx*dx+dz*dz;t=max(0,min(1,((x-a[0])*dx+(z-a[1])*dz)/l)) if l else 0;return math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)
SG={}
for i,(w,k,d,l) in enumerate(B):
    if k:continue
    v=D['v'].get(str(i));w=(v[2] if v and v[2] else w)/10;p=[(l[j]/10,l[j+1]/10) for j in range(0,len(l),2)]
    for a,b in zip(p,p[1:]):
        for cx in range(int(min(a[0],b[0])//40)-1,int(max(a[0],b[0])//40)+2):
            for cz in range(int(min(a[1],b[1])//40)-1,int(max(a[1],b[1])//40)+2):SG.setdefault((cx,cz),[]).append((a,b,w))
def strada(x,z,m):return any(dseg(x,z,a,b)<m for a,b,w in SG.get((int(x//40),int(z//40)),[]))
def vicina(P):# distanza media dalla strada piu' vicina
    return sum(min([dseg(x,z,a,b) for a,b,w in SG.get((int(x//40),int(z//40)),[])] or [40]) for x,z,_ in P[::3])/max(1,len(P[::3]))
def posti(g,A,lung,tipo):
    a=posti1(g,A,lung,tipo)
    if tipo:return a
    b=posti1(g,A+math.pi,lung,tipo)# le stesse file cominciando dal lato opposto: a parita', quelle verso la strada
    return b if len(b)>1.05*len(a) or len(b)>.95*len(a) and vicina(b)<vicina(a) else a
def posti1(g,A,lung,tipo):
    c,s=math.cos(A),math.sin(A);R=[(x*c+z*s,-x*s+z*c) for x,z in g];u0,u1=min(p[0] for p in R),max(p[0] for p in R);v0,v1=min(p[1] for p in R),max(p[1] for p in R);H=v1-v0;best=[]
    pw,ph=(5.6,2.1) if lung else (2.5,4.9)
    file=[[v0+H/2]] if tipo else []
    if not tipo:
        for off in(0,1.2,2.4):
            for ini in((0,11,16,27,32),(5.5,10.5,21.5,26.5)):# prima fila sul bordo, oppure due file schiena a schiena
                f=[];n=0
                while True:
                    k=[v0+off+2.5+q+n*(32 if ini[0]==0 else 32) for q in(ini[:-1] if ini[0]==0 else ini)]
                    f+=[q for q in k if q<v1-2.2];n+=1
                    if k[0]>v1:break
                file.append(f)
    for f in file:
        for du in(0,.8,1.6):
            o=[]
            for v in f:
                u=u0+du+pw/2+.15
                while u<u1:
                    m=.25 if not tipo else -.55;ok=all(dentro((u+a*(pw/2-m))*c-(v+b*(ph/2-m))*s,(u+a*(pw/2-m))*s+(v+b*(ph/2-m))*c,g) for a in(-1,1) for b in(-1,1)) if not tipo else dentro(u*c-v*s,u*s+v*c,g)
                    x,z=u*c-v*s,u*s+v*c
                    if ok and not(not tipo and strada(x,z,3.2)):o.append((x,z,A if lung else A+math.pi/2))
                    u+=pw
            if len(o)>len(best):best=o
    return best
K=[]
for e in E:
    t=e.get('tags',{})
    if e['type']!='way' or t.get('amenity')!='parking' or t.get('building') or t.get('parking') in('multi-storey','underground','rooftop'):continue
    g=[(X(p['lon']),Z(p['lat'])) for p in e['geometry']][:-1];cx=sum(p[0] for p in g)/len(g);cz=sum(p[1] for p in g)/len(g)
    if math.hypot(cx,cz)>2700:continue
    S=abs(sum(g[i-1][0]*g[i][1]-g[i][0]*g[i-1][1] for i in range(len(g)))/2);L=sorted(((math.dist(g[i-1],g[i]),math.atan2(g[i][1]-g[i-1][1],g[i][0]-g[i-1][0])) for i in range(len(g))),reverse=True)
    st=t.get('parking') in('street_side','lane');A=L[0][1];lar=S/L[0][0];P=[]
    if st and lar<9 or lar<7.2:# striscia lungo la strada: file spezzate sui lati lunghi
        lung=t.get('orientation')=='parallel' or t.get('orientation')!='perpendicular' and lar<3.6;c,s=math.cos(A),math.sin(A);P=posti(g,A,lung,1);st=True
    else:
        V=VERSO.get((round(cx),round(cz)));AA=[math.radians(V)] if V is not None else [A,A+math.pi/2]
        Q=[posti(g,a,False,0) for a in AA];P=Q[1] if len(Q)>1 and len(Q[1])>1.7*len(Q[0]) else Q[0]# di regola le file seguono il lato lungo, come si vede nella foto
    f=t.get('surface');fo=0 if f in('asphalt','concrete') else 2 if f and 'cobble' in f else 3 if f in('dirt','compacted','gravel','grass_paver') else -1
    K.append([1 if st else 0,fo,[I(v) for p in g for v in p],[[I(x),I(z),round(math.degrees(a))%180] for x,z,a in P]])
f={}
for e in E:
    t=e.get('tags',{})
    if e['type']!='node' or 'lat' not in e:continue
    a,b=t.get('amenity'),t.get('barrier');k={'drinking_water':'fon','bench':'pan','waste_basket':'ces','post_box':'pos','telephone':'tel'}.get(a) or('pal' if b in('bollard','block') else 'pic' if t.get('leisure')=='picnic_table' else 'gio' if t.get('leisure')=='playground' else None)
    if k:f.setdefault(k,[]).append([I(X(e['lon'])),I(Z(e['lat'])),1 if t.get('backrest')=='no' or b=='block' else 0])
for e in E:# parchi giochi disegnati come aree: il centro
    if e['type']=='way' and e.get('tags',{}).get('leisure')=='playground':g=e['geometry'][:-1];f.setdefault('gio',[]).append([I(X(sum(p['lon'] for p in g)/len(g))),I(Z(sum(p['lat'] for p in g)/len(g))),0])
D['f']=f;print({k:len(v) for k,v in f.items()})
D['k']=K;json.dump(D,open(F,'w'),separators=(',',':'));print('parcheggi',len(K),'posti',sum(len(k[3]) for k in K))
