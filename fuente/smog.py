import json,re,collections
Z=json.load(open('/home/claude/w/zz.json'));z=Z['z'];SP=z['species'];MV=list(z['moves']);IT={**z['items'],**json.load(open('/home/claude/w/items6.json'))};OR=json.load(open('/home/claude/w/z.json'))['species'];AB=z['abilities'];D='/home/claude/pkmn/smogon/data/sets/'
nid=lambda s:re.sub(r'[^a-z0-9]','',str(s).lower().replace('é','e'))
G={g:json.load(open(D+f'{g}.json')) for g in['gen9','champions','gen8','gen7','gen6','gen5','gen4','gen3']}
MAIN=['ou','ubers','uu','ru','nu','pu','zu','nationaldex','nationaldexubers','nationaldexuu','nationaldexru','ubersuu','anythinggoes','bdspou','nfe'];DOB=['doublesou','vgc2026','vgc2025','vgc2024','vgc2023','nationaldexdoubles','vgc2022','vgc2021','vgc2020','vgc2019','vgc2018','vgc2017','vgc2016','vgc2014','vgc2013','vgc2012','vgc2011','vgc2010','vgc2009','battlestadiumdoubles','battlespotdoubles'];MAS=['battlestadiumsingles','battlespotsingles','monotype','nationaldexmonotype','1v1','dreamworldou','lc','lclevel100']
TN={'ou':'OU','ubers':'Ubers','uu':'UU','ru':'RU','nu':'NU','pu':'PU','zu':'ZU','nationaldex':'National Dex','nationaldexubers':'National Dex Ubers','nationaldexuu':'National Dex UU','nationaldexru':'National Dex RU','ubersuu':'Ubers UU','anythinggoes':'Anything Goes','bdspou':'BDSP OU','nfe':'NFE','doublesou':'Dobles OU','nationaldexdoubles':'National Dex dobles','battlestadiumdoubles':'Battle Stadium dobles','battlespotdoubles':'Battle Spot dobles','battlestadiumsingles':'Battle Stadium','battlespotsingles':'Battle Spot','monotype':'Monotype','nationaldexmonotype':'National Dex Monotype','1v1':'1 contra 1','dreamworldou':'Dream World OU','lc':'Little Cup','lclevel100':'Little Cup'}
for y in range(2009,2027):TN[f'vgc{y}']=f'VGC {y}'
E1={n:k for k,v in SP.items() for n in[nid(v['en']),k]};MG={}
for k,L in Z['megas'].items():
    for m,i in L:MG[m]=(k,i)
MG['kyogreprimal']=('kyogre','blueorb');MG['groudonprimal']=('groudon','redorb')
ALIAS={'greninjabond':'greninja','sinistchamasterpiece':'sinistcha','mausholdfour':'maushold','zarudedada':'zarude','keldeoresolute':'keldeo','gimmighoulroaming':'gimmighoul','tatsugiristretchy':'tatsugiri'}
one=lambda v:v if isinstance(v,list) else [v]
miss=collections.Counter();why=collections.Counter()
def conv(k,s,g,forzado=None):
    v=SP[k];mv={MV[i] for i in v['mv']};M=[]
    for slot in s['moves']:
        o=[nid(x) for x in one(slot)];o=['hiddenpower' if x.startswith('hiddenpower') else x for x in o];p=[x for x in o if x in mv and x not in M]
        if not p:why['mov']+=1;miss['mov '+o[0]]+=x_new(o,mv);return None
        M.append(p[0])
    if not M:return None
    if len(M)<4 and len(mv)>=4:why['pocos']+=1;return None
    ab=[nid(x) for x in one(s.get('ability',[]))];a=next((x for x in ab if x in v['a']),None) if ab else v['a'][0]
    if not a:
        if forzado or len(v['a'])==1:a=v['a'][0]
        else:why['hab']+=1;return None
    own={i for m,i in Z['megas'].get(k,[])}|({'blueorb'} if k=='kyogre' else set())|({'redorb'} if k=='groudon' else set())
    if v.get('lock'):i=v['sets'][0]['i']
    elif forzado:i=forzado
    else:
        it=[{'stick':'leek','griseousorb':'griseouscore','adamantorb':'x'}.get(nid(x),nid(x)) for x in one(s.get('item',[]))];p=[x for x in it if x in IT and (not re.search(r'ite[xyz]?$|(blue|red)orb$',x) or x in own or x in('lifeorb','flameorb','toxicorb','eviolite','adamantorb','lustrousorb','griseousorb'))]
        if not p:
            for x in it:miss['obj '+x]+=1
            why['obj']+=1;return None
        i=p[0]
    ev=one(s.get('evs',{}))[0] or {}
    if isinstance(ev,list):ev=ev[0]
    ev={q:int(ev.get(q,0)) for q in['hp','atk','def','spa','spd','spe']}
    if g=='champions' or (max(ev.values())<=32 and sum(ev.values())<=66 and sum(ev.values())>0):
        ev={q:(0 if n<=0 else min(252,8*n-4)) for q,n in ev.items()}
        while sum(ev.values())>508:
            q=min((q for q in ev if ev[q]),key=lambda q:ev[q]);ev[q]-=4
    if sum(ev.values())>510 or max(ev.values())>252:why['evs']+=1;return None
    na=one(s.get('nature','Serious'))[0]
    iv=(one(s.get('ivs',{})) or [{}])[0] or {};sp0=iv.get('spe')==0
    te=[x for x in one(s.get('teratypes',[])) if x in Z['sn']];t=te[0] if te else v['t'][0]
    if k.startswith(('ogerpon','terapagos')):t=v['sets'][0]['t']
    return {'m':M,'a':a,'i':i,'t':t,'ev':ev,'na':na,'s0':sp0}
def x_new(o,mv):return 1
out={};orden={g:n for n,g in enumerate(G)}
cand=collections.defaultdict(list)
for g,data in G.items():
    for name,T in data.items():
        i=nid(name);f=None;i=ALIAS.get(i,i)
        dest=([MG[i]] if i in MG else [])+([(E1[i],None)] if i in E1 else [])
        if not dest:miss['esp '+name]+=1;continue
        for (k,f),(tier,S) in[(a,b) for a in dest for b in T.items()]:
            grp='m' if tier in MAIN else 'd' if tier in DOB else 's' if tier in MAS else None
            if not grp:continue
            for sn,s in S.items():
                if s.get('level') and one(s['level'])[0]<40 or re.search(r'level 1\b|FEAR',sn,re.I):continue
                c=conv(k,s,g,f)
                if c:c.update(g=g,tier=tier,grp=grp,name=sn,mega=c['i'] in {i for m,i in Z['megas'].get(k,[])});cand[k].append(c)
# las megas sueltas usan los sets de Smogon que llevan su piedra
for m,(b,i) in MG.items():
    if m not in SP or not SP[m].get('mega'):continue
    ya={(tuple(c['m']),c['tier'],c['g']) for c in cand[m]};rm=SP[m].get('rm')
    for c in cand[b]:
        if (c['i']==i if i else rm in c['m']) and (tuple(c['m']),c['tier'],c['g']) not in ya:cand[m].append({**c,'mega':False})
R={'m':lambda c:MAIN.index(c['tier']),'d':lambda c:DOB.index(c['tier']),'s':lambda c:MAS.index(c['tier'])}
def pick(k):
    L=cand[k]
    for n,c in enumerate(L):
        go=orden[c['g']];gg={'m':0,'d':1,'s':2}[c['grp']];lc=c['tier'] in('lc','lclevel100');c['w']=((0 if c['g']=='gen9' else 1 if c['g']=='champions' else go)*10+(gg*3)+(25 if lc else 0)+(4 if c['tier'].startswith('nationaldex') else 0),R[c['grp']](c),n)
    P=[];cnt=collections.Counter()
    def igual(a,b):return len(set(a['m'])&set(b['m']))>=len(a['m'])-(1 if a['i']==b['i'] else 0)
    def mete(c):
        if any(igual(c,p) for p in P):return False
        P.append(c);cnt[c['grp']]+=1;cnt['mega']+=c['mega'];return True
    for c in sorted(L,key=lambda c:c['w']):
        v=c['g'] in('gen9','champions')
        if len(P)>=9:break
        if v and c['grp']=='m' and cnt['m']<5:mete(c)
        elif v and c['grp']=='d' and cnt['d']<3:mete(c)
        elif v and c['grp']=='s' and cnt['s']<2 and len(P)<7:mete(c)
        elif not v and len(P)<5 and cnt[c['grp']]<4:mete(c)
    if k in Z['megas']:
        for m,i in Z['megas'][k]:
            if any(p['i']==i for p in P):continue
            for c in sorted((c for c in L if c['i']==i),key=lambda c:c['w']):
                if mete(c):break
    P.sort(key=lambda c:({'m':0,'s':1,'d':2}[c['grp']]+(.5 if c['mega'] else 0),c['w']))
    return P
for k in SP:
    p=pick(k)
    if p:out[k]=p
if __name__=='__main__':
    print('con sets de Smogon',len(out),'de',len(SP),'| total',sum(map(len,out.values())));print(collections.Counter(len(v) for v in out.values()));print('gen',collections.Counter(c['g'] for v in out.values() for c in v));print(why);print([x for x in miss.most_common(400) if x[0][:3]=='obj'][:60]);print([x for x in miss if x[:3]=='esp' ][:0],len([x for x in miss if x[:3]=='esp']));print('sin:',len([k for k in SP if k not in out]),[k for k in SP if k not in out and not SP[k].get('nfe')])
    names=collections.Counter(c['name'] for v in out.values() for c in v);print(len(names),[n for n,_ in names.most_common(200)])
