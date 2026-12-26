import glob,sys
from PIL import Image
L=sorted(glob.glob('/home/claude/t/fx/*.png'));F={}
for f in L:F.setdefault(f.split('/')[-1][:2],[]).append(Image.open(f).convert('RGB'))
w,h=next(iter(F.values()))[0].size;c=max(map(len,F.values()));o=Image.new('RGB',(c*(w+4),len(F)*(h+4)))
for i,k in enumerate(sorted(F)):
    for j,im in enumerate(F[k]):o.paste(im,(j*(w+4),i*(h+4)))
m=float(sys.argv[1]) if len(sys.argv)>1 else 2400
if o.width>m:o=o.resize((int(m),int(o.height*m/o.width)),Image.LANCZOS)
o.save('/home/claude/t/hoja.jpg',quality=88);print(o.size)
