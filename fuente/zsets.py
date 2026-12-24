# sets de Smogon de la 7.ª gen que llevan cristal Z (solo salen si la sala permite movimientos Z)
import json,re,sys,io,contextlib
import smog
from smog import SP,MV,G,conv,IT,Z,DOB,MAIN,MAS,E1,ALIAS,nid,one
R=json.load(open('reglas.json'));CR=R['cri']
J=json.load(open('movs.json'));z=Z['z']
IT.update(CR)
for k,l in J['learn'].items():
    pass
smog.G={}
with contextlib.redirect_stdout(io.StringIO()):
    src=open('smog_build.py',encoding='utf8').read();src=src[:src.index('NA=[];IS=[]')]
    ns={};exec(src,ns)
nombre=ns['nombre'];CR2=dict(CR)
out={};why={}
for name,T in G['gen7'].items():
    i=nid(name);i=ALIAS.get(i,i)
    if i not in E1:continue
    k=E1[i];C=[]
    if SP[k].get('lock'):continue
    for tier,S in T.items():
        grp=0 if tier in MAIN else 1 if tier in DOB else 2 if tier in MAS else None
        if grp is None:continue
        for n,(sn,s) in enumerate(S.items()):
            its=[nid(x) for x in one(s.get('item',[])) if nid(x) in CR]
            if not its:continue
            for it in its[:2]:
                c=conv(k,{**s,'item':it},'gen7')
                if not c or c['i']!=it:continue
                q=CR[it];M=[('hiddenpower' if m.startswith('hiddenpower') else m) for m in c['m']]
                if 'zf' in q:
                    if q['zf'] not in M or k not in q['zu']:continue
                elif not any(z['moves'][m]['t']==q['zt'] for m in M):continue
                c.update(g='gen7',tier=tier,name=sn);C.append(((0 if 'zf' in q else 1),grp,(MAIN+DOB+MAS).index(tier),n,c));break
    C.sort(key=lambda c:c[:4]);P=[]
    for c in C:
        c=c[4]
        if any(len(set(c['m'])&set(p['m']))>=3 and c['i']==p['i'] or set(c['m'])==set(p['m']) for p in P):continue
        P.append(c)
        if len(P)==3:break
    if P:
        out[k]=[]
        for c in P:
            n,d=nombre(c);z0=CR[c['i']]['n'].replace(' Z','')
            n=n if 'Z' in n.split() or 'cristal' in n.lower() else n+' con Z'
            out[k].append([n,d,c['i'],SP[k]['a'].index(c['a']),c['m'],[c['ev'][q] for q in('hp','atk','def','spa','spd','spe')],c['na'],int(c['s0'])])
json.dump(out,open('zsets.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),'Pokémon con set Z',sum(map(len,out.values())),'sets',len(json.dumps(out,ensure_ascii=False))//1024,'KB');print(out.get('charizard'),out.get('pikachu'),out.get('garchomp'),out.get('greninja'),out.get('heatran'),sep='\n')
import collections;print(collections.Counter(s[0] for v in out.values() for s in v).most_common(60))
