# edifici che i dati della Regione in mappa non coprono (Cerese, Pietole, zona artigianale a sud): si leggono i tetti nella foto aerea AGEA (2 m per punto).
# Un classificatore impara dai 13.600 edifici veri dove ci sono, poi cerca tetti simili dove mancano. Ogni macchia diventa un rettangolo orientato; altezza stimata dalla superficie.
# Uso: python3 tetti_bordi.py [scrivi]   (scrive edifici con "st":1 = stimato; li toglie e rifa' da capo se ci sono gia')
import json,sys,os
import numpy as np,cv2
from sklearn.ensemble import HistGradientBoostingClassifier as H
D=os.path.dirname(os.path.abspath(__file__))+'/../../../mantova/'
A=cv2.imread(D+'orto/orto-largo.jpg');E=[b for b in json.load(open(D+'edifici.json')) if not b.get('st')]
h,w=A.shape[:2];px=lambda p:[(p[0]/10+3500)/2,(p[1]/10+1900)/2]
Y=np.zeros((h,w),np.uint8)
for b in E:
    if b.get('y',0)>=0 and not b.get('o'):cv2.fillPoly(Y,[np.round(np.array([px(p) for p in b['r'][0]])*16).astype(np.int32)],1,shift=4)
F=A.astype(np.float32);L=cv2.cvtColor(A,cv2.COLOR_BGR2LAB).astype(np.float32);G=L[...,0];ch=[L[...,0],L[...,1],L[...,2]]
for k in(3,7,15,31):
    for c in range(3):ch.append(cv2.blur(L[...,c],(k,k)))
    ch.append(np.sqrt(np.maximum(0,cv2.blur(G*G,(k,k))-cv2.blur(G,(k,k))**2)))
gx=cv2.Sobel(G,5,1,0);gy=cv2.Sobel(G,5,0,1);m=np.hypot(gx,gy);ch+=[m,cv2.blur(m,(5,5)),cv2.blur(m,(15,15))]
for dx,dy in((3,0),(-3,0),(0,3),(0,-3),(5,5),(-5,-5),(5,-5),(-5,5)):ch.append(np.roll(G,(dy,dx),(0,1))-G)
X=np.stack(ch,-1)
B=cv2.distanceTransform(1-Y,cv2.DIST_L2,5)  # distanza dagli edifici noti
zona=np.zeros((h,w),bool);zona[:int((2090+1900)/2)]=1
near=B<90
cen=np.zeros((h,w),bool);cen[(-700+1900)//2:(560+1900)//2,(-600+3500)//2:(560+3500)//2]=1 # il centro storico e' troppo fitto per insegnare le periferie
bordo=(cv2.dilate(Y,np.ones((3,3),np.uint8))-cv2.erode(Y,np.ones((3,3),np.uint8)))>0
R=np.random.default_rng(3);T=zona&~cen&~bordo&(B<160)
i1=np.flatnonzero(T&(Y>0));i0=np.flatnonzero(T&(Y==0));i1=R.choice(i1,min(len(i1),140000),False);i0=R.choice(i0,260000,False)
I=np.r_[i1,i0];XX=X.reshape(-1,X.shape[-1]);y=np.r_[np.ones(len(i1)),np.zeros(len(i0))]
c=H(max_iter=260,learning_rate=.09,max_leaf_nodes=48).fit(XX[I],y)
j0=int((1950+1900)/2);S=np.zeros((h,w),np.float32);S[j0:]=c.predict_proba(XX[j0*w:])[:,1].reshape(h-j0,w)
S=cv2.GaussianBlur(S,(3,3),0);S[A.sum(2)<30]=0
# dove finiscono i dati veri: si tiene solo cio' che sta lontano da un edificio noto
M=((S>.56)&(B>6)).astype(np.uint8);M=cv2.morphologyEx(M,cv2.MORPH_OPEN,np.ones((2,2),np.uint8))
def taglia(mask,off,out,d=0):
    n,l,st,_=cv2.connectedComponentsWithStats(mask,connectivity=4)
    for k in range(1,n):
        a=st[k,4]
        if a<13:continue
        x,y0,ww,hh=st[k,:4];q=(l[y0:y0+hh,x:x+ww]==k).astype(np.uint8);p=np.argwhere(q)[:,::-1].astype(np.float32);(cx,cy),(rw,rh),an=cv2.minAreaRect(p);rw+=1;rh+=1;pieno=a/(rw*rh)
        if pieno<.68 and a>40 and d<4:
            e=cv2.erode(cv2.copyMakeBorder(q,2,2,2,2,0),np.ones((3,3) if d else (2,2),np.uint8))
            if e.any():
                pre=len(out);taglia(e,(off[0]+x-2,off[1]+y0-2),out,d+1)
                for t in out[pre:]:
                    if len(t)==5:t[2]+=1.1 if d==0 else 1.9;t[3]+=1.1 if d==0 else 1.9
                continue
        if pieno<.5 or min(rw,rh)<3 or max(rw,rh)/min(rw,rh)>7:continue
        out.append([off[0]+x+cx+.5,off[1]+y0+cy+.5,rw*.97,rh*.97,an])
O=[];taglia(M,(0,0),O);print('tetti',len(O))
N=[];r=np.random.default_rng(5)
for cx,cy,a,b,an in O:
    q=cv2.boxPoints(((cx,cy),(a,b),an));x,z=cx*2-3500,cy*2-1900
    if z<2000 and B[min(h-1,int(cy)),min(w-1,int(cx))]<20:continue
    v=A[int(cy)-1:int(cy)+2,int(cx)-1:int(cx)+2].reshape(-1,3).mean(0);area=a*b*4;ros=v[2]-v[0]>22
    H0=(7.2 if area>550 else 6.2+r.random()*2.6 if area<330 else 7.5+r.random()*3.2) if ros or area<240 else 6.5+r.random()*2.5
    N.append((x,z,area,ros,q,H0))
print('buoni',len(N),'rossi',sum(n[3] for n in N))
o=A.copy()
for n in N:cv2.polylines(o,[np.round(n[4]).astype(np.int32)],True,(40,40,255) if n[3] else (255,80,0),1)
cv2.imwrite('/tmp/f.png',o[2100:2790,300:1700]);cv2.imwrite('/tmp/g.png',o[2300:2790,1700:3300])
json.dump([[n[0],n[1],float(n[2]),bool(n[3]),n[4].tolist(),n[5]] for n in N],open('/tmp/tetti.json','w'))

# capannoni chiari che il classificatore perde: contorni letti a mano sulla foto (punti della foto larga)
MANO=[[(755,2442),(802,2452),(790,2515),(740,2508)],[(815,2488),(850,2495),(840,2535),(807,2528)],[(1443,2615),(1525,2652),(1498,2680),(1425,2650)],[(1500,2410),(1515,2414),(1508,2452),(1496,2449)],[(1583,2550),(1616,2552),(1610,2620),(1583,2620)],[(850,2490),(897,2500),(890,2530),(845,2520)],[(795,2250),(820,2260),(805,2295),(785,2285)]]
C=[(n[0],n[1]) for n in N];K=[]
for n in N:
    q=(n[0]/2+1750,n[1]/2+950)
    if any(cv2.pointPolygonTest(np.array(m,np.float32),q,False)>=0 for m in MANO):continue
    vic=sum(1 for c in C if 0<np.hypot(c[0]-n[0],c[1]-n[1])<70)
    if not n[3] and (n[2]<60 or vic<2 and n[2]<200):continue
    if n[2]<44 and vic<3:continue
    K.append((n[4],n[2],n[3],n[5]))
K+=[(cv2.boxPoints(cv2.minAreaRect(np.array(m,np.float32))),2000.,False,7.5) for m in MANO]
V=[]
for i,(q,area,ros,H0) in enumerate(K):
    p=[[round((a*2-3500)*10),round((b*2-1900)*10)] for a,b in q]
    if np.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])>np.hypot(p[1][0]-p[2][0],p[1][1]-p[2][1]):p=p[1:]+p[:1]
    if sum(p[k][0]*p[(k+1)%4][1]-p[(k+1)%4][0]*p[k][1] for k in range(4))<0:p=[p[1],p[0],p[3],p[2]]
    b={'t':0,'y':1950,'c':i*7%6,'h':round(H0*10),'b':40,'r':[p],'st':1}
    if not ros and area>260:b['t']=2
    else:
        W=np.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])/2;m=lambda a,c:[(a[0]+c[0])/2,(a[1]+c[1])/2];a,c=m(p[0],p[1]),m(p[2],p[3]);L=np.hypot(a[0]-c[0],a[1]-c[1]);t=min(.49,W/L);e=lambda t:[round(a[0]+(c[0]-a[0])*t),round(a[1]+(c[1]-a[1])*t),round(W)]
        b['s']=e(t)+e(1-t);b['f']=[[0,4,5,3],[1,4,0],[2,5,4,1],[3,5,2]]
    V.append(b)
print('scritti',len(V),'capannoni',sum(b['t']==2 for b in V))
if 'scrivi' in sys.argv:open(D+'edifici.json','w').write('[\n'+',\n'.join(json.dumps(b,separators=(',',':')) for b in E+V)+'\n]')
