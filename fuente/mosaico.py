import sys;from PIL import Image
out=sys.argv[1];W=int(sys.argv[2]);H=int(sys.argv[3]);v=Image.new('RGB',(W,H),'#333');x=y=0;rh=0
for a in sys.argv[4:]:
    f,w=a.split(':');m=Image.open(f'/home/claude/t/{f}.png').convert('RGB');w=int(w);h=int(m.height*w/m.width);m=m.resize((w,h),Image.LANCZOS)
    if x+w>W: x=0;y+=rh+8;rh=0
    m=m.crop((0,0,w,max(1,min(h,H-y))));v.paste(m,(x,y));x+=w+8;rh=max(rh,m.height)
v.save(out,quality=90)
