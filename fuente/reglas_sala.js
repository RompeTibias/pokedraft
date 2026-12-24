// ---- reglamentos y panel de reglas de la sala
var LG6={"":`Todos`,ou:`Sin los Uber de OU`,nd:`Sin los Uber de National Dex`,sin:`Sin restringidos ni singulares`,r1:`Un restringido por jugador, sin singulares`,r2:`Dos restringidos por jugador, sin singulares`,nada:`Sin legendarios, singulares, Ultraentes ni Paradojas`},
DX6={"":`Todos los juegos`,sv:`Los de Escarlata y Púrpura`,ss:`Los de Espada y Escudo`,ch:`Los de Pokémon Champions`},
SU6={0:`Sin límite`,1:`Un rival dormido a la vez`,2:`Prohibido dormir`},
MO6=e=>({megas:e.megas,...rg6(e)}),
MEC6=[[`megas`,`Mega`],[`z`,`Mov. Z`],[`d`,`Dinamax`],[`g`,`Gigamax`],[`t`,`Tera`]],
nm7=(e,t,o=`y`)=>e.map(e=>z[t][e]?.n).filter(Boolean).reduce((e,t,n,r)=>e+(n?n===r.length-1?` ${o} `:`, `:``)+t,``),
CL7=()=>CL7.v||=[[`una`,`Una mecánica por jugador`,`Quien use la mega, un Z, Dinamax o la tera ya no puede usar otra en ese combate`],[`ko`,`Sin K.O. directos`,nm7(PR7.ko,`moves`)],[`eva`,`Sin subir la evasión`,[nm7(PR7.evm,`moves`),nm7(PR7.evi,`items`),nm7(PR7.eva,`abilities`)].filter(Boolean).join(`; `)],[`obj`,`Sin repetir objetos`,`Cada objeto, una sola vez por equipo`],[`hie`,`Cláusula del hielo`,`Solo un rival congelado a la vez`],[`moo`,`Sin ${z.abilities.moody.n}`,`Habilidad que sube características al azar`],[`tra`,`Sin ${nm7(PR7.tra,`abilities`,`ni`)}`,`Habilidades que no dejan cambiar`],[`rel`,`Sin ${z.moves.batonpass.n}`,`Pasar las mejoras al que entra`],[`her`,`Sin ${nm7(PR7.her,`moves`,`ni`)}`,`Los prohíbe Smogon`],[`sur`,`Sin ${nm7(PR7.sur,`items`,`ni`)}`,`Objetos que hacen retroceder`],[`gar`,`Sin ${z.items.quickclaw?.n||`Garra Rápida`}`,`Objeto que a veces da el primer turno`],[`tb`,`Sin ${z.moves.terablast.n}`,`Lo prohíbe OU`]].filter(([e])=>e!==`gar`||z.items.quickclaw),
T9=[1,2,3,4,5,6,7,8,9],F6={z:!1,d:!1,g:!1,t:!1},SM6={ko:!0,eva:!0,moo:!0,tra:!0,rel:!0,sur:!0,her:!0},
PRE6=[
 [`Para jugar`,[
  [`Todo vale`,`Megas, movimientos Z, Dinamax, Gigamax y tera. Solo está la cláusula del sueño.`,{megas:!0,rg:{}}],
  [`Equilibrado`,`Todas las mecánicas, pero cada uno usa solo una por combate. Sin K.O. directos ni subidas de evasión.`,{megas:!0,rg:{una:!0,ko:!0,eva:!0}}],
  [`Clásico`,`Sin mecánicas especiales, con las tres cláusulas de siempre: sueño, K.O. directo y evasión.`,{megas:!1,rg:{...F6,ko:!0,eva:!0}}],
  [`Liga draft`,`Como las ligas draft de Showdown: tera, y cláusulas de sueño, K.O. directo y evasión.`,{megas:!1,rg:{...F6,t:!0,ko:!0,eva:!0}}]]],
 [`Smogon`,[
  [`OU`,`9.ª generación: tera, prohibido dormir y sin los Uber.`,{megas:!1,power:`all`,gens:T9,rg:{...F6,t:!0,sue:2,...SM6,tb:!0,leg:`ou`,dex:`sv`}}],
  [`National Dex`,`Todos los Pokémon, con megas y movimientos Z, sin tera y sin los Uber.`,{megas:!0,power:`all`,gens:T9,rg:{...F6,z:!0,...SM6,gar:!0,leg:`nd`}}],
  [`Anything Goes`,`Megas, movimientos Z y tera, sin ninguna prohibición ni cláusula.`,{megas:!0,power:`all`,gens:T9,rg:{...F6,z:!0,t:!0,sue:0}}]]],
 [`Torneos oficiales`,[
  [`VGC 2019`,`Ultrasol y Ultraluna: megas y movimientos Z. Dos restringidos por jugador y sin repetir objetos.`,{megas:!0,power:`all`,gens:[1,2,3,4,5,6,7],rg:{...F6,z:!0,sue:0,obj:!0,leg:`r2`}}],
  [`VGC 2022`,`Espada y Escudo: Dinamax y Gigamax. Dos restringidos por jugador y sin repetir objetos.`,{megas:!1,power:`all`,gens:T9,rg:{...F6,d:!0,g:!0,sue:0,obj:!0,leg:`r2`,dex:`ss`}}],
  [`Regulación G`,`Escarlata y Púrpura: tera. Un restringido por jugador y sin repetir objetos.`,{megas:!1,power:`all`,gens:T9,rg:{...F6,t:!0,sue:0,obj:!0,leg:`r1`,dex:`sv`}}],
  [`Regulación H`,`Escarlata y Púrpura: tera, sin legendarios ni Paradojas y sin repetir objetos.`,{megas:!1,power:`all`,gens:T9,rg:{...F6,t:!0,sue:0,obj:!0,leg:`nada`,dex:`sv`}}],
  [`Regulación I`,`Escarlata y Púrpura: tera. Dos restringidos por jugador y sin repetir objetos.`,{megas:!1,power:`all`,gens:T9,rg:{...F6,t:!0,sue:0,obj:!0,leg:`r2`,dex:`sv`}}],
  [`Champions M-D`,`La de ahora mismo en Pokémon Champions: solo megas, sus Pokémon y sin repetir objetos.`,{megas:!0,power:`all`,gens:T9,rg:{...F6,sue:0,obj:!0,dex:`ch`}}]]]],
cual6=e=>{for(let[,t]of PRE6)for(let n of t){let t=n[2];if(t.megas===e.megas&&(!t.power||t.power===e.power)&&(!t.gens||t.gens.join()===e.gens.join())&&JSON.stringify(rgN6(t.rg))===JSON.stringify(rgN6(e.rg)))return n}return null},
// todo lo que está activo, en frases cortas
lista6=e=>{let t=rg6(e),n=[];t.sue!==0&&n.push(t.sue===1?`Cláusula del sueño`:`Prohibido dormir`);for(let[e,r]of CL7())t[e]&&n.push(r);t.leg&&n.push(LG6[t.leg]);t.dex&&n.push(`Solo ${DX6[t.dex][0].toLowerCase()+DX6[t.dex].slice(1)}`);return n},
DM6=({g:e})=>K(`svg`,{class:`dm6`,viewBox:`0 0 32 32`,"aria-hidden":`true`,children:[K(`path`,{d:`M16 3 27 29H20.500L16 17 11.500 29H5Z`}),K(`path`,{d:e?`M4 13h24l-3 4H7ZM7 21h18l-2 3H9Z`:`M4 14h24l-3 4H7Z`,class:`r`})]}),
IM6=({k:e})=>e===`megas`?K(il,{}):e===`z`?K(`i`,{class:`zx6`,"aria-hidden":`true`}):e===`t`?K(`img`,{src:G(`tera/Stellar`)||G(`tera/Normal`),alt:``}):K(DM6,{g:e===`g`});
function REG6({o:e,c:t}){let n=cual6(e),r=MO6(e),i=e=>t({rg:{...r6(),...e}}),r6=()=>rgN6(e.rg),a=e=>{if(e===`megas`)return t({megas:!r.megas});let n=!r[e];i(e===`d`?{d:n,g:n}:e===`g`?{g:n,d:n||r.d}:{[e]:n})};
 return[K(`fieldset`,{class:`reg6`,children:[K(`legend`,{children:`Reglamento`}),PRE6.map(([e,r])=>K(`div`,{class:`gr6`,children:[K(`h4`,{children:e}),K(`div`,{children:r.map(e=>K(`button`,{type:`button`,"aria-pressed":n===e,onClick:()=>t({...e[2],rg:rgN6(e[2].rg)}),children:e[0]},e[0]))})]},e)),K(`p`,{class:`pd6`,"aria-live":`polite`,children:[K(`b`,{children:n?n[0]:`A tu medida`}),n?n[1]:`Has cambiado algo a mano. Elige un reglamento para volver a uno preparado.`]})]},`reg`),
 K(`fieldset`,{children:[K(`legend`,{children:`Mecánicas, una vez por jugador y combate`}),K(`div`,{class:`mec6`,children:MEC6.map(([e,t])=>K(`button`,{type:`button`,"aria-pressed":!!r[e],onClick:()=>a(e),children:[K(IM6,{k:e}),K(`b`,{children:t}),K(`small`,{children:r[e]?`Sí`:`No`})]},e))})]},`mec`),
 K(`details`,{class:`cl6`,children:[K(`summary`,{children:[K(`b`,{children:`Cláusulas y prohibiciones`}),K(`small`,{children:lista6(e).join(` · `)||`Ninguna`})]}),
  K(`div`,{class:`sl6`,children:[[`sue`,`Dormir`,SU6],[`leg`,`Legendarios`,LG6],[`dex`,`Pokémon que valen`,DX6]].map(([e,n,a])=>K(`label`,{for:`rg-${e}`,children:[K(`span`,{children:n}),K(`select`,{id:`rg-${e}`,value:String(r[e]),onChange:n=>{let r=n.currentTarget.value;e===`leg`&&/^r/.test(r)?t({power:`all`,rg:{...r6(),leg:r}}):i({[e]:e===`sue`?+r:r})},children:Object.entries(a).map(([e,t])=>K(`option`,{value:e,children:t},e))})]},e))}),
  r.leg&&/^(r|s)/.test(r.leg)&&K(`p`,{class:`nota6`,children:`Restringidos son los más fuertes: Mewtwo, Kyogre, Rayquaza, Zacian, Miraidon… Singulares, los de evento: Mew, Darkrai, Arceus…`}),
  K(`div`,{class:`sw6`,children:CL7().map(([e,t,n])=>K(`label`,{for:`rg-${e}`,children:[K(`input`,{type:`checkbox`,role:`switch`,id:`rg-${e}`,checked:!!r[e],onChange:()=>i({[e]:!r[e]})}),K(`span`,{children:[K(`b`,{children:t}),K(`small`,{children:n})]})]},e))})]},`cl`)]}
// recordatorio de las reglas mientras se montan los equipos
function RS6({o:e}){if(e.mode!==`battle`)return null;let t=cual6(e),n=MO6(e);return K(`details`,{class:`rs6`,children:[K(`summary`,{children:[`Reglas: `,K(`b`,{children:t?t[0]:`a vuestra medida`})]}),K(`p`,{children:[`Mecánicas: ${MEC6.filter(([e])=>n[e]).map(e=>e[1]).join(`, `)||`ninguna`}. `,lista6(e).join(`. `),lista6(e).length>0&&`.`]})]})}
// ---- combate: botones de mecánicas, ataques convertidos y formas gigantes
var gsp6=(e,t)=>{let n=z.extra[`${e}gmax`]?.sp;return n&&(!t||GX6.ficha(n,{back:!0})?.w)?n:null},
gz6=(e,t)=>{let n=X(e.id);if(!/^Gigamax/.test(e.vol.dynamax||``))return n;let r=gsp6(e.id,t);return r?{...n,sp:r,gi:!0}:n};
function at6(e,t){let n=e=>z.moves[Y(e.move).replace(/\d+$/,``)]||z.moves[e.id]||null;
 if(t===`zmove`&&e.canZMove)return e.moves.map((t,r)=>{let i=e.canZMove[r],a=n(t);if(!i)return{...t,disabled:!0};let o=z.moves[Y(i.move)],s=o?{...o,c:a&&a.c!==`Z`?a.c:o.c,p:o.p||a?.zp||0,a:0}:{...a,n:`${a.n} Z`,a:0,x:a.ze?`Primero: ${a.ze}`:``};return{...t,move:i.move,target:i.target||t.target,m6:s,disabled:!1}});
 let r=e.maxMoves&&(t===`dynamax`||!e.canDynamax)&&e.maxMoves.maxMoves;
 return r?e.moves.map((e,t)=>{let i=r[t],a=n(e),o=z.moves[i.move];return{...e,move:i.move,target:i.target,disabled:!!i.disabled,m6:o&&{...o,c:i.move===`maxguard`?`Z`:a?.c||o.c,p:o.p||a?.xp||0,a:0}}}):e.moves}
function PW6({x:e,y:t,u:n,ee:r,usa:i,O:a,k:o}){let s=[],c=n=>n===e?`Activado: elige el ataque`:``;
 a&&s.push([`mega`,`mega`,K(q,{sp:X(a).sp}),`Megaevolucionar`,X(a).n,!0]);
 if(e.canZMove&&!i(`zmove`))s.push([`zmove`,`zeta`,K(el,{id:t.item}),`Movimiento Z`,`Con ${z.items[t.item]?.n||`su cristal`}`]);
 if(e.canDynamax&&!i(`dynamax`)){let t=e.maxMoves?.gigantamax;s.push([`dynamax`,`dina`,K(DM6,{g:!!t}),t?`Gigamax`:`Dinamax`,`Gigante 3 turnos, con el doble de PS`])}
 o&&s.push([`terastallize`,`tera`,K(`img`,{src:G(`tera/${o}`),alt:``}),`Teracristalizar`,`Pasa a ser de tipo ${z.types[o]||`Astral`}`]);
 return s.length?K(`div`,{class:`powers c${s.length}`,children:s.map(([e,t,i,a,s,c])=>K(`button`,{class:`power ${t}`,"data-t":t===`tera`?o:void 0,"aria-pressed":n===e,onClick:()=>r(e),children:[i,K(`span`,{children:[K(`b`,{children:a}),K(`small`,{children:n===e?`Activado: elige su ataque`:s})]}),c&&K(il,{})]},e))}):null}
// letrero a pantalla completa del movimiento Z y de los movimientos Gigamax
function ZM6(e,t,n){let r=e.closest?.(`.stage`)||e,i=document.createElement(`div`),a=calm6();i.className=`zeta6 ${t.g?`giga`:``} ${t.mia?`mia`:``}`;i.dataset.t=t.t||`Normal`;i.style.setProperty(`--v`,1/n);i.setAttribute(`aria-hidden`,`true`);
 i.innerHTML=`<i class="ray"></i><i class="cri"></i><b></b>`;i.lastChild.textContent=t.n;if(t.gs){let e=GX6.es(t.gs),n=[!1,!0].map(n=>{let r=GX6.ficha(t.gs,{back:n,vario:e});return r?.w&&GX6.url(r)}).find(Boolean);if(n){let e=new Image;e.src=n;e.alt=``;i.classList.add(`fig`);i.querySelector(`.cri`).after(e)}}r.append(i);t.sp&&setTimeout(()=>cc(t.sp,!!t.g),200/n);let o=a?900:1500;setTimeout(()=>i.remove(),o/n+80);return o}
// destello al hacerse gigante o al volver a su tamaño
function DN6(e,t,n){let r=e.closest?.(`.stage`)||e;t.sp&&cc(t.sp,!0);t.gs&&GX6.pre([t.gs]);if(calm6())return 200;let i=document.createElement(`div`);i.className=`dn6 ${t.mia?`mia`:``}`;i.style.setProperty(`--v`,1/n);r.append(i);setTimeout(()=>i.remove(),900/n);return 500}
