#!/bin/bash
while pgrep -f "final.sh estadio" >/dev/null; do sleep 3; done
/home/claude/esc/final.sh "cielo:8 nieve:8 estadio:7"
