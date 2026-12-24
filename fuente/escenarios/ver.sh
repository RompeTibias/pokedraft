#!/bin/bash
# ver.sh escena ancho muestras
SECONDS=0;cd /home/claude/esc; gcc -O3 -march=native -ffast-math -w -o b_$1 e_$1.c -lm -lpthread || exit 1; H=$(($2*941/1680)); ./b_$1 $2 $H $3 /tmp/$1.f32 && python3 -I rev.py /tmp/$1.f32 $2 $H /home/claude/t/e_$1.jpg; echo ${SECONDS}s
