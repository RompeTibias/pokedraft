# bot: respeta las reglas, usa movimientos Z, Dinamax y Gigamax
i=s5.index('function botBuild(s){');j=s5.index('function botPick(m){',i)
s5=s5[:i]+'''function botBuild(s){let e=s.build[1],t={},n=(e,n)=>{let r=s.pool[e],a=SX(r).filter(e=>legal6(r,e,s.opts)&&!/No es de Smogon/.test(e.d||``)),i=a.filter(e=>n===/Dobles|VGC/i.test(e.d||``)),o=(i.length?i:a).slice(0,5),c=a.filter(e=>e.z);if(c.length&&Math.random()<.3)o=c;t[e]=o.length?pr(r,SX(r).indexOf(rd6(o))):def6(r,s.opts)};e.teams[0].forEach(e=>n(e,!1));e.teams[1]?.forEach(e=>n(e,!0));return{teams:e.teams,sets:t}}
'''+s5[j:]
R5('n=s.phase===`draft`?s.picks:s.finalPicks,own=','n=(l=l.filter(e=>!tope6(s,1,e)),s.phase===`draft`?s.picks:s.finalPicks),own=')
# potencia y categoría de los ataques convertidos
R5('function botDmg(b,a,t,id,doble){let D=b.dex.moves.get(id);','function botDmg(b,a,t,id,doble,pw,ty){let D=b.dex.moves.get(id);if(pw)D={...D,basePower:pw,type:ty||D.type,multihit:null,ohko:null};let id0=id;if(pw)id=`x`;')
R5('let k=C[0],prev=m.bt6||={};','''let g6d=x.maxMoves&&!x.canDynamax,r6=rg6(m.s.opts),Zs=x.canZMove,Xm=x.maxMoves?.maxMoves,una=r6.una&&L.some(e=>/ (mega|zmove|dynamax|terastallize|ultra)$/.test(e)),
  // cuánto haría cada ataque convertido en Z o en Dinamax, contra el mejor objetivo
  conv=(i,w)=>{let D=b.dex.moves.get(x.moves[i].id),M=z.moves[x.moves[i].id]||{},N=w===`z`?Zs?.[i]:Xm?.[i];if(!N||N.disabled||D.category===`Status`)return null;let q=z.moves[Y(N.move)],p=w===`z`?q?.p||M.zp:q?.p||M.xp;if(!p)return null;let T=cf(N.target,g,n).filter(e=>e.foe&&foe.active[e.k]&&!foe.active[e.k].fainted),l=T.length?T:[null],o=l.map(e=>{let t=e?foe.active[e.k]:foes[0];if(!t)return null;let r=botDmg(b,a,t,x.moves[i].id,!1,p,q?.t),f=Math.max(1,t.hp-(plan.get(t)||0));return{i,o:e,r,mata:r*.93>=f,s:Math.min(1.05,r/f)*100+(r*.93>=f?60:0)}}).filter(Boolean).sort((e,t)=>t.s-e.s)[0];return o||null},
  mejorC=w=>x.moves.map((e,t)=>conv(t,w)).filter(Boolean).sort((e,t)=>t.s-e.s)[0];
  if(g6d){let e=mejorC(`d`),t=Xm.findIndex(e=>e.move===`maxguard`&&!e.disabled),r=a.volatiles.dynamax?.duration;if(t>=0&&(!e||!e.mata&&foes.some(e=>e.volatiles.dynamax)&&!a.volatiles.stall&&Math.random()<.5||r===1&&!e?.mata&&!a.volatiles.stall&&Math.random()<.2)){L.push(lf(t+1));continue}if(e){let t=e.o?foe.active[e.o.k]:foes[0];t&&plan.set(t,(plan.get(t)||0)+e.r);L.push(lf(e.i+1,{loc:e.o?.loc}));continue}}
  let k=C[0],prev=m.bt6||={};''')
R5('let p=``;if(x.canMegaEvo&&!mega)p=`mega`,mega=!0;','''let p=``,vivos=me.pokemon.filter(e=>!e.fainted).length,hp6=a.hp/a.maxhp,ya=e=>L.some(t=>t.endsWith(` `+e));
  if(!una&&x.canUltraBurst)p=`ultra`;else if(!una&&x.canMegaEvo&&!mega)p=`mega`,mega=!0;
  else if(!una&&lv>=0){let e=Zs&&!ya(`zmove`)&&mejorC(`z`),t=x.canDynamax&&!ya(`dynamax`)&&mejorC(`d`),s=lv===0?.5:1;
   if(e&&(e.mata&&k[0]<140||e.s>70&&k[0]<65||vivos<3&&e.s>k[0]*1.2)&&Math.random()<s){let t=e.o?foe.active[e.o.k]:foes[0];t&&plan.set(t,(plan.get(t)||0)+e.r);L.push(lf(e.i+1,{loc:e.o?.loc,power:`zmove`}));continue}
   if(t&&hp6>.6&&t.s>45&&(vivos<3||foes.some(e=>e.volatiles.dynamax)||x.maxMoves.gigantamax&&Math.random()<.4||Math.random()<.22)&&Math.random()<s){let e=t.o?foe.active[t.o.k]:foes[0];e&&plan.set(e,(plan.get(e)||0)+t.r);L.push(lf(t.i+1,{loc:t.o?.loc,power:`dynamax`}));continue}}
  if(p||una);''')
