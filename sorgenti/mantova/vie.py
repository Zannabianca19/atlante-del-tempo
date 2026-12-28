# nomi di vie e piazze con il loro tracciato -> vie.json (decimetri)
from carica import *
import re
g={};ar={}
for e in E:
    t=e.get('tags') or {};n=' '.join((t.get('name') or '').split())
    if n in('Stra','bus dal gat','Dario Tassoni'):continue
    n=n.replace('Vivolo ','Vicolo ');n=n[:1].upper()+n[1:]
    if not n or not e.get('geometry') and e['type']!='relation':continue
    if t.get('highway') and not n.lower().startswith('cortile') and e.get('geometry'):
        l=pt(e['geometry']);
        if len(l)>1:g.setdefault(n,[]).append(LineString(l))
    elif re.match(r'(Piazza|Piazzale|Piazzetta|Largo)\b',n) and not t.get('building'):
        p=poly(e)
        if p is not None and not p.is_empty:ar[n]=p
for n,p in ar.items():
    if n not in g:
        q=max(p.geoms,key=lambda a:a.area) if p.geom_type=='MultiPolygon' else p
        if q.geom_type=='Polygon':g[n]=[LineString(q.exterior.coords)]
out=[]
for n,l in sorted(g.items()):
    u=unary_union(l);m=linemerge(u) if u.geom_type=='MultiLineString' else u
    L=list(m.geoms) if m.geom_type=='MultiLineString' else [m]
    out.append(dict(n=n,l=[[round(c*10) for p in a.simplify(.4).coords for c in p] for a in sorted(L,key=lambda a:-a.length)]))
open('vie.json','w').write('[\n'+',\n'.join(json.dumps(o,ensure_ascii=False,separators=(',',':')) for o in out)+'\n]')
print(len(out));print([o['n'] for o in out if not re.match(r'(Via|Viale|Vicolo|Piazza|Piazzale|Piazzetta|Largo|Strada|Corso)\b',o['n'])])
