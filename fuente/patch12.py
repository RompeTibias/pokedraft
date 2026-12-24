# movimientos que faltaban, buscador nuevo, iconos de tipos del usuario y textos legibles en el móvil
exec(open('/home/claude/w/patch11.py',encoding='utf8').read())
import json,zipfile,io
from PIL import Image
s5=open(IX,encoding='utf8').read()
J6=json.load(open('/home/claude/w/movs.json',encoding='utf8'))
def bloque(k):
    a=k+':JSON.parse(`';assert s5.count(a)==1;i=s5.index(a)+len(a);j=i
    while s5[j]!='`':
        j+=2 if s5[j]=='\\' else 1
    return i,j
def mete(k,f):
    global s5
    i,j=bloque(k);o=json.loads(s5[i:j].replace('\\`','`').replace('\\$','$').replace('\\\\','\\'));f(o)
    s5=s5[:i]+json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('\\','\\\\').replace('`','\\`').replace('${','\\${')+s5[j:]
def _m(o):
    assert not set(o)&set(J6['add']);n0=len(o);o.update(J6['add'])
    for k,d in J6['fix'].items(): o[k]['d']=d
    for k,(f,x,w) in J6['meta'].items():
        if f: o[k]['f']=f
        if x: o[k]['x']=x
        if w: o[k]['w']=w
def _s(o):
    for k,l in J6['learn'].items(): o[k]['mv']+=l
mete('moves',_m);mete('species',_s)
R5('function dl({title:e,options:t','\n'+rd('movs_ui.js')+'function dl({title:e,options:t')
R5('c(`${e.n} ${e.en||``} ${e.tag||``}`)','c(`${e.n} ${e.en||``} ${e.tag||``} ${e.d||``}`)')
R5('autofocus:!0}),t.some','autofocus:!matchMedia(`(pointer:coarse)`).matches}),t.some')
R5('placeholder:`Buscar por nombre o tipo`','placeholder:`Buscar por nombre o efecto`')
# editor de sets: los cuatro movimientos, con datos y descripción
R5('K(`button`,{"data-t":n?.t,title:n?.d,onClick:()=>s(e),children:n?K(y,{children:[K(`b`,{children:n.n}),K(`small`,{children:[z.types[n.t],` · `,fc[n.c],n.p?` · ${n.p}`:``]})]}):','K(`button`,{"data-t":n?.t,class:n?`fm6`:``,onClick:()=>s(e),children:n?K(MB6,{m:n}):')
R5('K(`li`,{children:K(`button`,{"data-t":n?.t,class:n?`fm6`:``,','K(`li`,{children:[n&&t.m.length>1&&K(`button`,{type:`button`,class:`quita6`,"data-t":n.t,"aria-label":`Quitar ${n.n}`,title:`Dejar en blanco`,onClick:()=>c({m:t.m.filter((t,n)=>n!==e)}),children:`×`},`x`),K(`button`,{"data-t":n?.t,class:n?`fm6`:``,')
R5('K(`b`,{children:`Añadir movimiento`})})},e)','K(`b`,{children:`En blanco. Toca para añadir uno`})},`m`)]},e)')
R5('K(`h4`,{children:`Movimientos`}),','K(`h4`,{children:t.m.length<4?`Movimientos: lleva ${t.m.length} de 4`:`Movimientos`}),')
i=s5.index('typeof o==`number`&&K(dl,{title:`Movimiento ');j=s5.index(',typeof o==`string`&&{item:',i)
s5=s5[:i]+'typeof o==`number`&&K(MP6,{id:e,at:o,set:t,onClose:()=>s(null),onPick:e=>{let n=[...t.m];n[o]=e,c({m:n.filter(Boolean)})},onClear:()=>c({m:t.m.filter((e,t)=>t!==o)})},o)'+s5[j:]
# combate
R5('te=e=>z.moves[e.id]||z.moves[Y(e.move).replace(/\\d+$/,``)]','te=e=>z.moves[Y(e.move).replace(/\\d+$/,``)]||z.moves[e.id]')
R5('disabled:e.disabled,title:n?.d,onClick:()=>D(t+1,e,r),children:[K(`b`,{children:r}),K(`small`,{children:n?`${z.types[n.t]} · ${fc[n.c]}${n.p?` · ${n.p}`:``}`:``}),','class:`fm6`,disabled:e.disabled,onClick:()=>D(t+1,e,r),children:[n?K(MB6,{m:{...n,n:r}}):K(`b`,{children:r}),')
R5(',f&&K(`div`,{class:`aim`,',',x&&!f&&K(DT6,{}),f&&K(`div`,{class:`aim`,')
R5('&&tg({...','&&tg6({...',2)
R5('"-crit"([e]){','"-ohko"(){return{text:`¡Es un K.O. en un solo golpe!`,wait:700}},"-crit"([e]){')
R5('K(`i`,{"data-t":e,title:z.types[e]},e)','K(TI6,{t:e},e)')
R5('class:`type ${t?`sm`:``}`,"data-t":e,children:','class:`type ${t?`sm`:``}`,"data-t":e,title:z.types[e]||``,children:')
# escenarios con los que se juegan los combates (los pidió el usuario; para volver a los nueve, poner aquí más nombres)
JUEGA6=['bosque','playa','canon']
R5('eh=[`estadio`,`playa`,`volcan`,`nieve`,`bosque`,`canon`,`cueva`,`neon`,`cielo`]','eh=['+','.join(f'`{n}`' for n in JUEGA6)+']')
R5('eh[(e.code.charCodeAt(0)*7+e.code.charCodeAt(3)+e.feed.id*5)%eh.length]','eh[([...e.code].reduce((e,t)=>e*31+t.charCodeAt(0)>>>0,7)+e.feed.id)%eh.length]')
R5('children:ESC6.map(','children:ESC6.filter(e=>eh.includes(e[0])).map(')
open(IX,'w',encoding='utf8').write(s5)
# iconos: los redondos a color que mandó el usuario, en una sola tira
T6='bug dark dragon electric fairy fighting fire flying ghost grass ground ice normal poison psychic rock steel water'.split();Z6=zipfile.ZipFile('/mnt/user-data/uploads/e9e3df01-type_icons.zip');P6=96
tira=Image.new('RGBA',(18*P6,P6),(0,0,0,0))
for k,n in enumerate(T6): tira.paste(Image.open(io.BytesIO(Z6.read(f'type_icons/{n}.png'))).convert('RGBA').resize((P6,P6),Image.LANCZOS),(k*P6,0))
tira.save(os.path.dirname(IX)+'/tipos-1.webp','WEBP',lossless=True,method=6)
c5=open(C5,encoding='utf8').read()+''.join(f'[data-t={n.capitalize()}]{{--tp:{k/17*100:.3f}%}}' for k,n in enumerate(T6))+rd('movs.css')
open(C5,'w',encoding='utf8').write(c5)
open('/tmp/i5.mjs','w',encoding='utf8').write(s5);print(subprocess.run(['node','--check','/tmp/i5.mjs'],capture_output=True,text=True).stderr[:900] or 'ok12',len(s5)//1024,'KB',os.path.getsize(os.path.dirname(IX)+'/tipos-1.webp')//1024,'KB iconos')
