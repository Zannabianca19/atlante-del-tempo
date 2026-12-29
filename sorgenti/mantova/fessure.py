"""Muri in comune non coperti fino in fondo dal vicino: scrive in edifici.json il campo "u" = [lato, inizio, fine, ...]
(lato contato su tutti gli anelli, inizio e fine da 0 a 1). mappa.js (pezzi/200) li chiude con un muro.
Da rilanciare se cambiano le piante in edifici.json. Uso: python3 fessure.py"""
import json,math
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
F='../../mantova/edifici.json';E=json.load(open(F))
P=[Polygon(b['r'][0],b['r'][1:]).buffer(0) for b in E];T=STRtree(P);n=0;tot=0
for i,b in enumerate(E):
    b.pop('u',None);p=b.get('p') or [];u=[];R=[(a,r[(k+1)%len(r)]) for r in b['r'] for k,a in enumerate(r)]
    for s,h in zip(p[::2],p[1::2]):
        if s>=len(R) or not h:continue
        a,c=R[s];L=math.dist(a,c)
        if L<4:continue
        l=LineString([a,c])
        for j in T.query(l.buffer(6)):
            if j!=i:l=l.difference(P[j].buffer(3.5))
            if l.is_empty:break
        for g in getattr(l,'geoms',[l]):
            if g.is_empty or g.length<4:continue
            t=sorted(Point(a).distance(Point(q))/L for q in(g.coords[0],g.coords[-1]))
            # il margine di 35 cm preso intorno al vicino si riprende, cosi' il muro arriva a toccarlo
            t=[max(0,t[0]-3.5/L),min(1,t[1]+3.5/L)];u+=[s,round(t[0],3),round(t[1],3)];n+=1;tot+=g.length/10
    if u:b['u']=u
open(F,'w').write('[\n'+',\n'.join(json.dumps(b,separators=(',',':')) for b in E)+'\n]');print(n,'tratti,',round(tot),'m')
