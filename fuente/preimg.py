import zipfile,io,json,math
from PIL import Image,ImageFilter
R=json.load(open('/home/claude/w/especies.json'));P=sorted([x for x in R['l'] if not x['hd'] and '-' not in x['sp']],key=lambda x:x['num']);nums=[x['num'] for x in P];assert len(set(nums))==len(nums),len(nums)
z=zipfile.ZipFile('/mnt/user-data/uploads/small_images_2.zip');A='/home/claude/dev/art/'
def load(n):
    im=Image.open(io.BytesIO(z.read(f'small_images 2/{n:03d}.png'))).convert('RGBA');b=im.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox();return im.crop(b)
REG=json.load(open('/home/claude/w/reg.json'));zr=zipfile.ZipFile('/mnt/user-data/uploads/alt_images.zip');NR={i.filename.split('/')[-1]:i for i in zr.infolist() if '__MACOSX' not in i.filename}
def loadr(f):
    im=Image.open(io.BytesIO(zr.read(NR[f]))).convert('RGBA');b=im.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox();return im.crop(b)
def fit(im,cell,m):
    k=(cell-2*m)/max(im.size);im=im.convert('RGBa').resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS).convert('RGBA');return im
h0=math.ceil(len(R['home'])/144);d0=math.ceil(R['dr']['n']/16);H=[];D=[]
ims=[load(n) for n in nums]
for x in R['l']:
    if x['sp'] in REG:P.append(x);nums.append(f"{x['num']}-{x['sp'].split('-')[1]}");ims.append(loadr(REG[x['sp']]))
for s in range(0,len(P),144):
    sh=Image.new('RGBA',(144*12,144*12))
    for j,im in enumerate(ims[s:s+144]):
        i=fit(im,144,5);sh.alpha_composite(i,((j%12)*144+(144-i.width)//2,(j//12)*144+144-5-i.height))
    f=f'h{h0+s//144}.webp';sh.save(A+f,quality=84,method=5);H.append(f);sh.convert('RGB') ;bg=Image.new('RGB',sh.size,'#dfe6f2');bg.paste(sh,(0,0),sh);bg.save(f'/home/claude/t/pre_{s//144}.jpg',quality=80)
for s in range(0,len(P),16):
    sh=Image.new('RGBA',(1600,1600))
    for j,im in enumerate(ims[s:s+16]):
        i=fit(im,400,8);i=i.filter(ImageFilter.UnsharpMask(1.6,70,2)) if max(im.size)<380 else i;sh.alpha_composite(i,((j%4)*400+(400-i.width)//2,(j//4)*400+(400-i.height)//2))
    f=f'd{d0+s//16}.webp';sh.save(A+f,quality=80,method=5);D.append(f)
json.dump({'sp':[x['sp'] for x in P],'num':nums,'h0':h0,'d0':d0,'files':H+D},open('/home/claude/w/pre.json','w'))
import os;print(len(P),H,D[0],D[-1],len(D),sum(os.path.getsize(A+f) for f in H+D)//1024,'KB',ims[0].size)

# iconos de tipo: solo el dibujo, para usarlo como máscara
t=zipfile.ZipFile('/mnt/user-data/uploads/e9e3df01-type_icons.zip');T='bug dark dragon electric fairy fighting fire flying ghost grass ground ice normal poison psychic rock steel water'.split();S=Image.new('L',(18*64,64))
import base64
for k,n in enumerate(T):
    im=Image.open(io.BytesIO(t.read(f'type_icons/{n}.png'))).convert('RGBA');c=im.getpixel((64,4));w,h=im.size;px=im.load();m=Image.new('L',im.size);q=m.load();mn=min(range(3),key=lambda i:c[i])
    for y in range(h):
        for x in range(w):
            p=px[x,y];q[x,y]=max(0,min(255,round(255*(p[mn]-c[mn])/(255-c[mn])))) if p[3]>200 and (x-63.5)**2+(y-63.5)**2<58**2 else 0
    b=m.point(lambda v:255 if v>90 else 0).getbbox();d=m.crop(b);k2=58/max(d.size);d=d.resize((max(1,round(d.width*k2)),max(1,round(d.height*k2))),Image.LANCZOS);S.paste(d,(k*64+(64-d.width)//2,(64-d.height)//2))
o=Image.new('RGBA',S.size,(255,255,255,0));o.putalpha(S);f=io.BytesIO();o.save(f,'WEBP',lossless=True,method=6);S.save('/home/claude/t/tipos.png')
css='.type::before,.attacks button[data-t] b::before,.moves button[data-t] b::before{content:"";display:inline-block;width:1em;height:1em;margin-right:.32em;vertical-align:-.12em;background:currentColor;-webkit-mask:url(data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()+') 0 0/1800% 100% no-repeat;mask:url(data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()+') 0 0/1800% 100% no-repeat}'
for k,n in enumerate(T):
    N=n.capitalize();css+=f'.type[data-t={N}]::before,button[data-t={N}] b::before{{-webkit-mask-position:{k/17*100:.3f}% 0;mask-position:{k/17*100:.3f}% 0}}'
css+='.type:not([data-t])::before,.type[data-t=Stellar]::before{display:none}.card .type::before,.type.sm::before{margin-right:.22em}\n'
open('/home/claude/w/extra7.css','w').write(css);print('css',len(css))
