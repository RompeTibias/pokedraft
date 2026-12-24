from gpack import *
from PIL import Image
O='/home/claude/dev/g/';shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
def esc(name,files):
    L=[p for p in files if os.path.exists(D+p)]
    open(O+name+'.json','w').write('[\n'+',\n'.join(json.dumps({'file':p,'src':'data:image/gif;base64,'+base64.b64encode(open(D+p,'rb').read()).decode()}) for p in L)+'\n]')
where={r:{} for r in nums}
for k,P in S.items():
    for i,c in enumerate(P):
        fs=[p for g in c for p in g];esc(f'{k}{i}',fs)
        for p in fs: where[re.sub(r'.*/|\.gif$','',p)][k]=i
dim=lambda p:struct.unpack('<HH',open(D+p,'rb').read(10)[6:10]) if os.path.exists(D+p) else (0,0)
rows=[]
for r in nums:
    w=where[r];rows.append(','.join(map(str,[r,w['f'],w['b'],w.get('h',''),w['s'],*dim(r+'.gif'),*dim('back/'+r+'.gif')])))
m=[f'{s}:{r}' for s,r in use.items()]
open('/home/claude/dev/assets/gifs-1.js','w').write('// Sprites animados de Pokémon Showdown, copiados sin cambios de github.com/PokeAPI/sprites (sprites/pokemon/other/showdown).\n// GIF: número del archivo, paquete frontal, trasero, de hembras y variocolor, y tamaños frontal y trasero.\nexport const GIF=`'+' '.join(rows)+'`,GIFSP=`'+' '.join(m)+'`;\n')
F2=sorted(os.listdir(O));print(len(F2),sum(os.path.getsize(O+f) for f in F2)/1e6,'MB; índice',os.path.getsize('/home/claude/dev/assets/gifs-1.js'))
