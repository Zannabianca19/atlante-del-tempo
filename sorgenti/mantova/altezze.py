import json,gzip,collections
from shapely.geometry import Polygon,Point
from shapely.strtree import STRtree
X=lambda o:(o-10.7935)*78500;Z=lambda a:-(a-45.1565)*111200
def leggi(l):
    o=[]
    for f in json.load(gzip.open(f'/home/claude/m3d/dbgt/dbgt_{l}.json.gz')):
        rs=[Polygon([(X(p[0]),Z(p[1])) for p in r]) for r in f.get('geometry',{}).get('rings',[]) if len(r)>3]
        g=None
        for r in sorted(rs,key=lambda a:-a.area):
            r=r.buffer(0);g=r if g is None else g.symmetric_difference(r)
        if g is not None and not g.is_empty and g.area>1:o.append((g,f['attributes'],f['geometry']['rings'][0][0][2:]))
    return o
