import re,json
s=open('/home/claude/site_fast/assets/index-CM3n_42Y.js',encoding='utf8',newline='').read()
a=s.find('z={rare:{')
Z={}
for m in re.finditer(r'(\w+):JSON\.parse\(`',s):
    st=m.end(); en=s.find('`)',st); Z[m.group(1)]=json.loads(s[st:en].replace('\\`','`').replace('\\\\','\\')); Z['_'+m.group(1)]=(m.start(),en+2)
json.dump(Z,open('z.json','w'),ensure_ascii=False)
print({k:v for k,v in Z.items() if k[0]=='_'})
