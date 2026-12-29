"""Negozi e locali: dal file del ramo dati-negozi (tipi e posizioni da OpenStreetMap, senza nomi) a mantova/negozi.json.
Uso: python3 negozi.py negozi_osm.json ../../mantova/negozi.json. Ogni voce: [x, z, categoria] in metri; le categorie sono nell'ordine di NEG in mappa.js."""
import json,sys,collections
d=json.load(open(sys.argv[1]));R={}
def m(n,*k):
    for a in k:R[a]=n
m(1,'amenity=cafe','amenity=bar');m(2,'amenity=pub');m(3,'amenity=restaurant');m(5,'amenity=ice_cream','shop=ice_cream');m(6,'shop=bakery');m(7,'shop=pastry','shop=confectionery','shop=chocolate')
m(8,'shop=convenience','shop=cheese','shop=greengrocer','shop=farm','shop=butcher','shop=seafood','shop=coffee');m(9,'shop=supermarket');m(10,'amenity=pharmacy');m(11,'shop=clothes','shop=boutique','shop=tailor','shop=bag','craft=dressmaker')
m(12,'shop=shoes');m(13,'shop=jewelry');m(14,'shop=perfumery','shop=cosmetics','shop=chemist');m(15,'shop=optician');m(16,'shop=hairdresser');m(17,'shop=books');m(18,'shop=newsagent');m(19,'shop=tobacco');m(20,'shop=florist');m(21,'amenity=bank');m(22,'amenity=post_office')
m(23,'shop=electronics','shop=computer','shop=hifi','shop=video_games','craft=electronics_repair');m(24,'shop=telecommunication','shop=mobile_phone','shop=mobile_phone_accessories','office=telecommunication');m(25,'shop=stationery','shop=copyshop');m(26,'tourism=hotel')
m(27,'shop=travel_agency','office=insurance','office=estate_agent');m(28,'shop=furniture','shop=houseware','shop=bathroom_furnishing','shop=art');m(29,'shop=laundry');m(30,'amenity=fast_food','shop=deli')
m(31,'shop=beauty','shop=bicycle','shop=pet','shop=photo','shop=toys','shop=variety_store','shop=musical_instrument','shop=sports','shop=second_hand','shop=electrical','shop=doityourself','shop=tattoo','shop=pet_grooming','shop=yes','shop=ticket','shop=rental','craft=photographer');m(0,'shop=vacant')
o=[];no=collections.Counter();vis=set()
for e in d['l']:
    t=e['t'];k=next((q+'='+t[q] for q in('shop','amenity','craft','tourism','office') if q in t),'?')
    if t.get('level') and t['level'].split(';')[0] not in('0','0.0'):continue
    if k not in R:no[k]+=1;continue
    c=R[k]
    if k in('amenity=restaurant','amenity=fast_food') and any(w in t.get('cuisine','') for w in('pizza','pinsa')) and (c==30 or t['cuisine'].startswith(('pizza','italian_pizza','pinsa'))):c=4
    x=round((e['o']-10.7935)*78500,1);z=round(-(e['a']-45.1565)*111200,1)
    if (round(x),round(z),c) in vis:continue
    vis.add((round(x),round(z),c));o.append([x,z,c])
# pareti trovate nel modello per i locali che non cadono su una casa comune (portici, palazzi disegnati a mano): negozi_pareti.json
import os
q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'negozi_pareti.json')
if os.path.exists(q):
    pa={(e[0],e[1],e[2]):e[3:8] for e in json.load(open(q))}
    for v in o:v+=pa.get(tuple(v),[])
o.sort();open(sys.argv[2],'w').write('[\n'+',\n'.join(json.dumps(v,separators=(',',':')) for v in o)+'\n]');print(len(o),d['data'],collections.Counter(v[2] for v in o));print('tralasciati',no)
