import json,re
from collections import defaultdict
R=json.load(open('/tmp/h1.json'));M=json.load(open('/tmp/movs.json'))
def tim(o):
    m=o['ma'][:12];return (round(o['d']/40),tuple(round((x-m[0])/30) for x in m),round(m[0]/30) if m else None)
T=defaultdict(list)
for k in R:
    if M[k]['c']!='Status':T[tim(R[k])].append(k)
used=set(T);p='/home/claude/w/vfx_guion.js';t=open(p,encoding='utf8').read();n=0
for key,v in list(T.items()):
    for k in v[1:]:
        done=False
        for da,dc in [(0,48),(32,0),(0,-48),(-32,0),(32,48),(-32,-48),(32,-48),(-32,48),(0,96),(64,0),(64,48),(-64,0),(0,-96),(64,96),(-64,48),(96,0),(0,144),(96,48),(-64,-48),(64,144),(0,192),(32,144),(-32,96),(96,96),(32,-96),(-32,-96),(128,0),(128,48)]:
            o=R[k];nk=(round((o['d']+da+dc)/40),key[1],None if key[2] is None else round((o['ma'][0]+da)/30))
            if nk in used:continue
            m=re.search(r'^('+k+r' [^|]*\| )(\d+)( \S+ \S+ )(\d+)',t,re.M)
            if not m:continue
            a,c=int(m[2])+da,int(m[4])+dc
            if a<90 or c<340:continue
            t=t[:m.start()]+m[1]+str(a)+m[3]+str(c)+t[m.end():];used.add(nk);n+=1;done=True;break
        if not done:print('no',k,key)
open(p,'w',encoding='utf8').write(t);print(n)
