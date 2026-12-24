# sprites animados de Showdown
exec(open('/home/claude/w/patch8.py',encoding='utf8').read())
s5=open(IX,encoding='utf8').read()
s5='import{GIFBLOB,GIFSET,GIFDIM,GIFSP}from"./gifs-1.js";'+s5
R5('function tl({kind:e,id:t,','\n'+rd('gif_ui.js')+'function tl({kind:e,id:t,')
R5('var q=({sp:e,alt:t=``})=>K(tl,','var q=({sp:e,alt:t=``,fila:n})=>GX6.has(e)&&!calm6()&&(!n||GX6.rapido())?K(GF6,{sp:e,cls:`portrait`,alt:t,old:()=>K(q0,{sp:e,alt:t})}):K(q0,{sp:e,alt:t}),q0=({sp:e,alt:t=``})=>K(tl,')
R5('var id=({s:e,kind:t=`drawing`,cls:n=``})=>ds(t,e.art)?','var id=({s:e,kind:t=`drawing`,cls:n=``})=>GX6.has(e.sp)&&!calm6()?K(GF6,{sp:e.sp,cls:n,old:()=>K(id0,{s:e,kind:t,cls:n})},e.sp+`gif`):K(id0,{s:e,kind:t,cls:n},e.sp+`d`),id0=({s:e,kind:t=`drawing`,cls:n=``})=>ds(t,e.art)?')
R5('c=ec(o),l=r&&ds(`back`,o),u={alt:s},d=','g6=GX6.has(o),c=!g6&&ec(o),l=r&&ds(`back`,o),u={alt:s},old6=()=>ec(o)?K(tl,{kind:l?`back`:`home`,id:o,cls:d,style:r&&!l?{transform:tc,imageRendering:`auto`}:null,...u}):K(`img`,{class:d,...nc(o,r),...u}),d=')
R5('K(`span`,{class:`body`,"data-mon":`${t}${n}`,children:c?','K(`span`,{class:`body ${GX6.es(o)?`brilla6`:``}`,"data-mon":`${t}${n}`,children:g6?K(GF6,{sp:o,back:r,fem:a.gender===`♀`||a.gender===`F`,cls:d,espera:!0,old:old6,...u},o):c?')
R5('function rc(e){for(let t of e){ec(t)||','function rc(e){GX6.pre(e);for(let t of e){GX6.has(t)||ec(t)||')
R5('let u=cp.current&&a.phase===`coin`?','GX6.sala(e,a);let u=cp.current&&a.phase===`coin`?')
R5('I(()=>rc((r?t.finalPicks:t.picks).map(e=>z.species[t.pool[e.i]].sp)),[]);','I(()=>{let e=(r?t.finalPicks:t.picks).filter(e=>e.by===i).flatMap(e=>[t.pool[e.i],...B(t.pool[e.i],t.opts)]);rc((r?t.finalPicks:t.picks).map(e=>z.species[t.pool[e.i]].sp));t.opts.mode===`battle`&&GX6.pre(e.map(e=>z.species[e].sp),{back:!0})},[]);')
R5('children:[e.megas(t).length>0&&K(il,{}),n.n]}','children:[e.megas(t).length>0&&K(il,{}),K(SH6,{sp:n.sp}),n.n]}')
R5('K(id,{s:n}),K(`div`,{class:`lower`,children:[K(`h2`,{children:n.n}),','K(id,{s:n}),K(`div`,{class:`lower`,children:[K(`h2`,{children:n.n}),K(SH6,{sp:n.sp,txt:!0}),')
R5('K(tl,{kind:`render`,id:hl[0],cls:`left`}),K(tl,{kind:`render`,id:hl[1],cls:`right`})','...hl.map((e,t)=>{let n=t?`right`:`left`,r=()=>K(tl,{kind:`drawing`,id:e,cls:n});return calm6()?r():K(GF6,{sp:String(e),cls:n,espera:!0,old:r},e)})')
R5('children:[K(`b`,{children:a.n}),` `,i.gender','children:[K(`b`,{children:a.n}),` `,K(SH6,{sp:a.sp}),i.gender')
# de las películas de antes solo quedan las que hacen falta: Megas que no están en el repositorio
R5('as=e=>`./art/${e}`,','as=e=>`./art/${e}`,FQ6=(()=>{for(let e in U.film)(U.film[e][0]<192||U.film[e][0]>198)&&delete U.film[e]})(),')
# si el servidor no sabe dar trozos, las filas de la lista del draft se quedan quietas para no gastar datos
R5('...e.seat(t),children:[K(q,{sp:n.sp}),','...e.seat(t),children:[K(q,{sp:n.sp,fila:!0}),')
R5('for(let e of[`drawing`,`render`])ds(e,d.art)&&ps(e,d.art);','GX6.has(d.sp)&&!calm6()?GX6.pre([d.sp]):ds(`drawing`,d.art)&&ps(`drawing`,d.art);')
# «¡Listo!» justo después de tocar un set: el guardado pendiente ya no lo desmarca
R5('let t=setTimeout(()=>e.act(v(!1)),350);return()=>clearTimeout(t)},[o,c]);','let t=setTimeout(()=>e.act(v(!1)),350);lt6.current=t;return()=>clearTimeout(t)},[o,c]);')
R5('h=L(!0);I(()=>{let e=(r?t.finalPicks','h=L(!0),lt6=L(0);I(()=>{let e=(r?t.finalPicks')
R5('K(`button`,{class:`main`,onClick:()=>e.act(v(!g)),children:g?`Seguir editando`','K(`button`,{class:`main`,onClick:()=>{clearTimeout(lt6.current),e.act(v(!g))},children:g?`Seguir editando`')
R5('Pokémon y sus dibujos oficiales son de Nintendo','Sprites animados: Pokémon Showdown y la comunidad de Smogon, desde PokeAPI/sprites. Pokémon y sus dibujos oficiales son de Nintendo')
open(IX,'w',encoding='utf8').write(s5)
c5=open(C5,encoding='utf8').read()+rd('extra9.css');open(C5,'w',encoding='utf8').write(c5)
open('/tmp/i5.mjs','w',encoding='utf8').write(s5);print(subprocess.run(['node','--check','/tmp/i5.mjs'],capture_output=True,text=True).stderr[:900] or 'ok9')
