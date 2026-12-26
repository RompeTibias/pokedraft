import glob,sys
from PIL import Image
L=sorted(glob.glob(sys.argv[1]));I=[Image.open(f).convert('RGB') for f in L];C=int(sys.argv[2]);w=int(sys.argv[3])
h=int(I[0].height*w/I[0].width);o=Image.new('RGB',(C*(w+4),((len(I)+C-1)//C)*(h+4)))
for k,i in enumerate(I):o.paste(i.resize((w,h)),((k%C)*(w+4),k//C*(h+4)))
o.save('/home/claude/t/hoja.jpg',quality=86);print(o.size)
