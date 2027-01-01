import re,glob,sys
n=int(sys.argv[2]) if len(sys.argv)>2 else 200
for f in sorted(glob.glob('/home/claude/atlante-del-tempo/sorgenti/mantova/pezzi/*.js')):
  s=open(f).read()
  for m in re.finditer(sys.argv[1],s): print('##',f.split('/')[-1],s.count('\n',0,m.start())+1,':',s[max(0,m.start()-n):m.end()+n].replace('\n',' ⏎ '))
