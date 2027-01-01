import json,sys
B=json.load(open('/home/claude/atlante-del-tempo/mantova/edifici.json'))
for i in map(int,sys.argv[1:]):
  b=B[i];print(i,{k:v for k,v in b.items() if k!='r'},[(round(x/10,1),round(z/10,1)) for x,z in b['r'][0]])
