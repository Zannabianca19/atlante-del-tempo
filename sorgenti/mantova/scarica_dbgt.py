# scarica gli edifici di Mantova dal Database Geo-Topografico (Regione Lombardia, CC BY 4.0). Gira su GitHub Actions.
import json,gzip,time,urllib.request,urllib.parse
B='https://www.cartografia.servizirl.it/arcgis5/rest/services/BaseMap/DBGT_Tema0201_Edificato/MapServer'
BOX='10.752,45.138,10.826,45.177'
def g(u,q):
    d=urllib.parse.urlencode({**q,'f':q.get('f','json')}).encode()
    for i in range(5):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(u,d,{'User-Agent':'AtlanteDelTempo-Mantova3D/1.0 (github.com/Zannabianca19/atlante-del-tempo)'}),timeout=180))
            if 'error' in r:raise RuntimeError(r['error'])
            return r
        except Exception as e:
            print('riprovo',i,str(e)[:200],flush=True);time.sleep(8*(i+1))
    raise SystemExit('errore '+u)
for l in(0,3,4,5,8,9,12,15,18,19,20):
    m=g(f'{B}/{l}',{});F=[];o=0
    json.dump({'name':m['name'],'fields':[(f['name'],f.get('alias'),(f.get('domain') or {}).get('codedValues')) for f in m['fields']]},open(f'dbgt_{l}_campi.json','w'),ensure_ascii=False)
    while True:
        r=g(f'{B}/{l}/query',dict(where='1=1',geometry=BOX,geometryType='esriGeometryEnvelope',inSR=4326,outSR=4326,spatialRel='esriSpatialRelIntersects',outFields='*',returnGeometry='true',returnZ='true',geometryPrecision=7,resultOffset=o,resultRecordCount=1000,orderByFields='OBJECTID'))
        f=r.get('features',[]);F+=f;o+=len(f)
        if not f or not r.get('exceededTransferLimit') and len(f)<1000:break
        time.sleep(.5)
    gzip.open(f'dbgt_{l}.json.gz','wt').write(json.dumps(F,separators=(',',':')));print(l,m['name'],len(F),flush=True)
