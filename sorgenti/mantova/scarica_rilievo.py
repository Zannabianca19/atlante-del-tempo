# Cerca e scarica le altezze del terreno di Mantova dai servizi della Regione Lombardia. Gira su GitHub Actions.
# Primo passo: elenco dei servizi con altezze (DTM, altimetria) e licenza scritta nei metadati
import json,re,time,urllib.request,urllib.parse
UA={'User-Agent':'AtlanteDelTempo-Mantova3D/1.0 (github.com/Zannabianca19/atlante-del-tempo)'}
def g(u,q=None,raw=False,n=3):
    d=urllib.parse.urlencode(q).encode() if q else None
    for i in range(n):
        try:
            b=urllib.request.urlopen(urllib.request.Request(u,d,UA),timeout=120).read()
            return b if raw else json.loads(b)
        except Exception as e:
            err=str(e)[:160];time.sleep(3)
    print('NO',u,err,flush=True)
O=[]
for s in('arcgis','arcgis2','arcgis3','arcgis4','arcgis5','expo'):
    B=f'https://www.cartografia.servizirl.it/{s}/rest/services';r=g(B,{'f':'json'},n=2)
    if not r:continue
    S=list(r.get('services',[]))
    for f in r.get('folders',[]):S+=(g(f'{B}/{f}',{'f':'json'},n=2) or {}).get('services',[])
    print(s,len(S),flush=True)
    for x in S:
        O.append(f"{s} {x['name']} {x['type']}")
        if re.search(r'dtm|dem|altim|lidar|terren|quot|DBGT|rilievo',x['name'],re.I):
            m=g(f"{B}/{x['name']}/{x['type']}",{'f':'json'},n=2) or {}
            O.append('   '+json.dumps({k:m.get(k) for k in('description','serviceDescription','copyrightText','pixelSizeX','pixelType','capabilities','extent','minValues','maxValues')},ensure_ascii=False)[:900]);O+= [f"     {l['id']} {l['name']}" for l in m.get('layers',[])]
open('servizi.txt','w').write('\n'.join(O))
for n,u in(('meta_dtm5.xml','https://inspire-geoportal.ec.europa.eu/srv/api/records/r_lombar:dfc98d60-5f02-4a2b-8113-5ad24cc53a9c/formatters/xml'),('meta_dtm5_rl.xml','https://www.geoportale.regione.lombardia.it/geoportal/csw?getxml=%7BDFC98D60-5F02-4A2B-8113-5AD24CC53A9C%7D'),('meta_dtm5_dett.html','https://www.geoportale.regione.lombardia.it/metadati?p_p_id=detailSheetMetadata_WAR_gptmetadataportlet&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_detailSheetMetadata_WAR_gptmetadataportlet_uuid=%7BDFC98D60-5F02-4A2B-8113-5AD24CC53A9C%7D')):
    b=g(u,raw=True,n=2)
    if b:open(n,'wb').write(b)
