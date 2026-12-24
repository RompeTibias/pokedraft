from gpack import *
O='/home/claude/dev/g/';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
ln=lambda p:json.dumps({'file':p,'src':'data:image/gif;base64,'+base64.b64encode(open(D+p,'rb').read()).decode()},separators=(',',':'))
DIR={'f':('',140),'b':('back/',110),'s':('shiny/',16),'t':('back/shiny/',14),'u':('female/',3),'v':('back/female/',1),'w':('shiny/female/',3),'x':('back/shiny/female/',1)}
idx={}
for k,(d,m) in DIR.items():
    L=[(r,ln(f'{d}{r}.gif')) for r in nums if os.path.exists(f'{D}{d}{r}.gif')];tot=sum(len(x)+2 for _,x in L);obj=tot/m;P=[];c=[];t=0;hecho=0
    for r,x in L:
        n=len(x)+2
        if c and len(P)<m-1 and t+n/2>(tot-hecho)/(m-len(P)): P.append(c);hecho+=t;c=[];t=0
        c.append((r,x));t+=n
    P.append(c)
    def mete(k,P):
        for i,c in enumerate(P): open(f'{O}{k}{i}.json','w').write('[\n'+',\n'.join(x for _,x in c)+'\n]')
        idx[k]='|'.join(' '.join(f'{r}:{len(x)}' for r,x in c) for c in P);Z=[sum(len(x)+2 for _,x in c) for c in P];print(k,len(P),'media',round(sum(Z)/len(Z)/1e3),'KB máx',round(max(Z)/1e3))
    if k=='b':
        R=P[36:];P=P[:36];mete('c',[sum(R[i:i+3],[]) for i in range(0,len(R),3)])
    mete(k,P);continue
    for i,c in enumerate(P): open(f'{O}{k}{i}.json','w').write('[\n'+',\n'.join(x for _,x in c)+'\n]')
    idx[k]='|'.join(' '.join(f'{r}:{len(x)}' for r,x in c) for c in P);Z=[sum(len(x)+2 for _,x in c) for c in P];print(k,len(P),'media',round(sum(Z)/len(Z)/1e3),'KB máx',round(max(Z)/1e3),'por paquete',round(len(L)/len(P),1))
dim=lambda p:struct.unpack('<HH',open(D+p,'rb').read(10)[6:10]) if os.path.exists(D+p) else (0,0)
dims=' '.join(','.join(map(str,[r,*dim(r+'.gif'),*dim('back/'+r+'.gif')])) for r in nums)
open('/home/claude/dev/assets/gifs-1.js','w').write('// Sprites animados de Pokémon Showdown, copiados sin cambios de github.com/PokeAPI/sprites (sprites/pokemon/other/showdown).\n// En g/*.json hay una línea por GIF, con su ruta original. Aquí, por carpeta: qué GIF van en cada paquete (separados por |) y cuántos caracteres ocupa su línea.\nexport const GIFSET='+json.dumps(idx,indent=0)+',\n// número, ancho y alto de frente, ancho y alto de espaldas\nGIFDIM=`'+dims+'`,\n// nombre en el juego y número del archivo\nGIFSP=`'+' '.join(f'{s}:{r}' for s,r in use.items())+'`;\n')
F2=sorted(os.listdir(O));print(len(F2),round(sum(os.path.getsize(O+f) for f in F2)/1e6),'MB; índice',os.path.getsize('/home/claude/dev/assets/gifs-1.js'))
