#!/bin/bash
# monta solo los efectos (sin rehacer todo el juego): mismas piezas que patch15
cd /home/claude/w; python3 - <<'P'
t=open('/home/claude/dev/assets/vfx-1.js',encoding='utf8').read();d=t[:t.index('\n')+1]
rd=lambda f:open('/home/claude/w/'+f,encoding='utf8').read()
open('/home/claude/dev/assets/vfx-1.js','w',encoding='utf8').write(d+''.join(rd(f)+'\n' for f in['vfx.js','vfx_cam.js','vfx_movs.js','vfx_tipos.js','vfx_mapa.js','vfx_sello.js','vfx_haces.js','vfx_planos.js','vfx_mapa2.js','vfx_mapa3.js','vfx_mapa4.js','vfx_formas.js','vfx_guion.js','vfx_males.js','vfx_fin.js']))
P
export NODE_PATH=/opt/npm-tools/node_modules:$(npm root -g); F='proxy\|google\|llow\|README\|If a host\|connection\|Use the Read\|WebSocket\|AudioContext\|Canvas2D\|gvt1\|GL Driver'
rm -f /home/claude/t/fx/*; node fxv.cjs "$@" 2>&1 | grep -v "$F"; exit 0
