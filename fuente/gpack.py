import json,os,re,base64,struct,shutil,sys
D='/home/claude/pokeapi/sprites/sprites/pokemon/other/showdown/'
SPR=json.load(open('gifmap.json'));G=json.load(open('gsp.json'));game={v['sp'] for v in G['sp']}
quita=re.compile(r'gmax|totem|^vivillon-|^deerling-|^sawsbuck-|^pikachu-|^eevee-|eternamax|^pumpkaboo-|-east|starter|zarude-dada|magearna-original|^gimmighoul-|^tatsugiri-(droopy|stretchy)$|antique|artisan')
use={s:r for s,r in SPR.items() if s in game or not quita.search(s)}
nums=sorted(set(use.values()),key=lambda r:(int(r.split('-')[0]) if int(r.split('-')[0])<10000 else 0,r))
# los 10xxx, junto a su especie
num={}
for v in G['sp']: num[SPR.get(v['sp'])]=v['num']
for s,r in use.items(): num.setdefault(r,num.get(SPR.get(s.split('-')[0]),9999))
nums=sorted(set(use.values()),key=lambda r:(num[r],int(r.split('-')[0]),r))
sz=lambda p:os.path.getsize(D+p) if os.path.exists(D+p) else 0
def bins(items,cap,mx):
    P=[];c=[];t=0
    for it,s in items:
        if c and (t+s>cap or len(c)>=mx): P.append(c);c=[];t=0
        c.append(it);t+=s
    if c: P.append(c)
    return P
fem=[r for r in nums if sz(f'female/{r}.gif')]
S={'f':bins([([f'{r}.gif'],sz(f'{r}.gif')) for r in nums],360e3,4),
   'b':bins([([f'back/{r}.gif'],sz(f'back/{r}.gif')) for r in nums],520e3,6),
   'h':bins([([f'female/{r}.gif',f'back/female/{r}.gif'],sz(f'female/{r}.gif')+sz(f'back/female/{r}.gif')) for r in fem],520e3,3),
   's':bins([([f'shiny/{r}.gif',f'back/shiny/{r}.gif']+([f'shiny/female/{r}.gif',f'back/shiny/female/{r}.gif'] if r in fem else []),sz(f'shiny/{r}.gif')+sz(f'back/shiny/{r}.gif')) for r in nums],1000e3,5)}
if __name__=='__main__':
    print(len(use),len(nums),'hembras',len(fem));T=0
    for k,P in S.items():
        n=sum(sz(p) for c in P for g in c for p in g);T+=n;print(k,len(P),'archivos',round(n/1e6,1),'MB, media',round(n/len(P)/1e3),'KB, máx',round(max(sum(sz(p) for g in c for p in g) for c in P)/1e3))
    print('total',round(T/1e6),'MB; en base64',round(T*4/3/1e6))
