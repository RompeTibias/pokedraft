for n in n1 n2; do node z2.cjs $n 2>&1 | grep -v "proxy\|google\|GL Driver\|allowed\|AudioContext\|Canvas2D\|README\|If a host" | grep "ERROR\|errores\|no veo\|FALLO\|se ha"; done
python3 - <<'P'
from PIL import Image
D='/home/claude/t/z2_'
a=[Image.open(D+f'{n}_h.png').convert('RGB').crop((0,60,930,530)) for n in('n1','n2')];b=[Image.open(D+f'{n}_g.png').convert('RGB') for n in('n1','n2')];b=[i.crop((0,0,i.width,i.height//2+140)).resize((390,int(390*(i.height//2+140)/i.width))) for i in b]
o=Image.new('RGB',(930+10+390*2+10,950),'white');o.paste(a[0],(0,0));o.paste(a[1],(0,480));o.paste(b[0],(940,0));o.paste(b[1],(1340,0));o.save('/tmp/a6.png')
P
