import json,os
from gmap import *
A={'taurospaldeacombat':10250,'taurospaldeablaze':10251,'taurospaldeaaqua':10252,'basculegionf':10248,'greninjabond':10116,'meowsticf':10025,'necrozmaduskmane':10155,'necrozmadawnwings':10156,'indeedeef':10186,'oinkolognef':10254,'squawkabillywhite':10262,'squawkabillyblue':10260,'squawkabillyyellow':10261,'darmanitangalar':10177,'miniormeteor':774,'mimikyutotem':778,'mimikyubustedtotem':10143,'rockruffdusk':744,'mausholdfour':925,'frillish':592,'pumpkaboo':710}
N={v['k']:v for v in sp['sp']}
for k,v in A.items():
    if str(v) in F: M[k]=str(v)
bases={v['sp']:v['num'] for v in sp['sp']}
for k,v in sp['extra'].items():
    if k in M or k in N: continue
    r=None
    for x in(k,n(v['sp'])):
        if x in ids: r=ids[x];break
        if x in forms: p,fi=forms[x];r=f'{p}-{fi}' if f'{p}-{fi}' in F else p;break
    if r and r in F: M[k]=r;N[k]=v
SPR={}  # por nombre de dibujo (sp) del juego
for k,r in M.items():
    v=N.get(k) or sp['extra'][k]
    SPR.setdefault(v['sp'],r)
falta=[v['sp'] for v in sp['sp'] if v['sp'] not in SPR]
json.dump(SPR,open('gifmap.json','w'))
if __name__=='__main__':
    print(len(SPR),len(set(SPR.values())),'faltan',len(falta),falta)
    from PIL import Image,ImageDraw
    X=[(s,r) for s,r in SPR.items() if int(r.split('-')[0])>=10000 or '-' in r]
    print(len(X))
    for q in range(0,len(X),120):
        W=Image.new('RGB',(15*104,8*112),'white');d=ImageDraw.Draw(W)
        for i,(s,r) in enumerate(X[q:q+120]):
            im=Image.open(D+r+'.gif').convert('RGBA');im.thumbnail((96,86));x,y=(i%15)*104,(i//15)*112;W.paste(im,(x+(100-im.width)//2,y+86-im.height),im);d.text((x+2,y+88),s[:17],fill='black');d.text((x+2,y+98),r,fill='red')
        W.save(f'/home/claude/t/map{q//120}.png')
