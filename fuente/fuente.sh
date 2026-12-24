#!/bin/bash
# copia los archivos de trabajo a la carpeta fuente/ del repositorio
W=/home/claude/w; F=/home/claude/pokedraft/fuente; rm -rf $F; mkdir -p $F/base $F/pruebas
cp $W/*.js $W/*.py $W/*.css $W/*.json $W/*.sh $F/; rm -f $F/{logs,todos,zz}.json $F/*.out.js $F/*.v[0-9].* $F/*.prev.*
cp $W/*.cjs $F/pruebas/; cp /home/claude/site_fast/assets/*.js /home/claude/site_fast/assets/*.css $F/base/
mkdir -p $F/escenarios; cp /home/claude/esc/*.{c,h,py,sh} $F/escenarios/; cp $W/*.woff2 $F/
du -sh $F
