import json,re,shutil,os
SRC='/home/claude/site_fast/assets/';DST='/home/claude/dev/assets/'
s=open(SRC+'index-CM3n_42Y.js',encoding='utf8',newline='').read()
def r(o,n,c=1):
    global s
    assert s.count(o)==c,(s.count(o),o[:110]); s=s.replace(o,n)
Z2=json.load(open('/home/claude/w/z2.json'))
def tpl(o): return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
for k in ('species','moves','abilities'):
    i=s.index(k+':JSON.parse(`'); st=i+len(k)+13; en=s.index('`)',st); s=s[:st]+tpl(Z2[k])+s[en:]
s='import{createHoops}from"./hoops-4.js";import{createCine}from"./cine-3.js";'+s
# opciones
r('power:`normal`,megas:!0,timer:0}','power:`normal`,megas:!0,timer:0,mode:`battle`,nfe:!1,cap:!0}')
r('timer:[0,30,60,120].includes(e.timer)?e.timer:0}}','timer:[0,30,60,120].includes(e.timer)?e.timer:0,mode:[`hoops`,`foot`].includes(e.mode)?e.mode:`battle`,nfe:e.nfe===!0,cap:e.cap!==!1}}')
r('!r.mega&&e.gens.includes(r.g)&&(','!r.mega&&(e.nfe||!r.nfe)&&e.gens.includes(r.g)&&(')
# mesa sin repetidos
a=s.index('function sr(e,t){'); b=s.index('}var V=(',a)+1
s=s[:a]+'''function sr(e,t,x=[]){let n=ln(t),r=ar(e),i=[],h=(x.forEach(e=>r.size>30&&r.delete(e)),R.get(`seen`)||sr.m||[]),g=new Map(h.map((e,t)=>[e,t])),a=e=>e[Math.floor(n()*e.length)],o=t=>B(t,e).length>0,s=[...r.keys()].map(e=>[e,g.get(e)??-1,n()]).sort((e,t)=>e[1]-t[1]||e[2]-t[2]).map(e=>e[0]),c=e=>r.get(e).some(o),l=s.filter(c).slice(0,5),u=s.filter(e=>!l.includes(e)),d=[...l,...u.filter(e=>!c(e)),...u.filter(c)].slice(0,30);if(d.length<30)throw Error(`No hay 30 Pokémon distintos con esas opciones`);for(let e of d)i.push(a(l.includes(e)?r.get(e).filter(o):r.get(e)));sr.m=[...h.filter(e=>!d.includes(e)),...d].slice(-1400),R.set(`seen`,sr.m);return i.sort((e,t)=>z.species[e].num-z.species[t].num)}'''+s[b:]
# ficha para los que no tienen dibujo
r('function tl({kind:e,id:t,cls:n=``,alt:r=``,...i}){','''var TC={Normal:`#8d9199`,Fire:`#e8622a`,Water:`#3583d8`,Electric:`#f2c51d`,Grass:`#3f9f45`,Ice:`#6fcfc6`,Fighting:`#c23a5b`,Poison:`#a453c0`,Ground:`#c06f3a`,Flying:`#7f9be0`,Psychic:`#ee5f6c`,Bug:`#83a51f`,Rock:`#a89a62`,Ghost:`#5564ab`,Dragon:`#0f62b6`,Dark:`#4b4656`,Steel:`#5a8ea2`,Fairy:`#ec8fe0`},FM=new Map;function FC(e){if(!FM.size)for(let e of Object.values(z.species))FM.has(e.sp)||FM.set(e.sp,e);let t=FM.get(e);if(!t)return null;if(t.chip)return t.chip;let[n,r=n]=t.t.map(e=>TC[e]),i=t.n.replace(/&/g,`y`).replace(/[<>"']/g,``),a=Math.min(19,150/i.length);return t.chip=`data:image/svg+xml,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" stop-color="${n}"/><stop offset=".5" stop-color="${r}"/></linearGradient></defs><rect x="17" y="13" width="110" height="118" rx="20" fill="url(#g)" stroke="#fff" stroke-width="6"/><rect x="23" y="88" width="98" height="28" fill="#fff"/><text x="72" y="74" text-anchor="middle" font-family="Impact,Arial Narrow,sans-serif" font-size="46" fill="#fff">${String(t.num).padStart(3,`0`)}</text><text x="72" y="108" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${a}" fill="#17171f">${i}</text></svg>`)}function CP(e){FM.size||FC(e);let t=FM.get(e);if(!t?.ev)return Promise.reject(Error(e));return t.pic?Promise.resolve(t.pic):t.pw||=ps(`home`,t.ev).then(()=>{let r=fs(`home`,t.ev);if(!r)throw Error(e);return new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=r})}).then(async e=>{let n=document.createElement(`canvas`);n.width=n.height=192;let r=n.getContext(`2d`),[i,a=i]=t.t.map(e=>TC[e]),o=r.createLinearGradient(14,14,178,178);o.addColorStop(.5,i),o.addColorStop(.5,a),r.beginPath(),r.roundRect(12,12,168,168,30),r.fillStyle=o,r.fill(),r.save(),r.clip(),r.globalAlpha=.22,r.fillStyle=`#fff`,r.beginPath(),r.arc(96,88,66,0,7),r.fill(),r.restore(),r.lineWidth=9,r.strokeStyle=`#fff`,r.stroke(),r.imageSmoothingQuality=`high`,r.drawImage(e,22,12,148,148),r.fillStyle=`#17171f`,r.beginPath(),r.roundRect(60,146,72,30,15),r.fill(),r.fillStyle=`#fff`,r.font=`700 23px "Passion One",Impact,sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(String(t.num).padStart(3,`0`),96,162);return t.pic=URL.createObjectURL(await new Promise(e=>n.toBlob(e,`image/webp`,.92)))}).catch(e=>{t.pw=null;throw e})}function tl({kind:e,id:t,cls:n=``,alt:r=``,...i}){''')
r('return I(()=>{if(!o||s)return;let n=!0;return ps(e,t)','return I(()=>{if(!o&&(FM.size||FC(t),FM.get(t)?.ev&&!FM.get(t).pic)){let e=!0;return CP(t).then(()=>e&&a(e=>e+1),()=>{}),()=>{e=!1}}if(!o||s)return;let n=!0;return ps(e,t)')
r('K(`img`,{class:n,src:s||ms(hs(e)),alt:r','K(`img`,{class:n,src:s||!o&&(FM.get(t)?.pic||FC(t))||ms(hs(e)),alt:r')
r('id:gs(e,e=>ds(`home`,e)),cls:`portrait`','id:ds(`home`,gs(e,e=>ds(`home`,e)))?gs(e,e=>ds(`home`,e)):e,cls:`portrait`')
# etiquetas y buscador de movimientos
r('Staller:`Desgaste`,','Staller:`Desgaste`,Doubles:`Para dobles`,')
r('p:a.t.includes(t.t)?t.p*1.5:t.p}}).sort((e,t)=>t.p-e.p||e.n.localeCompare(t.n))','cat:t.c,p:t.c===`Z`?-(WO.indexOf(e)+1||999):a.t.includes(t.t)?t.p*1.5:t.p}}).sort((e,t)=>t.p-e.p||e.n.localeCompare(t.n))')
r('function dl({title:e,options:t,value:n,onPick:r,onClose:i}){let a=L(),[o,s]=F(``);','var WO=`protect.tailwind.trickroom.followme.ragepowder.helpinghand.wideguard.swordsdance.nastyplot.dragondance.quiverdance.shellsmash.calmmind.bulkup.spore.sleeppowder.thunderwave.willowisp.toxic.leechseed.substitute.recover.roost.softboiled.slackoff.moonlight.morningsun.synthesis.taunt.encore.stealthrock.spikes.toxicspikes.stickyweb.reflect.lightscreen.auroraveil.sunnyday.raindance.sandstorm.snowscape.agility.irondefense.amnesia.partingshot.yawn.haze.defog.wish.lifedew.healpulse.coaching.allyswitch.quickguard.perishsong.disable.torment`.split(`.`);function dl({title:e,options:t,value:n,onPick:r,onClose:i}){let a=L(),[o,s]=F(``),[w,x]=F(``);')
r('l=t.filter(e=>!o||c(`${e.n} ${e.en||``} ${e.tag||``}`).includes(c(o)))','l=t.filter(e=>(!w||e.cat===w)&&(!o||c(`${e.n} ${e.en||``} ${e.tag||``}`).includes(c(o))))')
r('onInput:e=>s(e.currentTarget.value),autofocus:!0}),K(`ul`,','onInput:e=>s(e.currentTarget.value),autofocus:!0}),t.some(e=>e.cat)&&K(`div`,{class:`filters`,children:[[``,`Todos`],[`P`,`Físicos`],[`S`,`Especiales`],[`Z`,`De estado`]].map(([e,t])=>K(`button`,{type:`button`,"aria-pressed":w===e,onClick:()=>x(e),children:t},e))}),K(`ul`,')
# ataques de carga que salen al momento
r('c.lines=tt(()=>rh(e.lines),','c.lines=tt(()=>rh(e.lines).map((e,t,n)=>/^\\|-prepare\\|/.test(e)&&n.slice(t+1,t+5).some(e=>/^\\|-anim\\|/.test(e))?e+`|[now]`:e),')
r('"-prepare"([e,t,n]){return{text:`¡${this.S(e)} se prepara para ${pf(t)}!`,','"-prepare"([e,t,n],r){return r.now?{text:/^(Solar|Electro)/.test(t)&&this.weather?`¡Con ${/Rain|Primordial/.test(this.weather)?`la lluvia`:`el sol`}, ${this.s(e)} no necesita cargar ${pf(t)}!`:`¡${this.S(e)} lanza ${pf(t)} sin tener que cargarlo!`,wait:450}:{text:`¡${this.S(e)} carga ${pf(t)}! Atacará en el próximo turno.`,')
# draft de baloncesto
r('o=i?6:24,s=i?t.finalFirst','o=i?6:(HP.TOTAL[t.opts.mode]||24)-(t.caps?2:0),s=i?t.finalFirst')
r('let x=e=>z.species[t.pool[e]];return{view:t','let x=e=>{let n=z.species[t.pool[e]];let e2=HP.SP[t.opts.mode];if(!e2)return n;let r=e2.rate(n);return{...n,hoop:r,s:r.st}};return{view:t')
r('var fd=e=>e.s.reduce((e,t)=>e+t,0);','var fd=e=>e.hoop?e.hoop.ovr:e.s.reduce((e,t)=>e+t,0);')
r('K(`i`,{style:{height:`${Math.min(100,e/1.7)}%`}}),K(`span`,{children:ad[t]})]},t))}),K(`div`,{class:`kit`,children:[','K(`i`,{style:{height:`${Math.min(100,n.hoop?(e-25)/.74:e/1.7)}%`}}),K(`span`,{children:(n.hoop?n.hoop.lab:ad)[t]})]},t))}),n.hoop?K(`div`,{class:`kit hk`,children:[K(`p`,{class:`pz`,children:[K(`strong`,{children:n.hoop.ovr}),K(`b`,{children:n.hoop.pn})]}),K(`p`,{children:[K(`b`,{children:n.hoop.tr[0]}),`. `,n.hoop.tr[1],`.`]}),K(`p`,{children:[`Resistencia `,n.hoop.res]})]}):K(`div`,{class:`kit`,children:[')
r('K(`dt`,{children:ad[t]})]},t))','K(`dt`,{children:(r.hoop?r.hoop.lab:ad)[t]})]},t))')
r('children:`Los mejores disponibles`','children:HP.SP[e.view.opts.mode]?`Los mejores fichajes`:`Los mejores disponibles`')
# pantallas
r('l=!a||a.phase===`lobby`?`draft`:','l=a?.hoops?`battle`:!a||a.phase===`lobby`?`draft`:')
r('a.phase!=={draft:`build`,finaldraft:`finalbuild`}[s.current]','a.phase!=={draft:HP.SP[a.opts.mode]?`hoops`:`build`,finaldraft:`finalbuild`}[s.current]')
r('finalbuild:()=>K(nf,{room:e,view:a,at:o},`fb`)}[u]','finalbuild:()=>K(nf,{room:e,view:a,at:o},`fb`),hoops:()=>K(HP.Screen,{room:e,view:a},`h${a.hoops?.id||a.pool?.join()}`),captain:()=>K(HP.Captain,{room:e,view:a},`cap${a.games}`),reveal:()=>K(HP.Reveal,{view:a,onDone:()=>{cp.current=0,n(e=>e+1)}},`rev`)}[u===`end`&&a.hoops?`hoops`:u]')
r('s=L(null),c=L(!1),l=a?.hoops','s=L(null),c=L(!1),cp=L(0),l=a?.hoops')
r('let u=c.current?`coin`:s.current||a.phase,','a.phase===`captain`?cp.current=1:a.phase!==`coin`&&(cp.current=0);let u=cp.current&&a.phase===`coin`?`reveal`:c.current?`coin`:s.current||a.phase,')
r('g=t.pool.map((e,t)=>t).filter(e=>!i||','g=t.pool.map((e,t)=>t).filter(e=>e<30&&(!i||')
r('!t.picks.some(t=>t.i===e)),_=c.stage','!t.picks.some(t=>t.i===e))),_=c.stage')
r('K(`footer`,{class:`ticker`,children:K(`ol`,{children:e.order.map((t,n)=>{','K(`footer`,{class:`ticker`,children:K(`ol`,{style:e.final?null:{gridTemplateColumns:`repeat(${e.order.length+(e.view.caps?2:0)},minmax(48px,1fr))`},children:[...e.view.caps&&!e.final?e.view.caps.map((e,t)=>{let n=z.species[e];return K(`li`,{class:`p${t} done`,title:`Capitán`,children:[K(`b`,{children:`C`}),K(q,{sp:n.sp}),K(`span`,{children:n.n})]},`c${t}`)}):[],...e.order.map((t,n)=>{')
r('`Ahora`:``})]},n)})})}),K(md','`Ahora`:``})]},n)})]})}),K(md')
r('children:[B(t.pool[e],t.opts).length>0&&K(il,{}),n.n]})','children:[e>29&&K(`i`,{class:`capt`,title:`Capitán`,children:`C`}),B(t.pool[e],t.opts).length>0&&K(il,{}),n.n]})')
r('`Empate. Quedan 6 Pokémon en la mesa:','`Empate. Quedan ${30-t.picks.length} Pokémon en la mesa:')
r('o&&K(`p`,{class:`versus`,','o&&!t.hoops&&K(`p`,{class:`versus`,')
r('o&&t.games[0]+t.games[1]>0&&','o&&!t.hoops&&t.phase!==`end`&&t.games[0]+t.games[1]>0&&')
r('`La revancha empieza con otra mesa y otra moneda; el marcador de partidas sigue.`','`Podéis seguir con otro modo cuando queráis.`')
r('K(`button`,{class:`main`,disabled:o,onClick:()=>e.act({k:`next`}),children:o?`Esperando a ${r}…`:f}),!o&&t.ready[1-n]&&','a?K(HP.Next,{room:e,view:t}):K(`button`,{class:`main`,disabled:o,onClick:()=>e.act({k:`next`}),children:o?`Esperando a ${r}…`:f}),!a&&!o&&t.ready[1-n]&&')
# sala
r('K(`h2`,{children:`Reglas de la partida`}),','K(`h2`,{children:`Reglas de la partida`}),K(`fieldset`,{disabled:!n,children:[K(`legend`,{children:`Modo de juego`}),K(`div`,{class:`choices modes`,children:[[`battle`,`Combate`,`12 Pokémon cada uno: un combate individual y otro doble`],[`hoops`,`Baloncesto`,`8 cada uno, quinteto y táctica: un partido de cuatro cuartos`],[`foot`,`Fútbol 7`,`10 cada uno, dibujo y táctica: dos partes de 30 minutos, con la mega en directo`]].map(([e,t,n])=>K(`label`,{class:r.mode===e?`on`:``,children:[K(`input`,{type:`radio`,id:`mode-${e}`,name:`mode`,checked:r.mode===e,onChange:()=>c({mode:e})}),K(`b`,{children:t}),K(`small`,{children:n})]},e))})]}),')
r('K(`legend`,{children:`Extras`}),K(`label`,{class:`check`,children:[','K(`legend`,{children:`Extras`}),K(`label`,{class:`check nfe`,children:[K(`input`,{type:`checkbox`,id:`nfe`,checked:r.nfe,onChange:()=>c({nfe:!r.nfe})}),K(`span`,{children:`Añadir las 454 preevoluciones (salen con la imagen de su evolución)`})]}),K(`label`,{class:`check nfe`,children:[')
r('`Megaevoluciones (una por jugador y combate)`','K(`span`,{children:r.mode===`hoops`?`Megaevoluciones (una por equipo, dura un cuarto)`:r.mode===`foot`?`Megaevoluciones (una por equipo, dura 15 minutos)`:`Megaevoluciones (una por jugador y combate)`})')
r(":`Draft y combate Pokémon, uno contra uno.`",":`Draft Pokémon uno contra uno: combate, baloncesto o fútbol 7.`")
r('K(`span`,{children:`si empatáis, draft con los 6 que sobran`})]})','K(`span`,{children:`si empatáis, draft con los 6 que sobran`})]}),K(`li`,{children:[K(`b`,{children:`5 y 7`}),K(`span`,{children:`o jugadlo a baloncesto o a fútbol 7 con vuestros Pokémon`})]})')
r('var n_=e=>ce(','var HP=createHoops({z,K,F,I,L,q,J,_c,fu,rs,su,iu,au,R,G,ps,fs,ds,FC,as,big:id,homeIx:e=>ss.home.get(e),megasOf:(e,t)=>B(e,t),mark:il,chip:CP,TC,cine:createCine(TC)}),n_=e=>ce(')
r('K(`legend`,{children:`Extras`}),','K(`legend`,{children:`Extras`}),K(`label`,{class:`check nfe`,children:[K(`input`,{type:`checkbox`,id:`cap`,checked:r.cap,onChange:()=>c({cap:!r.cap})}),K(`span`,{children:`Elegir capitán antes del draft, entre todos los Pokémon`})]}),')
r('var ds=(e,t)=>ss[e].has(String(t))','var ds=(e,t)=>t!==``&&ss[e].has(String(t))')
r('B as u};','B as u,HP as v};')
open(DST+'index-CM3n_42Y.js','w',encoding='utf8',newline='').write(s)
# ---- motor de la partida
m=open(SRC+'match-BiLvDbuL.js',encoding='utf8',newline='').read()
def q(o,n):
    global m
    assert m.count(o)==1,(m.count(o),o[:90]); m=m.replace(o,n)
q('import{','import{v as HP,')
q('Object.assign(this.s,{phase:`coin`,','Object.assign(this.s,{phase:`coin`,hoops:null,vote:null,')
q('let t;try{t=a(this.s.opts,this.seed())}catch(e){return e.message}Object.assign(this.s,{phase:`coin`,','let t=null,n=this.s.opts.cap;if(!n)try{t=a(this.s.opts,this.seed())}catch(e){return e.message}Object.assign(this.s,{phase:n?`captain`:`coin`,caps:n?[null,null]:null,')
q('call(e,{side:t}){','captain(e,{id:t,ready:n}){let r=this.s;if(r.phase!==`captain`)return`Los capitanes ya están elegidos`;if(n&&!HP.capOk(t,r.opts.mode))return`Elige a uno de la lista`;n&&(r.caps[e]=t),r.ready[e]=!!n;if(!r.ready[0]||!r.ready[1])return this.changed(!1);let i;try{i=a(r.opts,this.seed(),r.caps.map(HP.baseOf))}catch(t){return r.ready[e]=!1,this.changed(!1),t.message}r.pool=[...i,...r.caps],r.ready=[!1,!1],r.phase=`coin`,this.changed()},call(e,{side:t}){')
q('owned(e){return this.s.picks.filter(t=>t.by===e).map(e=>e.i)}','owned(e){return[...this.s.caps?[30+e]:[],...this.s.picks.filter(t=>t.by===e).map(e=>e.i)]}')
q('pool:t.pool,picks:t.picks,','pool:t.pool,caps:t.caps?t.phase===`captain`?t.caps.map((t,n)=>n===e?t:null):t.caps:null,picks:t.picks,')
q('n.phase===`draft`&&r.length===24?(n.phase=`build`,n.ready=[!1,!1],n.build=[0,1].map(e=>({teams:this.split(this.owned(e)),sets:{}}))):n.phase===`finaldraft`&&r.length===6&&','n.phase===`draft`?this.full():r.length===6&&')
q('ownedFinal(e){','full(){let n=this.s;if(n.picks.length<(HP.TOTAL[n.opts.mode]||24)-(n.caps?2:0))return n.phase=`draft`;n.ready=[!1,!1],HP.SP[n.opts.mode]?(n.phase=`hoops`,HP.init(n)):(n.phase=`build`,n.build=[0,1].map(e=>({teams:this.split(this.owned(e)),sets:{}})))}over(){let e=this.s;e.phase=`end`,e.winner=HP.winner(e),e.games[e.winner]++,e.vote=[null,null],e.ready=[!1,!1]}ownedFinal(e){')
q('if(r.ready[t]=!0,!r.ready[0]||!r.ready[1])return this.changed(!1);if(r.phase===`end`)return r.phase=`lobby`,r.ready=[!1,!1],e.actions.start.call(this,0);','if(r.phase===`end`){let i=[`battle`,`hoops`,`foot`].includes(n)?n:n===null?null:r.opts.mode||`battle`;r.vote=r.vote||[null,null],r.vote[t]=i&&`${i}|${o&&r.picks.length?1:0}`,r.ready=r.vote.map(Boolean);if(!r.vote[0]||r.vote[0]!==r.vote[1])return this.changed(!1);let s=r.vote[0].endsWith(`1`);if(!s)return r.opts={...r.opts,mode:i},r.phase=`lobby`,r.ready=[!1,!1],e.actions.start.call(this,0);return HP.again(r,i),this.runner=null,this.full(),this.changed()}if(r.ready[t]=!0,!r.ready[0]||!r.ready[1])return this.changed(!1);')
q('next(t){','next(t,{mode:n,same:o}){')
q('let e=n(r.results);return e===null?','let e=N2(r.results);return e===null?')
q('var m=6500,','var N2=n,m=6500,')
q('choose(e,{choice:t,rq:n}){','live(e,t){let n=this.s;if(n.phase!==`hoops`)return null;let r=HP.live(n,e,t,this.random);if(!r)return null;r===`end`&&this.over(),this.changed()},hoop(e,{line:t,tac:n,mega:o,ready:r}){let i=this.s;if(i.phase!==`hoops`)return`El partido no está en juego`;if(i.hoops.live)return null;if(i.ready[e]&&r)return`Ya estás listo`;HP.setTeam(i,e,{line:t,tac:n,mega:o}),i.ready[e]=!!r;if(!i.ready[0]||!i.ready[1])return this.changed(!1);i.ready=[!1,!1],HP.play(i,this.random)&&this.over(),this.changed()},choose(e,{choice:t,rq:n}){')
q('e.phase===`build`||e.phase===`finalbuild`?[0,1].filter','e.phase===`build`||e.phase===`finalbuild`||e.phase===`hoops`||e.phase===`captain`?[0,1].filter')
q('e.phase===`finalbuild`?3:1)','e.phase===`finalbuild`||e.phase===`hoops`||e.phase===`captain`?3:1)')
q('${this.runner?.battle.inputLog.length}`','${this.runner?.battle.inputLog.length}/${e.hoops?.q}/${e.hoops?.live}`')
q('this.deadline=t&&this.pending().length?','this.deadline=t&&!e.hoops?.live&&this.pending().length?')
q('this.now()+t*1e3+(i?m:0)','this.now()+t*1e3+(i?m:0)+(e.phase===`hoops`&&e.hoops.q?e.opts.mode===`foot`?15e3:6e4:0)')
q('e.phase===`build`?this.action(t,{k:`build`,...','e.phase===`captain`?this.action(t,{k:`captain`,id:HP.anyCap(e.opts.mode,this.random),ready:!0}):e.phase===`hoops`?this.action(t,{k:`hoop`,ready:!0}):e.phase===`build`?this.action(t,{k:`build`,...')
q('.sort((t,n)=>r(e.pool[t],e.opts)-r(e.pool[n],e.opts))[0]','.sort((t,n)=>HP.SP[e.opts.mode]?HP.ovr(e.pool[n],e.opts.mode)-HP.ovr(e.pool[t],e.opts.mode):r(e.pool[t],e.opts)-r(e.pool[n],e.opts))[0]')
q('battle:t.battles?.length||0,','battle:t.battles?.length||0,hoops:/^(hoops|end)$/.test(t.phase)&&HP.viewFor(t,e)||null,vote:t.vote||null,')
open(DST+'match-BiLvDbuL.js','w',encoding='utf8',newline='').write(m)
shutil.copy(SRC+'battle-4L5xlYFi.js',DST)
core=open('/home/claude/w/hoops_core.js',encoding='utf8').read();ui=open('/home/claude/w/hoops_ui.js',encoding='utf8').read();core+=open('/home/claude/w/foot_core.js',encoding='utf8').read();k=ui.index('// ---- elección de capitán ----');ui=ui[:k]+open('/home/claude/w/foot_ui.js',encoding='utf8').read()+ui[k:]
open(DST+'hoops-4.js','w',encoding='utf8').write('export function createHoops({z,K,F,I,L,q,J,_c,fu,rs,su,iu,au,R,G,ps,fs,ds,FC,as,big,homeIx,megasOf,mark,chip,TC,cine}){\n'+core+ui+'}\n')
exec(open('/home/claude/w/mkcine.py',encoding='utf8').read());shutil.copy('/home/claude/w/cine.out.js',DST+'cine-3.js')
css=open(SRC+'index-DuLc_nZy.css',encoding='utf8').read();open(DST+'index-DuLc_nZy.css','w',encoding='utf8').write(css+open('/home/claude/w/hoops.css',encoding='utf8').read())
for f in ('index-CM3n_42Y.js','match-BiLvDbuL.js','hoops-4.js','cine-3.js'): shutil.copy(DST+f,'/tmp/c_'+f.replace('.js','.mjs')); assert os.system('node --check /tmp/c_'+f.replace('.js','.mjs'))==0,f
print('ok',len(s))
