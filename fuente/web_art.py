# carpeta de la versión de GitHub: archivos recuperados + dibujos hechos con los zips del usuario
import json,re,os,hashlib,glob,shutil,zipfile,io,csv
from PIL import Image,ImageFilter
W='/home/claude/pokedraft/';A=W+'art/';S=W+'assets/';os.makedirs(A,exist_ok=True);os.makedirs(S,exist_ok=True)
D='/tmp/claude-tool-results/eee5027d-78fd-5a3a-b707-4aadae9038f0/'
j=json.loads(json.load(open(D+'toolu_011mpVUMry94xcKAVvYNf59K-44334132.json'))[1]['text']);F={re.sub(r'<[^>]*>','',f['path']):f.get('sha256') for f in j['files']}
H={hashlib.sha256(open(p,'rb').read()).hexdigest():p for p in glob.glob(D+'mcp-claude-artifacts-blob-*')};L=json.load(open('dónde.json'))
falta=[]
for p,h in F.items():
    if re.match(r'art/[ar]\d',p) or re.match(r'art/(d\d+|b0)\.webp',p) or re.match(r'assets/(index|match|hoops|cine|anime|smogon|battle)',p) or p=='index.html': continue
    q=L.get(p) or H.get(h)
    if q: shutil.copy(q,W+p)
    else: falta.append(p)
print('faltan',falta)
s=open('/home/claude/dev/assets/index-CM3n_42Y.js',encoding='utf8').read();i=s.index('drawing:{cell');ids=re.search(r'ids:`([^`]*)`',s[i:i+9000]).group(1).split('.')
pr=json.load(open('pre.json'))
z=zipfile.ZipFile('/mnt/user-data/uploads/small_images_2.zip');za=zipfile.ZipFile('/mnt/user-data/uploads/alt_images.zip');NA={n.split('/')[-1]:n for n in za.namelist() if n.endswith('.png') and '__MACOSX' not in n}
P='/home/claude/pokeapi/';N={r['id']:(int(r['species_id']),r['identifier']) for r in csv.DictReader(open(P+'pokemon.csv'))};SP={int(r['id']):r['identifier'] for r in csv.DictReader(open(P+'pokemon_species.csv'))}
n=lambda t:re.sub('[^a-z0-9]','',t.lower())
AL={}
for f in NA:
    m=re.match(r'(\d+)(.*)\.png',f);AL.setdefault(int(m[1]),[]).append((n(m[2]),f))
def busca(i):
    num,idn=N[i];b=n(SP[num]);x=n(idn);rest=x[len(b):] if x.startswith(b) else x
    c=[f for k,f in AL.get(num,[]) if k==x] or [f for k,f in AL.get(num,[]) if sorted(k)==sorted(x)]
    if c: return c[0]
    c=[(len(k),f) for k,f in AL.get(num,[]) if rest and all(t in k for t in re.findall(r'[a-z0-9]+',idn[len(SP[num]):]))]
    return min(c)[1] if c else None
ims=[];mal=[]
def rec(im): 
    b=im.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox();return im.crop(b) if b else im
for k in ids:
    im=None
    k0=k.split('-')[0]
    if k and int(k0)<10000: im=rec(Image.open(io.BytesIO(z.read(f'small_images 2/{int(k0):03d}.png'))).convert('RGBA'))
    elif k:
        f=busca(k)
        if f: im=rec(Image.open(io.BytesIO(za.read(NA[f]))).convert('RGBA'))
        else: mal.append((k,N[k][1]))
    ims.append(im)
print(len(ids),'dibujos; sin imagen en los zips',len(mal),mal)
json.dump([a for a,_ in mal],open('web_sin.json','w'))
def fit(im,cell,m):
    k=(cell-2*m)/max(im.size);return im.convert('RGBa').resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS).convert('RGBA')
for q in range(0,len(ims),16):
    sh=Image.new('RGBA',(1600,1600))
    for t,im in enumerate(ims[q:q+16]):
        if not im: continue
        i=fit(im,400,8);i=i.filter(ImageFilter.UnsharpMask(1.6,70,2)) if max(im.size)<380 else i;sh.alpha_composite(i,((t%4)*400+(400-i.width)//2,(t//4)*400+(400-i.height)//2))
    sh.save(f'{A}d{q//16}.webp',quality=82,method=4)
d0=pr['d0'];print('d0 de preevoluciones',d0,len(range(0,len(ims),16)))
for f in pr['files']:
    if f[0]=='d': shutil.copy('/home/claude/dev/art/'+f,A+f)
print(len(os.listdir(A)),len(os.listdir(S)),sum(os.path.getsize(A+f) for f in os.listdir(A))/1e6)
v=Image.new('RGB',(20*80,4*80),'white')
for t,i in enumerate([x for x in range(len(ids)) if ids[x] and ids[x].split('-')[0]>'1' and int(ids[x].split('-')[0])>=10000 and ims[x]][:80]):
    g=ims[i].copy();g.thumbnail((78,78));v.paste(g,((t%20)*80,(t//20)*80),g)
v.save('/home/claude/t/webart.png')
