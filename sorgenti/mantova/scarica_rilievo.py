# scarica le altezze misurate del terreno di Mantova dal Database Geo-Topografico (Regione Lombardia, CC BY 4.0), strato 05 Orografia:
# punti quotati (32), linee di rottura del terreno (33), curve di livello (31), scarpate (40). Gira su GitHub Actions
import json,gzip,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
B='https://www.cartografia.servizirl.it/arcgis5/rest/services/BaseMap/DBGT_Strato05_Orografia/MapServer'
BOX='10.750,45.130,10.838,45.183'
def g(u,q):
    d=urllib.parse.urlencode({**q,'f':'json'}).encode()
    for i in range(6):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(u,d,{'User-Agent':'AtlanteDelTempo-Mantova3D/1.0 (github.com/Zannabianca19/atlante-del-tempo)'}),timeout=90))
            if 'error' in r:raise RuntimeError(r['error'])
            return r
        except Exception as e:print('riprovo',i,str(e)[:200],flush=True);time.sleep(4*(i+1))
    raise SystemExit('errore '+u)
for l in(32,33,31,40):
    m=g(f'{B}/{l}',{});Q=dict(where='1=1',geometry=BOX,geometryType='esriGeometryEnvelope',inSR=4326,spatialRel='esriSpatialRelIntersects')
    ids=sorted(g(f'{B}/{l}/query',{**Q,'returnIdsOnly':'true'}).get('objectIds') or [])
    print(l,m['name'],len(ids),[f['name'] for f in m['fields']],flush=True)
    P=[ids[i:i+900] for i in range(0,len(ids),900)]
    f=lambda p:g(f'{B}/{l}/query',dict(objectIds=','.join(map(str,p)),outSR=4326,outFields='*',returnGeometry='true',returnZ='true',geometryPrecision=7)).get('features',[])
    with ThreadPoolExecutor(4) as E:F=[x for r in E.map(f,P) for x in r]
    gzip.open(f'oro_{l}.json.gz','wt').write(json.dumps(F,separators=(',',':'),ensure_ascii=False));print('  scaricati',len(F),flush=True)
