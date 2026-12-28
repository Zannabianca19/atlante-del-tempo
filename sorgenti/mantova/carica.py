import json,math
from shapely.geometry import Polygon,LineString,Point,MultiPolygon
from shapely.ops import unary_union,polygonize,linemerge
X=lambda o:(o-10.7935)*78500*1.0
Z=lambda a:-(a-45.1565)*111200
d=json.load(open('/home/claude/m3d/osm.json'));E=d['elements']
pt=lambda g:[(X(p['lon']),Z(p['lat'])) for p in g if p]
def poly(e):
    if e['type']=='way':
        g=pt(e['geometry']);return Polygon(g).buffer(0) if len(g)>3 and g[0]==g[-1] else None
    o=[];i=[]
    for m in e.get('members',[]):
        if m['type']=='way' and m.get('geometry'):(i if m['role']=='inner' else o).append(LineString(pt(m['geometry'])))
    if not o:return None
    A=unary_union(list(polygonize(unary_union(o))));
    if i:A=A.difference(unary_union(list(polygonize(unary_union(i)))))
    return A.buffer(0)
