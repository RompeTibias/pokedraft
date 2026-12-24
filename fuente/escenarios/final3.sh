#!/bin/bash
while pgrep -f final2.sh >/dev/null; do sleep 3; done
DEN=3 /home/claude/esc/final.sh "cueva:8"
