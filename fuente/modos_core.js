// ---- modos subasta y torre: reglas (las lleva el anfitrión) y bot
var SUBN=6,sMin6=100,
subQ=(s,e)=>SUBN-s.picks.filter(t=>t.by===e).length,
// lo máximo que puede pujar guardando 100 para cada hueco que le falte después
subMax=(s,e)=>{let t=subQ(s,e);return t>0?s.sub.din[e]-sMin6*(t-1):0},
subPuede=(s,e,i)=>{if(subQ(s,e)<1||subMax(s,e)<sMin6)return!1;let t=max6(s.opts);return!(t&&rest6(s.pool[i])&&s.picks.filter(t=>t.by===e&&rest6(s.pool[t.i])).length>=t)},
bar6=(e,t)=>{for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e},
MD6={
 // --- subasta: quien empieza abre la puja o gasta un skip; luego se suben hasta que uno pasa
 subasta(s,e,r){s.sub={din:[1e4,1e4],sk:[2,2],ord:bar6(s.pool.map((e,t)=>t),r),n:0,abre:e,t:e,puja:null,ult:null};s.phase=`subasta`;s.ready=[!1,!1];MD6.lote(s)},
 lote(s){let u=s.sub;for(;;){if(!subQ(s,0)&&!subQ(s,1)){s.phase=`build`;s.ready=[!1,!1];s.build=[0,1].map(e=>({teams:[s.picks.filter(t=>t.by===e).map(e=>e.i)],sets:{}}));return}
   if(u.n>=u.ord.length){let e=u.ord.filter(e=>!s.picks.some(t=>t.i===e)),t=+!subQ(s,0);s.picks.push({i:e[0],by:t,v:Math.min(sMin6,u.din[t])});u.din[t]-=s.picks.at(-1).v;continue}
   let e=u.ord[u.n];if(!subPuede(s,0,e)&&!subPuede(s,1,e)){u.n++;continue}u.t=subPuede(s,u.abre,e)?u.abre:1-u.abre;u.puja=null;return}},
 vende(s){let u=s.sub,{by:e,v:t}=u.puja,n=u.ord[u.n];s.picks.push({i:n,by:e,v:t});u.din[e]-=t;u.ult={i:n,by:e,v:t,n:u.n};u.abre=1-u.abre;u.n++;MD6.lote(s)},
 puja(s,e,v){let u=s.sub;if(s.phase!==`subasta`)return`La subasta ya ha terminado`;if(u.t!==e)return`Ahora le toca a tu rival`;let t=u.puja?u.puja.v+sMin6:sMin6;if(!Number.isInteger(v)||v%sMin6||v<t)return`La puja mínima es de ${t} ₽`;if(v>subMax(s,e))return`No puedes pujar tanto: guarda 100 ₽ para cada hueco`;u.puja={by:e,v};let n=1-e;subPuede(s,n,u.ord[u.n])&&subMax(s,n)>=v+sMin6?u.t=n:MD6.vende(s);return null},
 paso(s,e){let u=s.sub;if(s.phase!==`subasta`||u.t!==e)return`Ahora no te toca`;if(!u.puja)return`Te toca empezar: puja o usa un skip`;MD6.vende(s);return null},
 skip(s,e){let u=s.sub;if(s.phase!==`subasta`||u.t!==e)return`Ahora no te toca`;if(u.puja)return`Solo puedes saltarlo si empiezas tú`;if(!u.sk[e])return`Ya has gastado tus dos skips`;u.sk[e]--;u.ult={i:u.ord[u.n],sk:e,n:u.n};u.n++;MD6.lote(s);return null},
 // cuánto daría el bot por el Pokémon que sale
 limite(s,e,lv){let u=s.sub,i=u.ord[u.n],R=s.pool.map(e=>ir(e,s.opts)).sort((e,t)=>e-t),q=R.filter(e=>e<ir(s.pool[i],s.opts)).length/R.length,T=X(s.pool[i]).t,mios=s.picks.filter(t=>t.by===e).map(e=>X(s.pool[e.i]).t),rep=mios.filter(e=>e.some(e=>T.includes(e))).length,med=u.din[e]/Math.max(1,subQ(s,e)),v=med*Math.max(.07,2.35-2.65*q)*(1-rep*.09)*(1+(((i*7919+u.n*31+e)%100)/100-.5)*[.9,.45,.2][lv]);subQ(s,1-e)||(v=sMin6*2);return Math.max(0,Math.min(subMax(s,e),Math.round(v/sMin6)*sMin6))},
 botPuja(s,e){let u=s.sub,lv=lv6(),L=MD6.limite(s,e,lv);if(!u.puja){if(u.sk[e]&&L<s.sub.din[e]/subQ(s,e)*.42&&Math.random()<.75)return{k:`skip`};let t=Math.max(sMin6,Math.min(subMax(s,e),Math.round(L*(.15+Math.random()*.3)/sMin6)*sMin6));return{k:`puja`,v:t}}let t=u.puja.v;if(t+sMin6>L)return{k:`paso`};let n=L-t,r=n>1500&&Math.random()<.4?500:n>600&&Math.random()<.5?300:sMin6;return{k:`puja`,v:Math.min(subMax(s,e),t+r)}},
 // --- torre
 torre(s,n,r){let e;try{e=bar6([...sr(s.opts,Math.floor(r()*2**32))],r)}catch(e){return e.message}s.torre={n,piso:1,est:`elige`,of:[0,1].slice(0,n).map(t=>e.slice(t*8,t*8+8)),eq:[],riv:null,bot:null,cam:[null,null],emp:!1};s.phase=`torre`;s.ready=[!1,!1];s.pool=e;s.battles=[];return null},
 clau(s,e,t){let n=s.torre.eq[e],r=obj6([n.map((e,t)=>t)],Object.fromEntries(n.map((e,t)=>[t,e.set])),n.map(e=>e.id),s.opts,t);n.forEach((e,t)=>e.set=r[t])},
 nivel:e=>Math.min(110,Math.round(76+2.2*(e-1)+(e%5?0:4))),
 rival(s,r){let T=s.torre,p=T.piso,jefe=p%5===0,N=T.n*3,usa=new Set(T.eq.flat().map(e=>z.species[e.id].b)),L=[...ar(s.opts).values()].flat().filter(e=>!usa.has(z.species[e].b)).sort((e,t)=>ir(e,s.opts)-ir(t,s.opts)),a=jefe?0:Math.max(.02,.7-.07*(p-1)),V=L.slice(Math.floor(L.length*a),Math.ceil(L.length*(a+(jefe?.14:.26)))),o=s.opts,mg=0,cz=0,eq=[],bases=new Set;
   bar6(V,r);if(jefe){let e=V.findIndex(e=>B(e,o).length||rg6(o).g&&z.species[e].gx);e>0&&V.unshift(V.splice(e,1)[0])}
   let rs=0,topeR=max6(o);for(let e of[...V,...L]){if(eq.length>=N)break;let t=z.species[e];if(bases.has(t.b)||topeR&&rest6(e)&&rs>=topeR*T.n)continue;let n=SX(e).filter(t=>legal6(e,t,o)&&!/No es de Smogon/.test(t.d||``)),i=n.filter(e=>(T.n===2)===/Dobles|VGC/i.test(e.d||``)),c=(i.length?i:n).filter(e=>!(ST6.has(e.i)&&mg>=T.n)&&!((z.items[e.i]?.zt||z.items[e.i]?.zf)&&(cz>=T.n||p<4))),l=c.slice(0,6),d=l.length?pr(e,SX(e).indexOf(l[Math.floor(r()*l.length)])):def6(e,o);
     if(jefe&&!mg&&B(e,o).length&&nr(B(e,o)[0]))d={...d,i:nr(B(e,o)[0])};ST6.has(d.i)&&mg++;(z.items[d.i]?.zt||z.items[d.i]?.zf)&&cz++;bases.add(t.b);rest6(e)&&rs++;eq.push({id:e,set:mr(e,d,o)})}
   let q=obj6(T.n===2?[[0,1,2],[3,4,5]]:[eq.map((e,t)=>t)],Object.fromEntries(eq.map((e,t)=>[t,e.set])),eq.map(e=>e.id),o);eq.forEach((e,t)=>e.set=q[t]);
   let J1=[`red`,`cynthia`,`steven`,`leon`,`n`,`diantha`,`iris`,`blue`,`guzma`,`silver`].filter(e=>dn.includes(e)),ya=[...s.faces,...T.riv?.caras||[]],W=bar6((jefe?J1:dn.filter(e=>!J1.includes(e))).filter(e=>!ya.includes(e)),r).slice(0,T.n);T.riv={caras:W,nom:W.map(e=>rn.who.find(t=>t[0]===e)[1]).join(` y `),jefe,nivel:MD6.nivel(p),eq}},
 // acciones de la torre: elegir, cambiar sets, quedarse con uno del rival y listo
 accion(s,e,a,r){let T=s.torre;if(s.phase!==`torre`||e>=T.n)return`Ahora no`;if(s.ready[e]&&a.ready!==!1)return null;
  if(T.est===`elige`){let t=a.eq;if(a.ready&&!(Array.isArray(t)&&t.length===3&&new Set(t).size===3&&t.every(t=>T.of[e][t])))return`Elige tres Pokémon`;if(!a.ready){s.ready[e]=!1;return null}T.eq[e]=t.map(t=>({id:T.of[e][t],set:def6(T.of[e][t],s.opts)}));MD6.clau(s,e);s.ready[e]=!0;if(s.ready.slice(0,T.n).every(Boolean)){T.est=`previa`;s.ready=[!1,!1];MD6.rival(s,r)}return null}
  let E=T.eq[e];if(a.set&&E[a.set.i]){E[a.set.i].set=mr(E[a.set.i].id,a.set.s,s.opts);MD6.clau(s,e,a.set.i)}
  if(a.cam&&T.bot){let{i:t,j:n}=a.cam,c=T.cam[e],w=(e,t)=>{[E[e],T.bot[t]]=[T.bot[t],E[e]]};if(!E[t]||!T.bot[n]||T.cam.some((t,r)=>r!==e&&t?.j===n))return`Ese ya se lo ha llevado tu compañero`;let l=T.eq.flat().map(e=>e.id);if(c)w(c.i,c.j);if(c&&c.i===t&&c.j===n)T.cam[e]=null;else{w(t,n);T.cam[e]={i:t,j:n}}MD6.clau(s,e)}
  if(a.ready!==void 0)s.ready[e]=!!a.ready;return s.ready.slice(0,T.n).every(Boolean)?`ya`:null},
 equipos(s){let T=s.torre,f=(e,t)=>e.map(e=>{let n=hr(e.id,e.set,s.opts);return n.level=t,n}),n=T.eq.map(e=>f(e,100)),r=f(T.riv.eq,T.riv.nivel);return T.n===2?[n[0],r.slice(0,3),n[1],r.slice(3)]:[n[0],r]},
 acaba(s,w,r,turnos){let T=s.torre;s.results=[{winner:w,turns:turnos,alive:[0,0],st:[]}];s.ready=[!1,!1];T.emp=w===null;if(w===null){s.phase=`result`;return}if(w!==0){s.phase=`end`;s.winner=1;s.vote=[null,null];return}T.bot=T.riv.eq;T.cam=[null,null];T.piso++;MD6.rival(s,r);s.phase=`result`},
 // en dobles por parejas cada uno lleva su propio lado: se enseña y se elige como en un doble normal
 pide(run,k){let q=run.requests[k];if(!q||run.requests.length<3||q.wait||q.teamPreview)return q;let e=k>>1,ally=run.requests[(k+2)%4]?.side?.pokemon||run.battle.sides[(k+2)%4].getRequestData().pokemon,a={...ally[0],ajeno:!0},p=[...q.side.pokemon],[m,...n]=p,o=e?[a,m,...n]:[m,a,...n],h=(t,n)=>e?[n,t]:[t,n];return{...q,side:{...q.side,id:k%2?`p2`:`p1`,pokemon:o},...q.active&&{active:h(q.active[0],null)},...q.forceSwitch&&{forceSwitch:h(q.forceSwitch[0],!1)}}},
 traduce(run,k,c){if(run.requests.length<3||!/,/.test(c))return c;return c.split(`, `)[k>>1].replace(/^switch (\d+)/,(e,t)=>`switch ${t-1}`)},
 // el rival de la torre lo mueve el propio anfitrión, en cuanto hay algo que decidir
 bots(m){let s=m.s,T=s.torre,run=m.runner;if(!T||!run)return;let p=T.piso,lv=T.riv.jefe?(p<10?1:2):p<4?0:p<9?1:2;for(let v=0;v<12;v++){let k=[1,3].slice(0,T.n).find(e=>run.waiting(e));if(k===void 0)return;let c=`default`;try{let q=MD6.pide(run,k),S=run.battle.sides,me=S[k],foe=S[0];if(T.n===2){let e=k>>1,t=S[(k+2)%4],n=me.pokemon;me={active:e?[t.active[0],S[k].active[0]]:[S[k].active[0],t.active[0]],pokemon:q.teamPreview?n:e?[t.pokemon[0],n[0],...n.slice(1)]:[n[0],t.pokemon[0],...n.slice(1)]};foe={active:[S[0].active[0],S[2].active[0]],pokemon:[...S[0].pokemon,...S[2].pokemon],sideConditions:S[0].sideConditions}}c=MD6.traduce(run,k,botTurn({s,runner:run,bt6:(m.mem6||={})[k]||=[]},{q,me,foe,lv}))}catch(e){console.warn(`Torre`,e)}run.choose(k,c)&&run.choose(k,`default`)}},
 ver(s,e){let T=s.torre;if(!T)return null;return{...T,riv:T.riv&&{...T.riv,eq:T.riv.eq.map(e=>e.id)},yo:Math.min(e,T.n-1)}}},
// récord en este aparato
rec6=(e,t)=>{let n=R.get(`torre`)||{};if(t===void 0)return n[e]||0;let r=t>(n[e]||0);return r&&R.set(`torre`,{...n,[e]:t}),r},
tit6=e=>e.opts.mode===`torre`?`Torre, piso ${e.torre.piso-(e.phase===`result`&&!e.torre.emp?1:0)}`:e.opts.mode===`subasta`?`Combate, 1 contra 1`:``,
// en la torre, para el combate somos un solo bando
BV6=e=>{if(e.opts.mode!==`torre`||!e.torre?.riv)return e;let T=e.torre,t=e.you;return{...e,silla:t,you:0,names:[T.n===2?`${e.names[0]} y ${e.names[1]}`:e.names[0],T.rv?.nom||T.riv.nom],faces:[e.faces[t],(T.rv||T.riv).caras[0]],par:T.n===2,espera:T.n===2?e.names[1-t]:null}};
