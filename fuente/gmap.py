import json,csv,os,re
P='/home/claude/pokeapi/';D=P+'sprites/sprites/pokemon/other/showdown/'
sp=json.load(open('/home/claude/w/gsp.json'))
n=lambda s:re.sub('[^a-z0-9]','',s.lower())
ids={n(r['identifier']):r['id'] for r in csv.DictReader(open(P+'pokemon.csv'))}
spe={int(r['id']):r['identifier'] for r in csv.DictReader(open(P+'pokemon_species.csv'))}
forms={n(r['identifier']):(r['pokemon_id'],r['form_identifier']) for r in csv.DictReader(open(P+'pokemon_forms.csv'))}
F=set(f[:-4] for f in os.listdir(D) if f.endswith('.gif'));B=set(f[:-4] for f in os.listdir(D+'back') if f.endswith('.gif'))
M={};no=[];sin=[]
for v in sp['sp']:
    s=v['sp'];k=n(v['k']);r=None
    c=[k,n(s)]
    for x in c:
        if x in ids: r=ids[x];break
    if r is None:
        for x in c:
            if x in forms:
                pid,fi=forms[x];r=f'{pid}-{fi}' if f'{pid}-{fi}' in F else pid;break
    if r is None and '-' not in s: r=str(v['num'])
    if r is None: no.append((v['k'],s,v['num'],v['n']));continue
    if r not in F: sin.append((v['k'],s,r));continue
    M[v['k']]=r
if __name__=='__main__':
    print(len(M),'con GIF | sin emparejar',len(no),no);print('sin GIF en el repo',len(sin),[x[0]+':'+x[2] for x in sin])
    print('sin espalda',len([k for k in M if M[k] not in B]),[k+':'+M[k] for k in M if M[k] not in B][:60])
    film=set(sp['film']);print('sin GIF pero con película vieja',len([x for x in sin if x[1] in film]))
