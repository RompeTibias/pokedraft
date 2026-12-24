from PIL import Image
import sys
def t(fs,o,h=700):
    I=[Image.open('/home/claude/t/'+f+'.png').convert('RGB') for f in fs];I=[i.resize((i.width*h//i.height,h)) for i in I]
    s=Image.new('RGB',(sum(i.width+8 for i in I),h),'white');x=0
    for i in I: s.paste(i,(x,0));x+=i.width+8
    s.save('/home/claude/t/'+o)
for a in sys.argv[1:]:
    o,f=a.split('=');t(f.split(','),o+'.png')
