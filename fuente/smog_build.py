import json,re,collections
from smog import out,SP,MV,IT,TN,Z,OR
from smog_tr import tr,TY,D,N
GN={'gen9':'9.ª gen','champions':'Pokémon Champions','gen8':'8.ª gen','gen7':'7.ª gen','gen6':'6.ª gen','gen5':'5.ª gen','gen4':'4.ª gen','gen3':'3.ª gen'}
BO='dragondance swordsdance nastyplot calmmind quiverdance bulkup shellsmash bellydrum irondefense agility rockpolish shiftgear curse coil growth tailglow workup honeclaws cosmicpower trickroom stealthrock spikes stickyweb toxicspikes substitute rapidspin defog batonpass raindance sunnyday'.split()
z=Z['z']
def nombre(c):
    s=c['name'];team=None
    if 'monotype' in c['tier']:
        m=re.search(r'\s*\((\w+)\)\s*$',s)
        if m and m[1].lower() in TY:team=TY[m[1].lower()];s=s[:m.start()]
    n=tr(s)
    if not n:
        for p in re.findall(r'[\(\[]([^\)\]]+)[\)\]]',s):
            n=tr(p) if p.lower() not in TY else None
            if n:break
    if not n:
        n=next((z['moves'][b]['n'] for b in BO if b in c['m']),None) or (IT[c['i']]['n'] if c['i'].startswith('choice') or c['i']=='assaultvest' else None)
        if not n:n='Cuatro ataques' if all(z['moves'][m]['c']!='Z' for m in c['m']) else 'Defensivo' if c['ev']['def']+c['ev']['spd']>200 else 'Ofensivo'
    n=n[0].upper()+n[1:]
    if len(n)>46:n=re.split(r', | y | \(',n)[0]
    t=TN[c['tier']]
    return n,(f"{t}, equipo {team}" if team else t)+', '+GN[c['g']]
NA=[];IS=[];NM=[];DS=[];ix=lambda L,v:L.index(v) if v in L else (L.append(v) or len(L)-1);S={};keep={}
ST={i for L in Z['megas'].values() for m,i in L if i}|{'blueorb','redorb'}
for k,P in out.items():
    v=SP[k];orig=k in OR and not v.get('nfe');base=not v.get('mega')
    if base:P=sorted(P,key=lambda c:c['i'] in ST and k not in(),) if all(c['i'] in ST for c in P)==False and P[0]['i'] in ST else P
    keep[k]=0
    if base and all(c['i'] in ST for c in P):keep[k]=-1      # hace falta uno sin megapiedra delante
    elif orig and len(P)<4:keep[k]=4-len(P)
    A=[]
    for c in P:
        n,d=nombre(c);A.append([ix(NM,n),ix(DS,d),ix(IS,c['i']),v['a'].index(c['a']),Z['sn'].index(c['t']) if c['t'] in Z['sn'] else -1,[MV.index(m) for m in c['m']],[c['ev'][q] for q in('hp','atk','def','spa','spd','spe')],ix(NA,c['na']),int(c['s0'])])
    S[k]=A
it6=json.load(open('items6.json'));it6={k:v for k,v in it6.items() if k in IS}
data={'N':NM,'D':DS,'I':IS,'A':NA,'S':S,'K':{k:n for k,n in keep.items() if n},'X':it6,'T':sorted(ST)}
js='// Sets de Smogon (www.smogon.com/dex), sacados de los datos públicos de pkmn/smogon (licencia MIT del recopilador).\nexport const SMOGON=JSON.parse(`'+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('\\','\\\\').replace('`','\\`')+'`);\n'
open('/home/claude/dev/assets/smogon-1.js','w',encoding='utf8').write(js)
print(len(S),'Pokémon',sum(map(len,S.values())),'sets',len(js)//1024,'KB','nombres',len(NM),'items nuevos',list(it6),'naturalezas',NA);print(collections.Counter(keep.values()))
for k in ['charizard','garchomp','pikachu','bulbasaur','venusaurmega','garganacl','blissey','rayquaza','kyogre','eevee','feraligatr']:
    print(k,keep.get(k),[(NM[a[0]],DS[a[1]],IS[a[2]]) for a in S.get(k,[])])
