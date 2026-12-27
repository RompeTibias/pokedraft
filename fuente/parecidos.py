import json,sys
from collections import defaultdict
R=json.load(open(sys.argv[1]));M=json.load(open('/tmp/movs.json'))
def look(o):return tuple(sorted((k,min(v,6)//2 if v>3 else v) for k,v in o['cu'].items() if k[0]!='p'))+tuple(sorted({k for k in o['cu'] if k[0]=='p'}))
def tim(o):
    m=o['ma'][:12];return (round(o['d']/40),tuple(round((x-m[0])/30) for x in m),round(m[0]/30) if m else None)
L=defaultdict(list);T=defaultdict(list);A=defaultdict(list)
at=[k for k in R if M[k]['c']!='Status']
for k in R:L[look(R[k])].append(k)
for k in at:T[tim(R[k])].append(k);A[look(R[k])].append(k)
print('movimientos',len(R),'aspectos distintos',len(L),'| ataques',len(at),'aspectos',len(A),'tiempos',len(T))
print('grupos de aspecto:',sorted((len(v) for v in L.values() if len(v)>1),reverse=True)[:40])
if len(sys.argv)>2:
    for v in sorted(L.values(),key=len,reverse=True)[:int(sys.argv[2])]:
        if len(v)>1:print(len(v),' '.join(v))
    print('--- tiempos');
    for k,v in sorted(T.items(),key=lambda x:-len(x[1]))[:12]:print(k,len(v),' '.join(v)[:260])
