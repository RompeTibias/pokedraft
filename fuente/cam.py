import sys
def r(f,L):
    t=open('/home/claude/w/'+f,encoding='utf8').read()
    for a,b in L:
        assert t.count(a)==1,(f,a[:80],t.count(a));t=t.replace(a,b)
    open('/home/claude/w/'+f,'w',encoding='utf8').write(t)
