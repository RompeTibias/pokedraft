# movimientos Z, Dinamax, Gigamax, reglas de la sala y reglamentos preparados
exec(open('/home/claude/w/patch12.py',encoding='utf8').read())
import re,struct,base64
from motor import motor
s5=open(IX,encoding='utf8').read();AS5=os.path.dirname(IX)+'/'
J13=json.load(open('/home/claude/w/reglas.json',encoding='utf8'));ZS=json.load(open('/home/claude/w/zsets.json',encoding='utf8'))
# motor
B5=AS5+'battle-4L5xlYFi.js';b=open('/home/claude/site_fast/assets/battle-4L5xlYFi.js',encoding='utf8').read();open(B5,'w',encoding='utf8').write(motor(b))
# datos
def _zm(o):
    for k,(a,x,*e) in J13['pot'].items():
        if k not in o: continue
        if a: o[k]['zp']=a;o[k]['xp']=x
        if e and e[0]: o[k]['ze']=e[0]
    o['healingwish']['x']='Te debilitas y el que entra se cura del todo';o['lunardance']['x']='Te debilitas y el que entra recupera PS y PP'
    assert not set(o)&set(J13['zx']),set(o)&set(J13['zx']);o.update(J13['zx'])
def _zi(o): assert not set(o)&set(J13['cri']);o.update(J13['cri'])
def _ze(o):
    for k,v in J13['esp'].items():
        if k in o: o[k].update(v)
mete('moves',_zm);mete('items',_zi);mete('species',_ze)
p=AS5+'smogon-1.js';t=open(p,encoding='utf8').read().split('\n// con cristal Z')[0].rstrip('\n')
open(p,'w',encoding='utf8').write(t+'\n// con cristal Z\nexport const ZSETS=JSON.parse(`'+json.dumps(ZS,ensure_ascii=False,separators=(',',':')).replace('\\','\\\\').replace('`','\\`')+'`);\n')
R5('import{SMOGON}from"./smogon-1.js";','import{SMOGON,ZSETS}from"./smogon-1.js";')
R5('nfe:!1,cap:!0}','nfe:!1,cap:!0,rg:{z:!0,d:!0,g:!0,t:!0,una:!1,sue:1,hie:!1,ko:!1,eva:!1,obj:!1,moo:!1,tra:!1,rel:!1,sur:!1,gar:!1,her:!1,tb:!1,leg:``,dex:``}}')
R5('nfe:e.nfe===!0,cap:e.cap!==!1}}','nfe:e.nfe===!0,cap:e.cap!==!1,rg:rgN6(e.rg)}}\n'+rd('reglas_ui.js')+'\n')
R5('var B=(e,t)=>t.megas&&er[e]||[]','var B=(e,t)=>t.megas&&er[e]?.filter(e=>ok6(e,t))||[]')
# mesa: solo lo que permiten las reglas, con algún Gigamax y sin pasarse de restringidos
R5('&&e.gens.includes(r.g)&&','&&e.gens.includes(r.g)&&ok6(n,e)&&')
R5('.sort((e,t)=>e[1]-t[1]||e[2]-t[2]).map(e=>e[0]),c=','.sort((e,t)=>e[1]-t[1]||e[2]-t[2]).map(e=>e[0]).filter((t=>n=>!t||!r.get(n).some(rest6)||q6++<2*t-x.filter(rest6).length)(max6(e))),c=')
R5('o=t=>B(t,e).length>0,s=','o=t=>B(t,e).length>0,q6=0,gg=rg6(e).g,s=')
R5('l=s.filter(c).slice(0,5),','l=(l=>[...new Set([...l,...max6(e)?s.filter(e=>r.get(e).some(rest6)):[],...gg?s.filter(e=>!l.includes(e)&&r.get(e).some(e=>z.species[e].gx)).slice(0,3):[]])])(s.filter(c).slice(0,5)),')
R5('i.push(a(l.includes(e)?r.get(e).filter(o):r.get(e)))','i.push(a((t=>l.includes(e)&&t.length?t:r.get(e))(r.get(e).filter(o))))')
# lo que puede llevar cada uno
R5('ur=e=>z.species[e].mv.map(e=>lr[e]),','ur=(e,t)=>{let n=z.species[e].mv.map(e=>lr[e]),r=t&&veto6(t).m;return r?.size?n.filter(e=>!r.has(e)):n},')
i=s5.index('dr=(e,t=un)=>{let n=z.species[e];');j=s5.index('},fr=e=>',i)
s5=s5[:i]+'dr=(e,t=un)=>{let n=z.species[e];if(n.lock)return[n.sets[0].i];let r=veto6(t).i,i=new Set([...B(e,t).map(nr),t.megas&&tr[e]]);return[...new Set([...n.sets.map(e=>e.i),...i,...z.curated])].filter(e=>e&&(!ST6.has(e)||i.has(e))&&!r.has(e)&&!z.items[e].zt&&!z.items[e].zf).concat(cri6(e,t))'+s5[j:]
R5('function mr(e,t,n=un){let r=z.species[e],i=pr(e);','function mr(e,t,n=un){let r=z.species[e],i=def6(e,n);')
R5('let a=new Set(ur(e)),o=Array.isArray(t.m)','let a=new Set(ur(e,n)),o=Array.isArray(t.m)')
R5('a:c||(r.a.includes(t.a)?t.a:i.a),','a:c||(r.a.includes(t.a)&&!veto6(n).a.has(t.a)?t.a:i.a),')
R5('function hr(e,t){','function hr(e,t,o6){')
R5('level:100,teraType:t.t,gender:n.gd||``}}','level:100,teraType:t.t,gender:n.gd||``,...o6&&rg6(o6).d&&!n.nd&&{dynamaxLevel:10,gigantamax:!!(n.gx&&rg6(o6).g)}}}')
# sets con cristal, al final de la lista de cada uno
R5('function SX(e){return z.species[e].sets}','for(let e in ZSETS){let t=z.species[e];t&&t.sets.push(...ZSETS[e].map(([e,n,r,i,a,o,s,c])=>({m:a,a:t.a[i],i:r,t:t.t[0],r:e,z:1,d:`De Smogon: ${n}. ${a.map(e=>z.moves[e]?.n).join(`, `)}.`,e:`sm:${o.join(`.`)}:${s}:${c}`})))}\nfunction SX(e){return z.species[e].sets}')
# editor
R5('SX(e).map(e=>e.e)].filter(e=>/^sm:/.test(e||``))','SX(e).map(e=>e.e)].filter(e=>/^sm:/.test(e||``))')
R5('function tf({id:e,set:t,opts:n,onSet:r,children:i}){','function tf({id:e,set:t,opts:n,onSet:r,otros:ot6={},children:i}){')
R5('s.map((t,a)=>!n.megas&&ST6.has(t.i)&&!z.species[e].lock?null:K(`button`','s.map((t,a)=>!legal6(e,t,n)?null:K(`button`')
R5('K(MP6,{id:e,at:o,set:t,','K(MP6,{id:e,at:o,set:t,opts:n,')
R5('options:dr(e,n).map(e=>({id:e,...z.items[e],icon:K(el,{id:e})}))})','options:dr(e,n).map(e=>({id:e,...z.items[e],icon:K(el,{id:e}),tag:z.items[e].zt||z.items[e].zf?`cristal z ${z.types[z.items[e].zt]||``}`:``,...ot6[e]&&e!==t.i&&{disabled:!0,side:`Lo lleva ${ot6[e]}`}}))})')
R5('K(`small`,{children:a.lock?`Este Pokémon lo necesita`:z.items[t.i].d})','K(`small`,{children:a.lock?`Este Pokémon lo necesita`:zinfo6(t.m,t.i,n)||z.items[t.i].d})')
R5('a.a.map(e=>({id:e,...z.abilities[e]}))})','a.a.filter(e=>!veto6(n).a.has(e)).map(e=>({id:e,...z.abilities[e]}))})')
R5('K(ef,{id:e,set:t,opts:n,patch:c}),','K(ef,{id:e,set:t,opts:n,patch:c}),a.gx&&rg6(n).g&&n.mode===`battle`&&K(`p`,{class:`gmx6`,children:[K(DM6,{g:!0}),K(`span`,{children:[K(`b`,{children:`Puede hacer Gigamax`}),K(`small`,{children:`Sus ataques de tipo ${z.types[z.moves[a.gx].t]} pasan a ${z.moves[a.gx].n}: ${z.moves[a.gx].x[0].toLowerCase()+z.moves[a.gx].x.slice(1)}.`})]})]}),')
R5('K(`div`,{children:[K(`dt`,{children:`Teratipo`}),','rg6(n).t&&K(`div`,{children:[K(`dt`,{children:`Teratipo`}),')
R5('children:[i.n,`: `,i.t.map(e=>z.types[e]).join(` y `),`, `,z.abilities[i.ma].n,','children:[i.n,` `,K(_c,{list:i.t,small:!0}),` `,z.abilities[i.ma].n,')
# buscador: solo lo permitido, y avisa si algo está prohibido
R5('function MP6({id:e,at:t,set:n,','function MP6({id:e,at:t,opts:op6,set:n,')
R5('d.current=ur(e).map(e=>{','d.current=ur(e,op6).map(e=>{')
R5('Object.entries(z.moves).filter(([e,t])=>(nm6(t.n)','Object.entries(z.moves).filter(([e,t])=>!t.y&&!(op6&&veto6(op6).m.has(e))&&(nm6(t.n)')
R5('Object.entries(z.moves).filter(e=>e[0]!==`hiddenpower`)','Object.entries(z.moves).filter(e=>e[0]!==`hiddenpower`&&!e[1].y&&!(op6&&veto6(op6).m.has(e[0])))')
R5('!v.length&&!C.length&&K(`li`,{class:`none`,','m.length>2&&op6&&[...veto6(op6).m].filter(e=>nm6(z.moves[e].n).includes(m)&&ur(a6).includes(e)).map(e=>K(`li`,{class:`none`,children:`${z.moves[e].n} está prohibido en esta sala.`},`p`+e)),!v.length&&!C.length&&!(op6&&m.length>2&&[...veto6(op6).m].some(e=>nm6(z.moves[e].n).includes(m)))&&K(`li`,{class:`none`,')
R5('let a=z.species[e],o=L(),[c,l]=F({q:``,t:``','let a6=e,a=z.species[e],o=L(),[c,l]=F({q:``,t:``')
# pantalla de equipos: cláusula de objetos y recordatorio de reglas
R5('[c,l]=F(()=>Object.fromEntries(o.flat().map(e=>[e,mr(t.pool[e],(r?t.finalSets:t.build.sets)?.[e],t.opts)]))),','[c,l]=F(()=>obj6(o,Object.fromEntries(o.flat().map(e=>[e,mr(t.pool[e],(r?t.finalSets:t.build.sets)?.[e],t.opts)])),t.pool,t.opts)),')
R5('let y=(e,t)=>{e!==t&&(s(o.map(n=>n.map(n=>n===e?t:n===t?e:n))),p(!1))}','let y=(e,n)=>{if(e!==n){let r=o.map(t=>t.map(t=>t===e?n:t===n?e:t));s(r);l(obj6(r,c,t.pool,t.opts));p(!1)}}')
R5('onSet:e=>l({...c,[u]:mr(t.pool[u],e,t.opts)}),','otros:rg6(t.opts).obj?Object.fromEntries((o.find(e=>e.includes(u))||[]).filter(e=>e!==u).map(e=>[c[e].i,z.species[t.pool[e]].n])):{},onSet:e=>l(obj6(o,{...c,[u]:mr(t.pool[u],e,t.opts)},t.pool,t.opts,u)),')
R5('`Arrastra para cambiarlos de equipo y toca uno para ajustar sus movimientos y su objeto.`})]}),','`Arrastra para cambiarlos de equipo y toca uno para ajustar sus movimientos y su objeto.`}),K(RS6,{o:t.opts})]}),')
# draft: tope de restringidos
R5('choose:t=>{b&&!h.has(t)&&(','tope:e=>tope6(t,l,e),choose:n=>{let t=n;b&&!h.has(t)&&!tope6(t6v,l,t)&&(')
R5('onDblClick:()=>{b&&(d(null),e.act({k:`pick`,i:t}))}','"data-tope":tope6(t6v,l,t)||void 0,onDblClick:()=>{b&&!tope6(t6v,l,t)&&(d(null),e.act({k:`pick`,i:t}))}')
R5('function dd(e,t,n,r){let i=','function dd(e,t,n,r){let t6v=t,i=')
R5('disabled:!e.mine||e.sel===null,onClick:()=>e.choose(e.sel),children:e.mine?','disabled:!e.mine||e.sel===null||e.tope(e.sel),onClick:()=>e.choose(e.sel),children:e.mine&&e.sel!==null&&e.tope(e.sel)?`Ya tienes ${max6(e.view.opts)===1?`tu restringido`:`tus dos restringidos`}`:e.mine?')
# sala
i=s5.index('function BO6({room:e}){');s5=s5[:i]+rd('reglas_sala.js')+'\n'+s5[i:]
R5('K(`fieldset`,{disabled:!n,children:[K(`legend`,{children:`Pokémon de la mesa`})','r.mode===`battle`&&K(`fieldset`,{disabled:!n,class:`todo6`,children:K(REG6,{o:r,c})}),K(`fieldset`,{disabled:!n,children:[K(`legend`,{children:`Pokémon de la mesa`})')
R5('K(`label`,{class:`check nfe`,children:[K(`input`,{type:`checkbox`,id:`megas`','r.mode!==`battle`&&K(`label`,{class:`check nfe`,children:[K(`input`,{type:`checkbox`,id:`megas`')
R5('r.mode===`foot`?`Megaevoluciones (una por equipo, dura 15 minutos)`:`Megaevoluciones (una por jugador y combate)`','`Megaevoluciones (una por equipo, dura 15 minutos)`')
R5('` Pokémon distintos y hacen falta 30. Añade alguna generación.`','` Pokémon distintos y hacen falta 30. Añade alguna generación o elige unas reglas menos estrictas.`')
R5('HP=createHoops({z,','HP=createHoops({z,ok6,')
# combate: textos
R5('pf=e=>{let t=Y(e);return ','pf=e=>{if(/^Z-/.test(e))return pf(e.slice(2))+` Z`;let t=Y(e);return ')
R5('mega:!1,tera:!1}))}','mega:!1,tera:!1,zeta:!1,dina:!1}))}')
R5('"-zpower"([e]){return`¡${this.S(e)} desata su Poder Z!`}','"-zpower"([e],t){this.sides[this.side(e)].zeta=!0;let n=z.moves[Y(t.mz)];return{text:`¡${this.S(e)} desata su Poder Z!`,kind:`big`,wait:500,fx:t.mz?{k:`zeta`,n:pf(t.mz),t:n?.t||z.moves[Y(t.mz.replace(/^Z-/,``))]?.t,mia:!this.rival(e),sp:X(this.find(e).id).sp}:null}},"-gmax6"([e,t]){return{wait:0,fx:{k:`zeta`,g:!0,n:pf(t),t:z.moves[Y(t)]?.t,mia:!this.rival(e),sp:X(this.find(e).id).sp,gs:gsp6(this.find(e).id)}}},"-zbroken"([e]){return{text:`¡${this.S(e)} no ha podido protegerse del todo!`,wait:450}},"-burst"([e]){return this.sides[this.side(e)].zeta=!1,{text:`¡${this.S(e)} brilla con una Ultraexplosión!`,kind:`big`,wait:700,fx:{k:`other`,...this.spot(e),id:`ultraburst`}}}')
R5('if(a===`typechange`){if(!n&&r.of)','if(a===`dynamax`)return n=n&&z.species[i.id]?.gx,i.vol.dynamax=n?`Gigamax`:`Dinamax`,i.dt=this.turn,this.sides[this.side(e)].dina=!0,{text:`¡${this.S(e)} se ha ${n?`gigamaxizado`:`dinamaxizado`}!`,kind:`big`,wait:900,fx:{k:`dina`,sp:X(i.id).sp,gs:n&&gsp6(i.id),mia:!this.rival(e)}};if(a===`typechange`){if(!n&&r.of)')
R5('i=Y(t.replace(/^\\w+: /,``));return delete r.vol[i],','i=Y(t.replace(/^\\w+: /,``));if(i===`dynamax`)return delete r.vol.dynamax,{text:`${this.S(e)} vuelve a su tamaño.`,wait:500,fx:{k:`dina`,mia:!this.rival(e)}};return delete r.vol[i],')
R5('e&&(e.guard=!1)','if(e){e.guard=!1;let t=e.vol.dynamax;t&&(e.vol.dynamax=`${t.split(`,`)[0]}, ${3-this.turn+e.dt<2?`último turno`:`quedan 2`}`)}')
R5('move([e,t,n],r){let i=Y(t);z.moves[i];let a=','move([e,t,n],r){let i=Y(typeof r.anim==`string`&&/^Z-/.test(t)?r.anim:t.replace(/^Z-/,``)),a=')
R5('return r.from||(a.acts++,a.used=[...new Set([...a.used,i])])','return r.from||(a.acts++,z.moves[i]?.y||(a.used=[...new Set([...a.used,i])]))')
R5('/^\\|-anim\\|/.test(e))?e+`|[now]`:e)','/^\\|-anim\\|/.test(e))?e+`|[now]`:/^\\|-zpower\\|/.test(e)?(t=>t?`${e}|[mz]${t.split(`|`)[3]}`:e)(n.slice(t+1,t+4).find(e=>/^\\|move\\|/.test(e))):e).flatMap(e=>/^\\|move\\|[^|]*\\|G-Max /.test(e)&&!e.includes(`[from]`)?[`|-gmax6|${e.split(`|`).slice(2,4).join(`|`)}`,e]:e)')
R5('function _m(e,t,n=1){','function _m(e,t,n=1){if(t?.k===`zeta`&&e)return ZM6(e,t,n);if(t?.k===`dina`&&e)return DN6(e,t,n);')
R5('(this.find(e).guard=!0),{protect:','(this.find(e).guard=!0),{maxguard:`¡${this.S(e)} se está protegiendo!`,protect:')
R5('confusion:`${this.S(e)} está confuso…`,protect:','confusion:`${this.S(e)} está confuso…`,maxguard:`¡${this.S(e)} se ha protegido!`,protect:')
R5('"-block"([e,t]){return`','"-block"([e,t]){return Y(t)===`dynamax`?`¡No le afecta ${this.a(e)} mientras es gigante!`:`')
# figuras gigantes
R5('let{sp:o,n:s}=X(a.id),g6=','let{sp:o,n:s,gi:gi6}=gz6(a,r),g6=')
R5('${a.fainted?`out`:``} ${i?`acting`:``}`,children:[K(`div`,{class:`shadow`}),','${a.fainted?`out`:``} ${i?`acting`:``} ${a.vol.dynamax&&!a.fainted?gi6?`dina6 giga6`:`dina6`:``}`,children:[K(`div`,{class:`shadow`}),')
R5('"data-mon":`${t}${n}`,children:g6?','"data-mon":`${t}${n}`,children:[a.vol.dynamax&&!a.fainted&&K(`i`,{class:`nube6`,"aria-hidden":`true`},`nube`),g6?')
R5('K(`img`,{class:d,...nc(o,r),...u})}),a.vol.substitute','K(`img`,{class:d,...nc(o,r),...u})]}),a.vol.substitute')
# contadores de mecánicas
i=s5.index('fg=({state:e,n:t,opts:n})=>');j=s5.index('),pg={1:`Primer combate',i)
s5=s5[:i]+'fg=({state:e,n:t,opts:n})=>{let r=rg6(n),i=e.sides[t],a=r.una&&(i.mega||i.zeta||i.dina||i.tera);return K(`p`,{class:`charges`,children:[[`mega`,`Mega`,i.mega||i.mons.some(e=>B(e.id,n).length)],[`zeta`,`Z`,r.z],[`dina`,r.g?`Dina/Giga`:`Dinamax`,r.d],[`tera`,`Tera`,r.t]].filter(e=>e[2]).map(([e,t])=>K(`span`,{class:i[e]||a?`used`:``,title:i[e]?`${t}: ya usada en este combate`:a?`${t}: ya no se puede, solo vale una por combate`:`${t}: sin usar`,children:t},e))})'+'}'+s5[j+1:]
R5('b&&rc(b.split(`,`)','rg6(t.opts).g&&f.sides.forEach((e,t)=>e.dina||e.on.forEach(e=>{let n=e&&!e.fainted&&z.species[e.id]?.gx&&gsp6(e.id,t===g);n&&GX6.pre([n],{back:t===g})}));b&&rc(b.split(`,`)')
# botones
i=s5.index('x&&(O||k)&&K(`div`,{class:`powers`,');j=s5.index('x&&!f&&K(`ul`,{class:`attacks`,',i)
s5=s5[:i]+'x&&K(PW6,{x,y,u,ee,O:x.canUltraBurst?null:O,k,usa:e=>r6u||C(e)}),'+s5[j:]
R5('O=x?.canMegaEvo&&!C(`mega`)&&rg(y,r),k=!C(`terastallize`)&&x?.canTerastallize,','r6u=rg6(r.opts).una&&c.some(e=>e.power),O=!r6u&&x?.canMegaEvo&&!C(`mega`)&&rg(y,r),k=!r6u&&!C(`terastallize`)&&x?.canTerastallize,')
R5('children:x.moves.map((e,t)=>{let n=te(e)','children:at6(x,u).map((e,t)=>{let n=te(e)')
R5('te=e=>z.moves[Y(e.move)','te=e=>e.m6||z.moves[Y(e.move)')
# capitanes y motor en el módulo de la partida
R5('HP.capOk(e,s.opts.mode)&&','HP.capOk(e,s.opts.mode,s.opts)&&')
R5('HP.anyCap(e,Math.random)','HP.anyCap(e,Math.random,s.opts)')
R5('as v};\n' if 'as v};\n' in s5 else 'HP as v};','HP as v,eq6 as eqS,mot6 as motS,tope6 as topeS};' if 'as v};\n' not in s5 else 'as v,eq6 as eqS,mot6 as motS,tope6 as topeS};\n')
exec(open('/home/claude/w/bot13.py',encoding='utf8').read())
open(IX,'w',encoding='utf8').write(s5)
MT=AS5+'match-BiLvDbuL.js';m=open(MT,encoding='utf8').read()
def RM(a,b,n=1):
    global m
    assert m.count(a)==n,(m.count(a),a[:100]);m=m.replace(a,b)
RM('import{v as HP,','import{eqS,motS,topeS,v as HP,')
RM('!HP.capOk(t,r.opts.mode)','!HP.capOk(t,r.opts.mode,r.opts)')
RM('HP.anyCap(e.opts.mode,this.random)','HP.anyCap(e.opts.mode,this.random,e.opts)')
RM('return`Ese Pokémon ya no está disponible`;','return`Ese Pokémon ya no está disponible`;if(topeS(n,e,t))return`Ya tienes los legendarios restringidos que permiten las reglas`;')
RM('s=Object.fromEntries(o.map(e=>[e,t(a.pool[e],r?.[e],a.opts)]));if(a.phase===`build`){','s=Object.fromEntries(o.map(e=>[e,t(a.pool[e],r?.[e],a.opts)]));if(a.phase!==`build`)s=eqS(o,s,a.pool,a.opts);else if(Array.isArray(n))for(let e of n)Array.isArray(e)&&e.every(e=>o.includes(e))&&Object.assign(s,eqS(e,s,a.pool,a.opts));if(a.phase===`build`){')
RM('return i.map(n=>l(e.pool[n],t(e.pool[n],a?.[n],e.opts)))}','let o=eqS(i,a,e.pool,e.opts);return i.map(t=>l(e.pool[t],o[t],e.opts))}')
RM('megas:e.opts.megas,inputs:[]','megas:e.opts.megas,reglas:motS(e.opts),inputs:[]')
RM('let n=this.available().sort(','let n=this.available().filter(n=>!topeS(e,t,n)).sort(')
open(MT,'w',encoding='utf8').write(m)
# capitanes: solo los que permiten las reglas
HO=AS5+'hoops-4.js';o=open(HO,encoding='utf8').read()
def RH(a,b,n=1):
    global o
    assert o.count(a)==n,(o.count(a),a[:100]);o=o.replace(a,b)
RH('createHoops({z,','createHoops({z,ok6,')
RH('function Captain({room,view}){const me=view.you,mode=view.opts.mode,P=SP[mode],ball=!!P,all=every(mode),ok=id=>id&&z.species[id]&&!z.species[id].mega,','const permite=(mode,o)=>{const l=every(mode);if(!o||mode!==\'battle\')return l;return l.map(x=>{const j=x.ids.map((_,j)=>j).filter(j=>ok6(x.ids[j],o));return j.length===x.ids.length?x:j.length?{...x,ids:j.map(i=>x.ids[i]),keys:j.map(i=>x.keys[i]),v:z.species[x.ids[j[0]]]}:null}).filter(Boolean)};\nfunction Captain({room,view}){const me=view.you,mode=view.opts.mode,P=SP[mode],ball=!!P,todos=every(mode),pr=L(null),all=pr.current??=permite(mode,view.opts),ok=id=>id&&capOk(id,mode,view.opts),')
RH('`Vale cualquiera, legendarios incluidos. ${foe} no ve a quién eliges hasta que estéis los dos.`','`${all.length===todos.length?\'Vale cualquiera, legendarios incluidos.\':`Las reglas permiten ${all.length} de ${todos.length}.`} ${foe} no ve a quién eliges hasta que estéis los dos.`')
RH('const anyCap=(mode,rnd)=>{const l=every(mode);','const anyCap=(mode,rnd,o)=>{const l=permite(mode,o);')
RH("capOk=(id,mode)=>typeof id==='string'&&Object.hasOwn(z.species,id)&&!z.species[id].mega;","capOk=(id,mode,o)=>typeof id==='string'&&Object.hasOwn(z.species,id)&&!z.species[id].mega&&(!o||mode!=='battle'||ok6(id,o));")
open(HO,'w',encoding='utf8').write(o)
# GIF de las formas Gigamax, sin cambios y con su nombre original
SHW='/home/claude/pokeapi/sprites/sprites/pokemon/other/showdown/'
GN={l.split(',')[1]:l.split(',')[0] for l in open('/home/claude/pokeapi/pokemon.csv') if 'gmax' in l}
sp=lambda n:{'toxtricity-amped-gmax':'toxtricity-gmax','toxtricity-low-key-gmax':'toxtricity-lowkeygmax','urshifu-single-strike-gmax':'urshifu-gmax','urshifu-rapid-strike-gmax':'urshifu-rapidstrikegmax'}.get(n,n)
exs=set(re.findall(r'"sp":"([\w-]+gmax)"',s5));GN={sp(n):v for n,v in GN.items()};print('gmax sin GIF:',sorted(exs-set(GN)),'| sobran:',sorted(set(GN)-exs))
g=open(AS5+'gifs-1.js',encoding='utf8').read();nums=sorted(GN.values(),key=int)
if ' '+nums[0]+',' not in g.split('GIFDIM=')[1].split('`')[1]:
    gs=re.search(r'GIFSET=(\{.*?\})',g,re.S);G6=json.loads(gs[1])
    for k,d in {'f':'','b':'back/','s':'shiny/','t':'back/shiny/'}.items():
        L=[(r,json.dumps({'file':f'{d}{r}.gif','src':'data:image/gif;base64,'+base64.b64encode(open(f'{SHW}{d}{r}.gif','rb').read()).decode()},separators=(',',':'))) for r in nums if os.path.exists(f'{SHW}{d}{r}.gif')]
        n0=G6[k].count('|')+1
        for q in range(0,len(L),6):
            open(f'/home/claude/dev/g/{k}{n0+q//6}.json','w').write('[\n'+',\n'.join(x for _,x in L[q:q+6])+'\n]');G6[k]+='|'+' '.join(f'{r}:{len(x)}' for r,x in L[q:q+6])
    dim=lambda p:struct.unpack('<HH',open(SHW+p,'rb').read(10)[6:10]) if os.path.exists(SHW+p) else (0,0)
    g=g[:gs.start(1)]+json.dumps(G6,indent=0)+g[gs.end(1):]
    i=g.index('GIFDIM=`');j=g.index('`',i+8);g=g[:j]+''.join(' '+','.join(map(str,[r,*dim(r+'.gif'),*dim('back/'+r+'.gif')])) for r in nums)+g[j:]
    i=g.index('GIFSP=`');j=g.index('`',i+7);g=g[:j]+''.join(f' {n}:{r}' for n,r in GN.items())+g[j:]
    open(AS5+'gifs-1.js','w',encoding='utf8').write(g)
c5=open(C5,encoding='utf8').read()+rd('reglas.css');open(C5,'w',encoding='utf8').write(c5)
for f,x in((IX,s5),(MT,m),(HO,o)):
    open('/tmp/i5.mjs','w',encoding='utf8').write(x);print(os.path.basename(f),subprocess.run(['node','--check','/tmp/i5.mjs'],capture_output=True,text=True).stderr[:900] or 'ok13',len(x)//1024,'KB')
