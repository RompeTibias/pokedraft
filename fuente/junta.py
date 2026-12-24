import sys;from PIL import Image,ImageDraw
vp,out,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]);L=sys.argv[4].split(',');I=[Image.open(f'/home/claude/t/cl_{vp}_{l}.png').convert('RGB') for l in L];w=int(sys.argv[5]) if len(sys.argv)>5 else 760;h=int(I[0].height*w/I[0].width);r=-(-len(I)//cols);v=Image.new('RGB',(w*cols,h*r))
for i,m in enumerate(I): v.paste(m.resize((w,h),Image.LANCZOS),((i%cols)*w,(i//cols)*h));ImageDraw.Draw(v).text(((i%cols)*w+w-120,(i//cols)*h+8),L[i],fill='white')
v.save(out,quality=90)
