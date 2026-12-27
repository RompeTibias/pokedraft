#!/bin/bash
# males.sh "brn psn" ancho columnas
export NODE_PATH=/opt/npm-tools/node_modules:$(npm root -g); rm -f /home/claude/t/fx/*; cd /home/claude/w; node males.cjs "$1" 2>&1 | grep -v 'proxy\|google\|llow\|README\|If a host\|connection\|GL Driver' | head -20; python3 ver.py '/home/claude/t/fx/*.png' ${3:-9} ${2:-260}
