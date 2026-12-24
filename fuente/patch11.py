# climas y campos nuevos, contadores de turnos y escenarios
exec(open('/home/claude/w/patch9.py',encoding='utf8').read())
import shutil,os
s5=open(IX,encoding='utf8').read()
s5='import{crea as CLIMA6}from"./clima-1.js";'+s5;shutil.copy('/home/claude/w/clima.js',os.path.dirname(IX)+'/clima-1.js')
R5('this.weather=``,this.field={},','this.weather=``,this.wn=0,this.wo=``,this.field={},this.fn={},')
R5('"-weather"([e],t){if(t.upkeep)return null;let n=this.weather;','upkeep(){this.wn++;for(let e in this.fn)this.fn[e].k++;for(let e of this.sides)for(let t in e.cond)e.cond[t].t=(e.cond[t].t||1)+1;return null},"-weather"([e],t){if(t.upkeep)return null;let n=this.weather;this.wn=1;this.wo=typeof t.of==`string`?t.of:this.last?.ref||``;')
R5('/terrain$/.test(e)&&delete this.field[e];return this.field[Y(e.replace(`move: `,``))]=Z(e),','/terrain$/.test(e)&&(delete this.field[e],delete this.fn[e]);return this.fn[Y(e.replace(`move: `,``))]={k:1,o:typeof t.of==`string`?t.of:this.last?.ref||``},this.field[Y(e.replace(`move: `,``))]=Z(e),')
R5('return delete this.field[Y(e.replace(`move: `,``))],','return delete this.fn[Y(e.replace(`move: `,``))],delete this.field[Y(e.replace(`move: `,``))],')
R5('return r[n]={n:Z(t),k:(r[n]?.k||0)+1},','return r[n]={n:Z(t),k:(r[n]?.k||0)+1,t:1,o:this.last?.ref||``},')
R5('var dg=({state:e,n:t,size:n})=>','\n'+rd('clima_ui.js')+'var dg=({state:e,n:t,size:n})=>')
R5('_&&K(`div`,{class:`weather ${_[3]}`}),K(`div`,{class:`bgfx`}),','_&&K(`div`,{class:`weather ${_[3]}`}),K(CL6A,{ctl:cl6}),K(`div`,{class:`bgfx`}),')
R5('K(`div`,{class:`vfx`}),K(`div`,{class:`conds`,children:[_&&K(`span`,{children:_[0]}),C.map(e=>K(`span`,{children:e},e))]}),[g,1-g].map(e=>K(`div`,{class:`traps ${e===g?`mine`:`theirs`}`,children:Object.values(f.sides[e].cond).map(e=>K(`span`,{children:[e.n,e.k>1?` ×${e.k}`:``]},e.n))},e)),','K(CL6B,{ctl:cl6}),K(`div`,{class:`vfx`}),')
R5('K(`div`,{class:`rosters`,children:[K(`div`,{children:[K(J,{id:t.faces[g]','K(TMP6,{f,w:_,feed:e.feed,g}),K(`div`,{class:`rosters`,children:[K(`div`,{children:[K(J,{id:t.faces[g]')
R5('C=Object.values(f.field),{slots:w}=f,','cl6=useCL6(QUE6(f,g),x,f.wn),{slots:w}=f,')
R5('children:`Ver las 35 historias del golpe final`})','children:`Ver las 35 historias del golpe final`}),!e&&K(`button`,{type:`button`,class:`plain`,onClick:ABRE6,children:`Ver los climas y campos`})')
# escenarios nuevos: imagen grande, imagen normal y mapa de distancias
import re as _re
NE='/home/claude/esc/out/';V6='7'
for n in ['bosque','canon','cielo','cueva','estadio','neon','nieve','playa','volcan']:
    if not os.path.exists(NE+n+'.webp'): print('falta',n);continue
    viejo=_re.search(r'new URL\(`('+n+r'-[\w-]+\.webp)`,import\.meta\.url\)\.href',s5)[1]
    s5=s5.replace('`'+viejo+'`','`'+n+V6+'.webp`')
    va=_re.search(r'"\.\./assets/bg/'+n+r'\.webp":(\w+)',s5)
    s5=s5.replace(va[0],va[0]+',"../assets/bg/'+n+'-4k.webp":new URL(`'+n+V6+'-4k.webp`,import.meta.url).href,"../assets/bg/'+n+'-m.webp":new URL(`'+n+V6+'-m.webp`,import.meta.url).href',1)
    for a,b in (('-2k',''),('','-4k'),('-m','-m')): shutil.copy(NE+n+a+'.webp',os.path.dirname(IX)+f'/{n}{V6}{b}.webp')
R5('Añadir las 454 preevoluciones','Añadir las 454 preevoluciones (las de primera fase optan al ROOKIE)')
R5('Pokémon y sus dibujos oficiales son de Nintendo','Climas: ecuaciones de procedural-weather-threejs, de CK42BB (MIT). Hierba y suelos de los escenarios: a partir de VFXGraph-ClockedAndLoaded, de Orson Favrel, y de Poly Haven (CC0). Pokémon y sus dibujos oficiales son de Nintendo')
open(IX,'w',encoding='utf8').write(s5)
for f in ('cine-3.js','hoops-4.js'):
    q=os.path.dirname(IX)+'/'+f;t=open(q,encoding='utf8').read()
    for x,y in (('#d92a1f','#d9365d'),('#2350c9','#3f57e2'),('#ffd02b','#e2daff')): t=t.replace(x,y)
    open(q,'w',encoding='utf8').write(t)
c5=open(C5,encoding='utf8').read()+rd('extra11.css')+rd('neo.css')
for f in ('orbitron','exo2'): shutil.copy(f'/home/claude/w/{f}-latin.woff2',os.path.dirname(IX))
open(C5,'w',encoding='utf8').write(c5)
open('/tmp/i5.mjs','w',encoding='utf8').write(s5);print(subprocess.run(['node','--check','/tmp/i5.mjs'],capture_output=True,text=True).stderr[:900] or 'ok11')
