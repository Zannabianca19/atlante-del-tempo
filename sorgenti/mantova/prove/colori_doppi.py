# nomi di materiali definiti due volte con colori diversi: il secondo ridipinge anche il primo
import re,glob,collections,os
D=collections.defaultdict(list)
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__),'../pezzi/*.js'))):
  for n,l in enumerate(open(f),1):
    for m in re.finditer(r"for\(const\[n,c\]of(\[\[.*?\]\])\)nuovo",l):
      for a,c in re.findall(r"\['(\w+)','(#\w+)'",m[1]):D[a].append((c,os.path.basename(f),n))
    for a,c in re.findall(r"nuovo\('(\w+)','(#\w+)'",l):D[a].append((c,os.path.basename(f),n))
k=0
for a,v in D.items():
  if len({c for c,_,_ in v})>1:k+=1;print(a,v)
print('nomi',len(D),'doppi',k)
