#!/bin/bash
export NODE_PATH=/opt/npm-tools/node_modules:$(npm root -g); cd /home/claude/w
for n in "$@"; do node fxv.cjs video /tmp/g_$n.json /tmp/$n.tmp.mp4 1280 720 2>&1 | grep -v 'proxy\|google\|llow\|README\|If a host\|connection\|GL Driver'; mv /tmp/$n.tmp.mp4 /tmp/$n.mp4; echo listo $n; done
