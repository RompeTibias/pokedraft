import re,json,sys
M=json.load(open('/tmp/movs.json'));t=open('/home/claude/w/vfx_guion.js',encoding='utf8').read()
H=set(re.findall(r'^([a-z0-9]+) [^|\n]*\|',t,re.M));print('escritos',len(H),'desconocidos',[h for h in H if h not in M])
from collections import defaultdict
D=defaultdict(list)
for k,m in M.items():
    if k not in H:D[('S ' if m['c']=='Status' else '')+m['t']].append(k+(str(m['b']) if m['b'] else ''))
for t,L in D.items():
    if (len(sys.argv)>1)==t.startswith('S '):print('##',t,len(L),' '.join(L))
