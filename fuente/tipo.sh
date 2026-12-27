#!/bin/bash
# tipo.sh "mov1 mov2 …" tiempos ancho  -> hoja con todos
L=$(python3 -c "
import sys,json;print(json.dumps([[m,'00' if i%3 else '10',['10' if i%3 else '00']] for i,m in enumerate(sys.argv[1].split())]))" "$1")
cd /home/claude/w; ./corre.sh hoja "$L" "$2" | grep -v proxy; python3 ver.py '/home/claude/t/fx/*.png' ${4:-9} ${3:-270}
