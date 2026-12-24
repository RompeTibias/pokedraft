#!/bin/bash
# publica los cambios: rama main (el proyecto) y gh-pages (la web)
/home/claude/w/fuente.sh; cd /home/claude/pokedraft && git add -A && git commit -qm "$1" && git push origin main main:gh-pages 2>&1 | tail -2
