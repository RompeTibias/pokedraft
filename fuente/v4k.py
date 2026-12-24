import sys;from PIL import Image
n=sys.argv[1];m=Image.open(f'/home/claude/esc/out/{n}.webp').convert('RGB');a=[tuple(map(int,x.split(','))) for x in sys.argv[2:4]]
v=Image.new('RGB',(1500,1300));v.paste(m.resize((1500,840),Image.LANCZOS),(0,0))
for i,(x,y) in enumerate(a): v.paste(m.crop((x,y,x+750,y+460)),(i*750,840))
v.save('/home/claude/t/p4k.jpg',quality=92)
