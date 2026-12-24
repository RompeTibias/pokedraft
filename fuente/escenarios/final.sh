#!/bin/bash
cd /home/claude/esc; mkdir -p out; W=3840; H=2150
for e in $1; do s=${e%:*}; n=${e#*:}; gcc -O3 -march=native -ffast-math -w -o f_$s e_$s.c -lm -lpthread && SECONDS=0 && DEN=${DEN:-2} ./f_$s $W $H $n /tmp/F_$s.f32 2>&1 | tail -1 && python3 -I final.py $s $W $H && echo "$s listo ${SECONDS}s $(du -k out/$s.webp out/$s-2k.webp out/$s-m.webp | cut -f1 | tr '\n' ' ')KB"; rm -f /tmp/F_$s.f32 /tmp/F_$s.f32.m; done
