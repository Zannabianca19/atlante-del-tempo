import json,re,unicodedata
ev=json.loads(open('data.js').read()[len('const EV='):].rstrip().rstrip(';'))+json.load(open('extra.json'))
ev=sorted(ev,key=lambda e:(e[0],e[1]))
rd=json.load(open('read.json'));rd.update(json.load(open('summa.json')))
R=['I','II','III','IV','V','VI','VII','VIII','IX']
def n(s):return unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
paras=[]
for k,v in rd.items():
    for p in re.findall(r'<p[^>]*>(.*?)</p>',v['html'],re.S):
        t=re.sub('<[^>]+>','',p).strip()
        if len(t)>120:paras.append((k,t,n(t)))
STOP=set('della delle degli dello nella nelle sulla come anche dopo prima sono primo prima prime primi grande grandi nasce nascono inizia viene fine guerra'.split())
def keys(e):
    w=re.findall(r"[\wÀ-ÿʻ]+",e[3])
    caps=[x for x in w if x[0].isupper() and len(x)>2]
    long=[x for x in w if len(x)>5 and n(x) not in STOP]
    return list(dict.fromkeys(caps+long))
def years(e):
    out=set()
    for y in {e[0],e[1]}:
        if -5000<y<2030:out.add(str(abs(y)))
    return out
def pref(e):
    d=e[7];m=re.match(r'cap\.\s*(\d)',d)
    if m:return ['cap-'+m.group(1)]
    m=re.findall(r'perc\.?\s*(\d+)',d)
    if m:return ['perc-'+x for x in m]
    m=re.match(r'summa\s+(.+)',d)
    if m:return ['summa-%d'%(R.index(r)+1) for r in re.split(r'[\s,e]+',m.group(1)) if r in R]
    return []
def best(e,k=2):
    ks=keys(e);ys=years(e);pr=pref(e);sc=[]
    for key,t,nt in paras:
        s=0
        for x in ks:
            if n(x) in nt:s+=3 if x[0].isupper() else 1.5
        for y in ys:
            if re.search(r'\b'+y+r'\b',t):s+=2
        if key in pr:s*=1.6
        if s>0:sc.append((s,key,t))
    sc.sort(key=lambda x:-x[0])
    return sc[:k],ks
if __name__=='__main__':
    import random;random.seed(3)
    for e in random.sample(ev,8):
        b,ks=best(e);print('\n###',e[2],'|',e[3],'|',e[7],ks)
        for s,k,t in b:print(' %.1f %s: %s'%(s,k,t[:220]))
