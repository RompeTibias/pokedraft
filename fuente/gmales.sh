#!/bin/bash
# gmales.sh "estados" T T2 ancho columnas fotos  (solo las primeras fotos de cada uno)
TAM=${TAM:-960x504} T=$2 T2=$3 ./males.sh "$1" 100 9 >/tmp/gm.log; grep -v "^(" /tmp/gm.log | cut -c1-400; python3 - "$4" "$5" "$6" <<'P'
import glob,sys
from PIL import Image
w,c,n=map(int,sys.argv[1:4]);s=[f for f in sorted(glob.glob('/home/claude/t/fx/*.png')) if int(f.split('_')[-1][:-4])<n]
a=Image.open(s[0]).size;h=int(w*a[1]/a[0]);S=Image.new('RGB',(w*c,h*((len(s)+c-1)//c)))
for i,f in enumerate(s):S.paste(Image.open(f).convert('RGB').resize((w,h)),((i%c)*w,(i//c)*h))
S.save('/home/claude/t/hoja.jpg',quality=88);print(S.size)
P
