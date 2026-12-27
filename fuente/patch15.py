# efectos nuevos de los ataques de agua, las protecciones y las trampas
exec(open('/home/claude/w/patch14.py',encoding='utf8').read())
# tipo, clase, potencia, alcance y marcas de cada movimiento, sacado del motor de combate
def datos6():
    import json
    subprocess.run(['node','/home/claude/w/datos_mov.cjs'],check=True,capture_output=True);M=json.load(open('/tmp/movs.json'))
    T='Normal Fighting Flying Poison Ground Rock Bug Ghost Steel Fire Water Grass Electric Psychic Ice Dragon Dark Fairy Stellar'.split();F={'contact':'c','punch':'p','bite':'b','slicing':'k','sound':'s','powder':'w','pulse':'u','bullet':'o','wind':'v','heal':'h'};L=[]
    for k,m in M.items():
        g=m['g'];g='u' if g in('self','allySide','allyTeam','allies','adjacentAlly','adjacentAllyOrSelf') else 'm' if g in('allAdjacent','allAdjacentFoes') else 't' if g in('all','foeSide') else 'n'
        L.append(f"{k},{T.index(m['t']) if m['t'] in T else 0},{ {'Physical':'f','Special':'e','Status':'s'}[m['c']]},{m['b'] or 0},{g},{''.join(F[x] for x in m['f'] if x in F)}{'z' if m['z'] or m['x'] else ''}")
    return 'const DATOS6=`'+';'.join(L)+'`;\n'
open(os.path.dirname(IX)+'/vfx-1.js','w',encoding='utf8').write(datos6()+''.join(rd(f)+'\n' for f in['vfx.js','vfx_cam.js','vfx_movs.js','vfx_tipos.js','vfx_mapa.js','vfx_sello.js','vfx_haces.js','vfx_planos.js','vfx_mapa2.js','vfx_mapa3.js','vfx_mapa4.js','vfx_formas.js','vfx_guion.js','vfx_males.js','vfx_fin.js']))
s5=open(IX,encoding='utf8').read()
s5='import{pon6 as VX6,golpe6 as GE6,pincha6 as PI6,estado6 as ES6,limpia6 as LI6,evento6 as EV6,antes6 as AN6,despues6 as DE6,ritmo6 as RT6,dura6 as DRA6,punto6 as PT6}from"./vfx-1.js";'+s5
R5('var nm={linear:e=>e,','VX6($);var nm={linear:e=>e,')
R5('(this.find(e).guard=!0)','(this.find(e).guard=!0,this.find(e).gt=this.last?.ref===e?this.last.id:`protect`)')
R5('i===`protect`?{text:a[i],wait:450,fx:{...this.spot(e),text:`Protegido`,c:`good`}}','/^(protect|maxguard|wideguard|quickguard|matblock|craftyshield)$/.test(i)?{text:a[i]||`¡${Z(t)} protege ${this.a(e)}!`,wait:450,fx:{...this.spot(e),text:`Protegido`,c:`good`,esc:!0}}')
R5('c:`bad`,...dp(o,n.of&&this.spot(n.of).at)}','c:`bad`,...dp(o,n.of&&this.spot(n.of).at),.../^(spikes|stealthrock|gmaxsteelsurge)$/.test(o)?{k:`pincha`,id:o}:{}}')
R5('if(t.text&&(gm(r,t.at,t.text,t.c),!t.k))return r.finish(),0;','if(t.esc&&GE6(e,t.at),t.text&&(gm(r,t.at,t.text,t.c),!t.k))return r.finish(),0;')
R5('case`other`:{let e=[t.of,t.at]','case`pincha`:{let n=r.mon(t.at);PI6(e,t.at,t.id);if(n.isMissedPokemon)break;n.delay(160).anim({y:n.y+7,time:80}).anim({x:n.x+5,time:60}).anim({x:n.x-5,time:60}).anim({time:120});break}case`other`:{let e=[t.of,t.at]')
R5('cl6=useCL6(QUE6(f,g),x,f.wn),{slots:w}=f','cl6=useCL6(QUE6(f,g),x,f.wn),vx6=(I(()=>{ES6(i.current,f)}),I(()=>{let e=i.current;return()=>LI6(e)},[])),{slots:w}=f')
# cámara, planos de cerca y reloj compartido con los Pokémon
R5('for(let e of[...im])e.step(t*e.speed)','for(let e of[...im])e.step(t*e.speed*RT6(e.stage))')
R5('[o,s]=e.spot(i)','[o,s]=PT6(e.stage,...e.spot(i))')
R5('function _m(e,t,n=1){','function _m(e,t,n=1){fm()||EV6(e,t,n);let r=AN6(e);try{return _m0(e,t,n)}finally{r&&DE6(e)}}function _m0(e,t,n=1){')
# cada movimiento con su efecto: el apodo solo sirve para el dibujo antiguo
R5('mm=e=>pm[e]?$[pm[e]]:e===`gravity`?Q.gravity:$[e]||e.startsWith(`hiddenpower`)&&$.hiddenpower||$.tackle','mm=e=>$[e]||pm[e]&&$[pm[e]]||(e===`gravity`?Q.gravity:e.startsWith(`hiddenpower`)&&$.hiddenpower||$.tackle)')
R5('`accel`)}}return r.run()}','`accel`)}}return DRA6(e,r.run())}')
R5('r.c||e.classList.add(`sinclima6`)','e.cl6=r.c;r.c||e.classList.add(`sinclima6`)')
R5('I(()=>{ES6(i.current,f)})','I(()=>{ES6(i.current,f,{cam:ca6&&!fm(),frente:FR6(f)})})')
R5('[fl6,sf6]=F(R.get(`hfilms`)!==0),','[fl6,sf6]=F(R.get(`hfilms`)!==0),[ca6,sa6]=F(R.get(`camara`)!==0),')
R5('children:fl6?`Historias: sí`:`Historias: no`}),','children:fl6?`Historias: sí`:`Historias: no`}),K(`button`,{class:`ghost`,"aria-pressed":ca6,title:`Cámara que se mueve y planos de cerca en los ataques`,onClick:()=>{R.set(`camara`,ca6?0:1);sa6(!ca6)},children:ca6?`Cámara: sí`:`Cámara: no`}),')
R5('function mg({room:e,view:t,at:n,children:r}){','''// el GIF de frente de cada Pokémon del campo, para los planos de cerca
function FR6(f){let g=k=>{let m=f.sides[+k[0]]?.on[+k[1]];if(!m||m.fainted)return null;let s=gz6(m,!1).sp,d=GX6.has(s)&&GX6.ficha(s,{fem:m.gender===`♀`||m.gender===`F`,vario:GX6.es(s)});if(!d)return null;let u=GX6.url(d);if(!u){GX6.pide(d.f,!0);return null}return{src:u,w:d.w,h:d.h,gr:m.vol.dynamax?1.18:1}};f.sides.forEach((s,n)=>s.on.forEach((m,k)=>m&&g(n+``+k)));return g}
function mg({room:e,view:t,at:n,children:r}){''')
R5('if(i.vol[a]=Z(t),r.silent)return null;','''let q6=/^(quarkdrive|protosynthesis)(atk|def|spa|spd|spe)$/.exec(a);if(q6){let e6=q6[1]===`quarkdrive`?`Carga Cuark`:`Paleosíntesis`;return i.vol[q6[1]]=`${e6}: ${gf[q6[2]]}`,{text:`¡${e6} potencia ${mf[q6[2]].replace(/^E?L?/,e=>e.toLowerCase())} ${this.de(e)}!`,wait:500}}if(i.vol[a]=Z(t),r.silent)return null;''')
R5('illusion:`¡La ilusión se ha desvanecido!`}[i]','illusion:`¡La ilusión se ha desvanecido!`,quarkdrive:`La Carga Cuark ${this.de(e)} ha terminado.`,protosynthesis:`La Paleosíntesis ${this.de(e)} ha terminado.`}[i]')
R5('var eh=[`bosque`,`playa`,`canon`],','globalThis.PRUEBA6?.({fx:_m});var eh=[`bosque`,`playa`,`canon`],')
# problemas de estado: qué ha pasado (pone, duele, para, activa) y con cuál, para que lo dibuje el motor 3D
s5=s5.replace('dura6 as DRA6,punto6 as PT6}','dura6 as DRA6,punto6 as PT6,mal6 as MAL9,males6 as LMA9}',1)
R5('fx:{k:`other`,...this.spot(e),id:t===`tox`?`psn`:t,text:_f[t],c:t}}','fx:{k:`other`,...this.spot(e),id:t===`tox`?`psn`:t,text:_f[t],c:t,m6:`pone`,e6:t}}')
R5('"-status"([e,t],n){return this.find(e).status=t,','"-status"([e,t],n){return this.find(e).tx6=0,this.find(e).status=t,')
R5('...dp(o,n.of&&this.spot(n.of).at)','...dp(o,n.of&&this.spot(n.of).at),...DAN9(o,r)')
R5('var dp=(e,t)=>{','var MEF9=new Set(LMA9),ATR9=/^(bind|wrap|clamp|firespin|whirlpool|sandtomb|infestation|magmastorm|snaptrap|thundercage|octolock|gmaxcentiferno|gmaxsandblast)$/,DAN9=(o,m)=>{let k=o===`psn`&&m.status===`tox`?`tox`:o;if(k===`tox`)m.tx6=(m.tx6||0)+1;return/^(brn|psn|tox|confusion|leechseed|curse|nightmare|saltcure)$/.test(k)||ATR9.test(k)?{k:`other`,m6:`duele`,e6:k}:{}},dp=(e,t)=>{')
R5('fx:[`slp`,`par`,`frz`,`flinch`,`attract`].includes(r)?{k:`other`,...this.spot(e),id:r===`attract`?`attracted`:r}:null','fx:[`slp`,`par`,`frz`,`flinch`,`attract`].includes(r)?{k:`other`,...this.spot(e),id:r===`attract`?`attracted`:r,m6:`para`,e6:r}:/^(taunt|healblock|disable|throatchop|imprison|gravity)$/.test(r)?{k:`other`,...this.spot(e),id:``,m6:`para`,e6:`nopuede`}:null')
R5('fx:{k:`other`,...this.spot(e),id:i===`attract`?`attracted`:`confused`}','fx:{k:`other`,...this.spot(e),id:i===`attract`?`attracted`:`confused`,m6:i===`attract`?`pone`:`activa`,e6:i}')
R5('fx:a===`confusion`?{k:`other`,...this.spot(e),id:`confused`}:null','fx:MEF9.has(a)?{k:`other`,...this.spot(e),id:a===`confusion`?`confused`:a===`attract`?`attracted`:``,m6:`pone`,e6:a}:null')
# las trampas que atrapan quedan apuntadas para que se vean mientras duran
R5('/^(protect|maxguard|wideguard|quickguard|matblock|craftyshield)$/.test(i)?{text:a[i]||','ATR9.test(i)?(this.find(e).vol[i]=Z(t),{text:a[i]||`¡${this.S(e)} ha quedado atrapado por ${Z(t)}!`,wait:450,fx:{k:`other`,...this.spot(e),id:``,m6:`pone`,e6:i}}):/^(protect|maxguard|wideguard|quickguard|matblock|craftyshield)$/.test(i)?{text:a[i]||')
R5('case`other`:{let e=[t.of,t.at]','case`other`:{if(t.m6&&MAL9(r,t))break;let e=[t.of,t.at]')
# el Pokémon coge un tono según lo que tenga, y congelado se queda quieto
R5('${a.vol.dynamax&&!a.fainted?gi6?`dina6 giga6`:`dina6`:``}`,children:[K(`div`,{class:`shadow`})','${a.vol.dynamax&&!a.fainted?gi6?`dina6 giga6`:`dina6`:``} ${a.status&&!a.fainted?`e6 e6-${a.status}`:``}`,children:[K(`div`,{class:`shadow`})')
R5('cls:d,espera:!0,old:old6,...u},o)','cls:d,espera:!0,old:old6,quieto:a.status===`frz`&&!a.fainted,...u},o)')
R5('function GF6({sp:e,back:t,fem:n,cls:r=``,alt:i=``,old:a,espera:o,...s}){let[,c]=F(0)','''// la primera imagen de un GIF, parada
var QTO9=new Map,QTM9=(f,o)=>{if(QTO9.has(f))return QTO9.get(f)||null;QTO9.set(f,``);let i=new Image;i.onload=()=>{try{let c=document.createElement(`canvas`);c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext(`2d`).drawImage(i,0,0);c.toBlob(b=>{if(b){QTO9.set(f,URL.createObjectURL(b));o?.()}})}catch{}};i.src=f;return null};
function GF6({sp:e,back:t,fem:n,cls:r=``,alt:i=``,old:a,espera:o,quieto:w6,...s}){let[,c]=F(0)''')
R5('f?K(`img`,{class:`${r} gif6`,src:f,alt:i,draggable:!1,...s})','f?K(`img`,{class:`${r} gif6`,src:w6&&QTM9(f,()=>c(e=>e+1))||f,alt:i,draggable:!1,...s})')
R5('return{src:u,w:d.w,h:d.h,gr:m.vol.dynamax?1.18:1}','return{src:m.status===`frz`&&QTM9(u)||u,w:d.w,h:d.h,gr:m.vol.dynamax?1.18:1,est:m.status}')
open(IX,'w',encoding='utf8').write(s5)
c5=open(C5,encoding='utf8').read()+rd('vfx.css');open(C5,'w',encoding='utf8').write(c5)
for f in(IX,os.path.dirname(IX)+'/vfx-1.js'):
    open('/tmp/i7.mjs','w',encoding='utf8').write(open(f,encoding='utf8').read());print(os.path.basename(f),subprocess.run(['node','--check','/tmp/i7.mjs'],capture_output=True,text=True).stderr[:900] or 'ok15')
