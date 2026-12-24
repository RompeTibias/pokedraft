import sys;from PIL import Image
L=sys.argv[1].split(',');w=960;h=538;c=2;r=-(-len(L)//c);v=Image.new('RGB',(w*c+8*(c-1),h*r+8*(r-1)),'#17171f')
for i,n in enumerate(L):
    m=Image.open(f'/home/claude/esc/out/{n}.webp').convert('RGB').resize((w,h),Image.LANCZOS);v.paste(m,((i%c)*(w+8) if not(i==len(L)-1 and len(L)%2) else (w+8)//2,(i//c)*(h+8)))
v.save('/home/claude/envio/escenarios.jpg',quality=90)
