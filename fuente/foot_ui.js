// ---- Fútbol 7 en directo ----
function footCtx(s){const h=s.hoops,own=[0,1].map(t=>ownOf(s,t)),H={},types={};own.forEach((l,t)=>{for(const i of l){const m=h.mega[t],v=m?.on&&m.i===i?z.species[m.id]:spOf(s,i);H[i]=foot(v);types[i]=v.t}});return{H,types,own,chart:z.typechart}}
function footPlay(s,rnd){const h=s.hoops;h.q++;h.from={line:h.line.map(l=>[...l]),score:[...h.score],form:h.tac.map(t=>t.f),mega:h.mega.map(m=>m?.on?{i:m.i,id:m.id}:null)};h.ev=[];h.skip=[0,0];h.next=null;h.subd=false;
 if(h.q>2){h.live=false;footPens(h,{...footCtx(s),rnd});h.qs.push(h.pk);return true}
 h.clk=30*(h.q-1);h.live=true;footStep(h,{...footCtx(s),rnd});footStep(h,{...footCtx(s),rnd});return false}
// órdenes que llegan mientras se juega: más jugadas, mega, táctica, velocidad y saltar
const SNAP=new WeakMap(),AT=new WeakMap();
function live(s,t,m,rnd){const h=s.hoops;if(modeOf(s)!=='foot'||!h?.live)return null;let ch=false;
 if(m.tac){setTeam(s,t,{tac:{...h.tac[t],o:m.tac.o,d:m.tac.d}});ch=true}
 if([1,2,4].includes(m.speed)&&m.speed!==h.speed){h.speed=m.speed;ch=true}
 if(m.skip!==undefined){h.skip[t]=+!!m.skip;ch=true}
 if(t===0&&Number.isInteger(m.at))AT.set(h,m.at);
 const step=()=>{const n=h.ev.length;SNAP.set(h,{n,d:JSON.stringify({energy:h.energy,box:h.box,score:h.score,line:h.line,clk:h.clk,next:h.next,subd:h.subd,mega:h.mega})});for(let k=0;k<6&&h.live&&h.ev.length===n;k++)footStep(h,{...footCtx(s),rnd})};
 // la mega entra justo después de la jugada que se está viendo: se rehace lo que aún no ha salido
 if(m.mega&&!h.mega[t]&&okMega(s,t,m.mega)&&h.line[t].includes(m.mega.i)){const p=SNAP.get(h);if(p&&p.n>Math.max(AT.get(h)??1e9,m.at??-1)&&p.n<h.ev.length&&JSON.parse(p.d).line[t].includes(m.mega.i)){Object.assign(h,JSON.parse(p.d));h.ev=h.ev.slice(0,p.n)}h.mega[t]={i:m.mega.i,id:m.mega.id};step();ch=true}
 if(m.more===h.ev.length){step();ch=true}
 if(h.skip[0]&&h.skip[1])for(let k=0;k<200&&h.live;k++)step();
 if(!h.live){h.qs.push([h.score[0]-h.from.score[0],h.score[1]-h.from.score[1]]);if(h.q>=2&&h.score[0]!==h.score[1])return'end'}
 return ch?'ok':null}

const FN=['1.ª parte','2.ª parte','Penaltis'];
const fsay=(e,n,i)=>{const v=a=>a[(i*7+(e.p||0))%a.length],X=n(e.p),as=e.a!==undefined?n(e.a):'';
 if(e.k==='sub')return[`Cambio: entra ${X} por ${n(e.d)}.`];if(e.k==='mega')return[`¡${z.species[e.id].n} ha megaevolucionado! Le duran 15 minutos.`];if(e.k==='mend')return[`Se acaba la mega de ${X}.`];if(e.k==='end')return[e.pk?`Fin de la tanda: ${e.pk[0]} a ${e.pk[1]}.`:'El árbitro pita el final de la parte.'];
 if(e.k==='stl')return[v([`¡${n(e.d)} le roba el balón a ${X}!`,`${n(e.d)} corta el pase de ${X}.`,`¡Entrada limpia de ${n(e.d)} a ${X}!`])];if(e.k==='to')return[v([`A ${X} se le va el balón fuera.`,`Pase largo de ${X}, para nadie.`,`${X} la pierde en la banda.`])];
 if(e.k==='foul')return[e.pen?`¡Penalti! ${n(e.d)} derriba a ${X} dentro del área.`:v([`Falta de ${n(e.d)} a ${X}.`,`${n(e.d)} para a ${X} con falta.`]),...e.y?[`Amarilla para ${n(e.d)}.`]:[]];
 if(e.k==='pen')return[e.m?`${X} marca.`:e.how==='sv'?`¡${n(e.sv)} se lo para a ${X}!`:e.how==='po'?`¡${X} la manda al palo!`:`${X} la tira fuera.`];
 const o=[],de={in:'dentro del área',out:'desde fuera del área',cab:'de cabeza','1v1':'en el mano a mano',fk:'de falta',pen:'de penalti',reb:'en el rechace'}[e.z];
 if(e.m)o.push(e.z==='cab'?`¡Gol de ${X} de cabeza${as?`, a centro de ${as}`:''}!`:e.z==='reb'?`¡${X} caza el rechace y marca!`:`¡Gol de ${X} ${de}${as?`, a pase de ${as}`:''}!`,...e.n===2?[`Doblete de ${X}.`]:e.n===3?[`¡Triplete de ${X}!`]:e.n>3?[`¡Ya lleva ${e.n}!`]:[]);
 else if(e.bl!==undefined)o.push(v([`${n(e.bl)} se cruza en el tiro de ${X}.`,`Tiro de ${X}, bloquea ${n(e.bl)}.`]));else if(e.po)o.push(v([`¡Al palo el tiro de ${X}!`,`¡${X} la estrella en el larguero!`]));
 else if(e.par)o.push(e.z==='pen'?`¡${n(e.sv)} para el penalti de ${X}!`:v([`Tira ${X} ${de}: para ${n(e.sv)}.`,`¡Paradón de ${n(e.sv)} a ${X}!`,`${n(e.sv)} saca el tiro de ${X}.`]),...e.rb?['El rechace queda suelto…']:[]);else o.push(v([`${X} tira ${de} y la manda fuera.`,`${X} ${de}… ¡se va por poco!`]));
 if(e.co)o.push('Córner.');return o};
// escenas: se deciden solo con lo que ya ha pasado, así salen iguales en los dos móviles
function fplan(ev,upTo,start,q){let last=-9,np=0,ns=0;const was={},hs=(i,s)=>{const e=ev[i],x=Math.sin(i*91.7+s*17.3+e.c*3.1+(e.p||0)*7.7+q*5.3)*9999;return x-Math.floor(x)};let out=null;
 for(let i=0;i<=upTo;i++){const e=ev[i],b=i?ev[i-1].s:start;out=null;let g=null,title='';if(e.k==='shot'){if(e.z==='pen'){out={id:'penalti',g:'pen',title:e.m?'¡GOL!':e.par?'¡PARADA!':e.po?'¡AL PALO!':'¡FUERA!'};last=i;continue}
   if(e.m){g='G';const o=e.t,d0=b[o]-b[1-o],late=e.c>=55;title=late&&d0===0?'¡GOL EN EL ÚLTIMO SUSPIRO!':d0===-1?'¡EMPATA!':['¡GOLAZO!','¡GOOOOL!','¡QUÉ GOLAZO!','¡PA DENTRO!'][Math.floor(hs(i,2)*4)]}
   else if(e.par&&np<2&&i-last>1&&hs(i,1)<(e.z==='1v1'?.8:.4)){g='P';np++;title=['¡PARADÓN!','¡QUÉ MANOS!','¡NO PASA!'][Math.floor(hs(i,2)*3)]}}
  else if(e.k==='stl'&&ns<1&&i-last>1&&hs(i,1)<.22){g='s';ns++;title=['¡ROBO!','¡ES MÍA!','¡QUÉ ENTRADA!'][Math.floor(hs(i,2)*3)]}
  if(!g)continue;last=i;const used=was[g]||=[],all=Object.keys(cine.A).filter(k=>{const a=cine.A[k];return a.g===g&&(!a.on||a.on(e))&&(a.need!=='w'||e.a!==undefined)}),l=all.filter(k=>!used.includes(k)),p=l.length?l:all,id=p[Math.floor(hs(i,q+9)*p.length)];used.push(id);out={id,g,title};
  if(g==='G'&&(e.n===3||e.c>=52&&b[e.t]===b[1-e.t])){const c=Object.keys(cine.A).filter(k=>cine.A[k].g==='c');out.after={id:c[Math.floor(hs(i,31)*c.length)],g:'c',title:e.n===3?'¡TRIPLETE!':'¡SE LO MERECE!'}}}
 return out}
// campo en perspectiva: metros -> % del escenario
const fk=y=>.8+.2*(y+20)/40,FX=(x,y)=>50+x*1.5*fk(y),FY=y=>31+Math.pow(clamp((y+20)/40,0,1.1),.95)*61;
const fpoly=(p,c)=>p.map(([x,y],i)=>`${i?'L':'M'}${FX(x,y).toFixed(2)} ${FY(y).toFixed(2)}`).join('')+(c?'Z':'');
const farc=(cx,cy,r,a,b,n=30)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
const GH=11,Meta=({s})=>{const P=(x,y,u)=>`${FX(x*s,y).toFixed(2)} ${(FY(y)-u).toFixed(2)}`,net=[];for(let i=0;i<=6;i++){const y=-4.2+i*1.4;net.push(`M${P(30,y,GH)}L${P(32.6,y,GH*.62)}L${P(33.2,y,0)}`)}for(let j=1;j<4;j++){const k=j/4;net.push(`M${P(32.6+.6*k,-4.2,GH*.62*(1-k))}L${P(32.6+.6*k,4.2,GH*.62*(1-k))}`)}
 return h('g',{class:`meta m${s>0?1:0}`},h('path',{class:'red',d:`M${P(30,-4.2,GH)}L${P(30,4.2,GH)}L${P(32.6,4.2,GH*.62)}L${P(33.2,4.2,0)}L${P(33.2,-4.2,0)}L${P(32.6,-4.2,GH*.62)}Z`}),h('path',{class:'mesh',d:net.join('')}),h('path',{class:'palo',d:`M${P(30,4.2,-.4)}L${P(30,4.2,GH)}L${P(30,-4.2,GH)}L${P(30,-4.2,0)}`}))};
const Pitch=()=>h('svg',{class:'fp-floor',viewBox:'0 0 100 100',preserveAspectRatio:'none','aria-hidden':'true'},h('path',{class:'g0',d:'M-20 28H120V105H-20Z'}),...Array.from({length:10},(_,i)=>h('path',{key:i,class:i%2?'g1':'g2',d:fpoly([[-30+i*6,-20],[-24+i*6,-20],[-24+i*6,20],[-30+i*6,20]],true)})),
 h('path',{class:'ln',d:fpoly([[-30,-20],[30,-20],[30,20],[-30,20]],true)}),h('path',{class:'ln',d:fpoly([[0,-20],[0,20]])}),h('path',{class:'ln',d:fpoly(farc(0,0,6,0,Math.PI*2))}),...[-1,1].map(s=>h('path',{key:'a'+s,class:'ln',d:fpoly([[30*s,-10],[20.5*s,-10],[20.5*s,10],[30*s,10]])})),...[-1,1].map(s=>h('path',{key:'b'+s,class:'ln',d:fpoly([[30*s,-6],[26*s,-6],[26*s,6],[30*s,6]])})),h(Meta,{s:-1}),h(Meta,{s:1}));

function FPlay({room,view,hv,onDone}){const cur0=L({view,hv});cur0.current={view,hv};
 const me=view.you,from=hv.from,pens=hv.q>2,all=view.picks.map(p=>p.i),byT=Object.fromEntries(view.picks.map(p=>[p.i,p.by])),late0=hv.live&&hv.ev.length>6?hv.ev.length-2:0;
 const [st,setSt]=F(()=>({sc:from.score,clock:30*Math.min(1,hv.q-1)+(pens?30:0),log:[],pop:null,hold:null,on:from.line,meg:Object.fromEntries((from.mega||[]).filter(Boolean).map(m=>[m.i,m.id])),dots:[[],[]],side:0})),[films,setFilms]=F(R.get('hfilms')!==0),[pick,setPick]=F(false),[tac,setTac]=F({o:hv.tac.o,d:hv.tac.d}),[ls,setLs]=F(R.get('hspeed')||1);
 const cv=L(null),cvF=L(null),els=L({}),ball=L(null),stage=L(null),world=L(null),ctl=L({}),sp=L(1),fon=L(films);fon.current=films;sp.current=hv.live||!pens?hv.speed||1:ls;
 const spi=i=>z.species[st.meg[i]||view.pool[i]];
 I(()=>{let dead=false,skip=false;const c=ctl.current,cur={sc:from.score,clock:st.clock,log:[],pop:null,hold:null,on:from.line.map(l=>[...l]),meg:{...st.meg},dots:[[],[]],side:0},form=from.form||['2-3-1','2-3-1'];
  const push=p=>{Object.assign(cur,p);dead||setSt({...cur})},nap=ms=>new Promise(r=>setTimeout(r,ms)),quick=()=>skip||dead;
  const wait=ms=>quick()?Promise.resolve():new Promise(r=>{const id=setTimeout(r,ms/sp.current);c.wake=()=>{clearTimeout(id);r()}});
  c.skip=()=>{skip=true;c.stop?.();c.wake?.()};
  const vOf=i=>z.species[cur.meg[i]||view.pool[i]],n=i=>cur.meg[i]?z.species[cur.meg[i]].n:nameOf(view,i),own=i=>view.names[byT[i]],dir=t=>t?-1:1;
  const wide=()=>{const e=stage.current;return e&&e.clientWidth/e.clientHeight<1.3?1.8:1.12};let bp=[50,60];
  const cam=(x,ms)=>{const w=world.current;if(!w)return;const Z=wide();w.style.width=`${Z*100}%`;w.style.transitionDuration=`${ms/sp.current}ms`;w.style.transform=`translateX(${-clamp(x/100*Z-.5,0,Z-1)*100/Z}%)`};
  const pos={},put=(i,x,y,ms=420)=>{pos[i]=[x,y];const el=els.current[i];if(!el)return;el.style.transitionDuration=`${ms/sp.current}ms`;el.style.left=`${FX(x,y)}%`;el.style.top=`${FY(y)}%`;el.style.zIndex=Math.round(20+(y+20)*4);el.style.setProperty('--k',fk(y).toFixed(3))};
  const hand=(i,o=byT[i])=>{const[x,y]=pos[i]||[0,0];return[FX(x,y)+1.9*dir(o),FY(y)-.6]};
  const fly=(to,ms,arcH=0)=>{const b=ball.current;if(!b)return wait(ms);const f=bp;bp=to;cam(to[0],ms*1.2);const d=Math.max(1,ms/sp.current);if(quick()){b.style.left=to[0]+'%';b.style.top=to[1]+'%';return Promise.resolve()}const N=arcH?12:1;b.animate(Array.from({length:N+1},(_,i)=>{const t=i/N;return{left:`${f[0]+(to[0]-f[0])*t}%`,top:`${f[1]+(to[1]-f[1])*t-arcH*4*t*(1-t)}%`,transform:`translate(-50%,-50%) rotate(${t*420*Math.sign(to[0]-f[0]||1)}deg)`}}),{duration:d,easing:arcH?'linear':'ease-out',fill:'forwards'});b.style.left=to[0]+'%';b.style.top=to[1]+'%';return wait(ms)};
  const jit=(a,b)=>((a*37+b*91)%17)/17-.5;
  // bx y by van en el sentido del ataque de o
  const shape=(o,bx,by,k,ms,free=[])=>{for(const t of[0,1]){const B=FBASE[form[t]],at=t===o;cur.on[t].forEach((p,s)=>{if(free.includes(p))return;const[x0,y0]=B[s];let x,y;if(s===0){x=at?-26:-28.8;y=at?0:-by*.14}else if(at){x=clamp(x0+11+bx*.55,-20,24);y=y0*1.05+by*.15}else{x=clamp(x0+5-bx*.55,-25.5,16);y=y0*.8-by*.35}if(s){x+=jit(k,s+t*9)*3.4;y+=jit(s+3,k+t*5)*3.4}put(p,x*dir(t),clamp(y*dir(t),-18.5,18.5),ms)})}};
  const pop=(txt,t,big)=>push({pop:{txt,t,big,k:Math.random()}});
  const film=async(id,o,force,full)=>{const cx=full?cvF.current:cv.current;if(quick()||!fon.current||!cx||(sp.current>=4&&!force)||!o.a)return false;const box=cx.parentNode;box.classList.add('on');push({pop:null});const f=cine.run(cx,id,{foot:true,...o},{speed:full?1:sp.current>=4?1.8:sp.current>=2?1.45:1,cue:k=>sfx[k]?.(),still:calm()});c.stop=f.stop;const w0=c.wake;c.wake=()=>{f.stop();w0?.()};await f.done;c.stop=null;c.wake=null;box.classList.remove('on');return true};
  const cast=(i,ms)=>castOf(vOf(i),own(i),ms),voz=(t,r=1.2)=>sp.current<=1&&!quick()&&fu(t,{rate:r});
  const scene=async(s,e)=>{const g=s.g,m=g==='P'?e.sv:g==='s'?e.d:e.p,vb=g==='P'?e.p:g==='s'?e.p:e.sv,[a,b,w]=await Promise.all([cast(m),vb===undefined?null:cast(vb),e.a!==undefined&&g==='G'?cast(e.a):null]);if(quick())return false;
   const X=n(m),sub=g==='P'?`${X} le para el tiro a ${n(vb)}`:g==='s'?`${X} se la quita a ${n(vb)}`:g==='c'?`${X}, el héroe del partido`:e.a!==undefined?`${X}, a pase de ${n(e.a)}`:X;voz(g==='G'?`¡Gol de ${X}!`:g==='P'?`¡Paradón de ${X}!`:`${s.title[0]}${s.title.slice(1).toLowerCase()} ${X}.`);
   return film(s.id,{a,b,w,side:g==='pen'&&!e.m?1-e.t:byT[m],title:s.title,sub:g==='pen'?e.m?X:e.par?`${n(e.sv)} se lo para a ${X}`:X:sub,gt:e.g,res:e.m?'gol':e.par||e.how==='sv'?'sv':e.po||e.how==='po'?'po':'out'})};
  const more=(i,starve)=>{const H=cur0.current.hv;if(!H.live||dead)return;const left=H.ev.length-1-i;const need=left<=(sp.current>=4?3:sp.current>=2?2:1);if(room.role==='host')room.act({k:'live',at:i,more:need?H.ev.length:-1});else if(starve)room.act({k:'live',more:H.ev.length})};
  const add=(e,i)=>{cur.log=[...cur.log,{t:e.k==='foul'?1-e.t:e.t,x:fsay(e,n,i).join(' '),c:e.c,s:e.s,n:e.m,pk:e.pk}]};
  const goalAt=e=>{const d=dir(e.t),gy=((e.g%7)-3)*1.05;return{gy:gy*d,to:[FX(31.6*d,gy*d),FY(gy*d)-1.5-((e.g*3)%5)/4*(GH-4)]}};
  const shot=async(e,i)=>{const o=e.t,d=dir(o),D=1-o,z0=e.z,j=jit(i,e.p),S={in:[20+j*4,j*13],out:[10+j*5,j*18],cab:[24.5,j*7],'1v1':[21,j*8],fk:[11.5,j*20],pen:[21.5,0],reb:[25.5,j*9]}[z0],path=e.b,L1=path.length;
   if(z0==='reb'){put(e.p,S[0]*d,S[1]*d,260);await wait(180);push({hold:e.p});await fly(hand(e.p),220)}
   else{const x0=e.fb?-9:-14+jit(i,2)*6,wing=(jit(i,5)>0?1:-1);for(let k=0;k<L1;k++){const lastp=k===L1-1,u=L1>1?k/(L1-1):1;let x=lerpN(x0,S[0],u),y=lastp?S[1]:jit(i+k,k*3+1)*30;if(z0==='cab'&&k===L1-2){x=e.cr?29:25;y=e.cr?19*wing:16*wing}if(z0==='pen'||z0==='fk'){x=S[0]-2;y=S[1]}shape(o,x,y,i+k,e.fb?330:420,[path[k]]);put(path[k],x*d,clamp(y*d,-19.4,19.4),e.fb?330:400);push({hold:null});await wait(70);const head=z0==='cab'&&lastp&&L1>1;await fly(head?[FX(x*d,y*d),FY(clamp(y*d,-19,19))-9]:hand(path[k]),k===0?330:head?560:e.fb?300:380,head?9:k?1.6:0);push({hold:path[k]});await wait(e.fb?40:90)}}
   if(z0==='fk'){cur.on[D].slice(2,5).forEach((p,k)=>put(p,(S[0]+7)*d,(S[1]*.72+(k-1)*2.3)*d,260));await wait(260)}
   const s=e._s,g=goalAt(e),seen=s?await scene(s,e):false;push({hold:null});const gk=e.sv,kp=ms=>put(gk,28.6*d,g.gy*.92,ms);if(!seen)sfx.kick();
   if(e.m){if(seen)bp=g.to;else{kp(300);put(gk,28.8*d,g.gy*.3,280)}push({sc:e.s});await fly(g.to,seen?1:300,z0==='cab'?1:2);stage.current?.classList.remove('gol0','gol1');void stage.current?.offsetWidth;stage.current?.classList.add(o?'gol0':'gol1');if(!seen){sfx.net();sfx.crowd();voz(`¡Gol de ${n(e.p)}!`)}pop('¡GOL!',o,1);add(e,i);push({sc:e.s});const cx=27*d,cy=(e.g%2?16:-16);put(e.p,cx,cy,620);cur.on[o].slice(1).filter(p=>p!==e.p).slice(-3).forEach((p,k)=>put(p,cx-(3+k*2.4)*d,cy-Math.sign(cy)*(2+k*1.6),760));cam(FX(cx,cy),600);await wait(900);if(s?.after&&!quick())await scene(s.after,e);await fly([50,FY(0)],s?.after?1:420,6);return}
   if(e.bl!==undefined){put(e.bl,(S[0]+3.2)*d,S[1]*d,170);await fly([FX((S[0]+3.2)*d,S[1]*d),FY(S[1]*d)-2],170);sfx.block();pop('Bloqueado',D);await fly([FX((S[0]+6)*d,(S[1]+9)*d),FY(clamp((S[1]+9)*d,-19,19))],280,5)}
   else if(e.par){kp(260);if(!seen)await fly([FX(28.6*d,g.gy),FY(g.gy)-3],280,1);sfx.steal();pop(z0==='1v1'||z0==='pen'?'¡Paradón!':'Parada',D,z0==='1v1'||z0==='pen');if(e.rb)await fly([FX(25*d,g.gy+3),FY(g.gy+3)],230,2);else if(e.co)await fly([FX(31*d,12*d),FY(12*d)],320,4);else{push({hold:gk});await fly(hand(gk),200)}}
   else if(e.po){await fly([FX(30.2*d,Math.sign(g.gy||1)*4.2),FY(Math.sign(g.gy||1)*4.2)-GH*.5],270);sfx.rim();pop('¡Al palo!',2,1);await fly([FX(23*d,g.gy+8),FY(clamp(g.gy+8,-18,18))],340,3)}
   else{kp(320);await fly([FX(33.6*d,g.gy*2.1+Math.sign(g.gy||1)*3),FY(g.gy*2.1+Math.sign(g.gy||1)*3)-(e.g%3)*4],330,3);pop('Fuera',2)}
   add(e,i);await wait(z0==='reb'||e.rb?160:430)};
  const play1=async(e,i)=>{const o=e.t,d=dir(o);
   if(e.k==='shot')return shot(e,i);
   if(e.k==='mega'){const[a,w]=await Promise.all([castOf(z.species[view.pool[e.p]],own(e.p),1500),castOf(z.species[e.id],own(e.p),1500)]);await fly(hand(e.p),300,3);voz(`¡${z.species[e.id].n}! Quince minutos de megaevolución.`);if(!quick())await film('mega',{a,w,side:o,title:'¡MEGAEVOLUCIÓN!',sub:z.species[e.id].n},true);cur.meg={...cur.meg,[e.p]:e.id};add(e,i);push({});pop('¡Mega!',o,1);await wait(500);return}
   if(e.k==='mend'){add(e,i);const m={...cur.meg};delete m[e.p];cur.meg=m;pop('Fin de la mega',o);await wait(600);return}
   if(e.k==='sub'){cur.on=cur.on.map((l,t)=>t===o?l.map(p=>p===e.d?e.p:p):l);const p0=pos[e.d]||[0,0];put(e.p,p0[0],p0[1],0);add(e,i);push({});await wait(240);return}
   if(e.k==='end'){add(e,i);sfx.whistle();pop(hv.q>=2&&(e.pk||e.s[0]!==e.s[1])?'¡Final!':hv.q===2?'¡Empate!':'Descanso',2,1);await wait(1300);return}
   if(e.k==='pen'){const[a,b]=await Promise.all([cast(e.p,1200),cast(e.sv,1200)]);const t0=o,t=e.m?'¡GOL!':e.how==='sv'?'¡PARADA!':e.how==='po'?'¡AL PALO!':'¡FUERA!';const seen=await film('penalti',{a,b,side:e.m?t0:1-t0,title:t,sub:e.m?n(e.p):e.how==='sv'?`${n(e.sv)} se lo para a ${n(e.p)}`:n(e.p),gt:e.g,res:e.m?'gol':e.how},true);
    if(!seen){put(e.p,20*d,0,300);put(e.sv,28.6*d,0,200);await fly([FX(21.5*d,0),FY(0)],260);await wait(260);sfx.kick();const g=goalAt(e);put(e.sv,28.6*d,g.gy*(e.m?-.8:1),240);await fly(e.m?g.to:e.how==='sv'?[FX(28.6*d,g.gy),FY(g.gy)-3]:[FX(33.4*d,g.gy*2.4),FY(g.gy*2.4)-6],280,1)}
    e.m?(sfx.net(),sfx.crowd()):sfx.rim();cur.dots=cur.dots.map((l,k)=>k===o?[...l,e.m]:l);add(e,i);push({});pop(t,e.m?o:1-o,1);await wait(520);return}
   // robo, pérdida o falta: se construye y se corta
   const path=e.b,x1=e.k==='foul'?(e.pen?24:e.far?0:12):-2+jit(i,4)*18;for(let k=0;k<path.length;k++){const u=path.length>1?k/(path.length-1):1,x=lerpN(-15,x1,u),y=jit(i+k,k*3+1)*(e.pen?10:28);shape(o,x,y,i+k,400,[path[k]]);put(path[k],x*d,y*d,380);push({hold:null});await wait(60);await fly(hand(path[k]),k?360:320,k?1.6:0);push({hold:path[k]});await wait(70)}
   const[mx,my]=pos[e.p];
   if(e.k==='stl'){put(e.d,mx+1.6*d,my+.4,220);await wait(200);sfx.steal();pop('¡Robo!',1-o);add(e,i);const s=e._s;push({hold:e.d});if(s)await scene(s,e);await fly(hand(e.d),220);await wait(380);return}
   if(e.k==='to'){push({hold:null});add(e,i);pop('Fuera',2);await fly([FX(mx+10*d,my>0?21.5:-21.5),FY(my>0?21.5:-20.5)],380,2);await wait(300);return}
   put(e.d,mx+1.5*d,my,200);await wait(200);sfx.whistle();push({hold:null});add(e,i);pop(e.pen?'¡Penalti!':e.y?'Falta y amarilla':'Falta',e.pen?o:2,e.pen);await wait(620)};
  const lerpN=(a,b,k)=>a+(b-a)*k;
  (async()=>{await nap(60);shape(0,-6,0,1,0);cam(50,0);bp=[50,FY(0)];const star=l=>[...l].sort((a,b)=>foot(vOf(b)).ovr+(b>29?200:0)-foot(vOf(a)).ovr-(a>29?200:0))[0];
   preload(from.line.flat().map(vOf));
   if(hv.q===1&&!late0){const[A,B]=from.line.map(star),[a,b]=await Promise.all([castOf(vOf(A),own(A),2200),castOf(vOf(B),own(B),2200)]);if(a&&b){fu(`${own(A)} contra ${own(B)}. ¡Rueda el balón!`,{rate:1.1});await film('duelo',{a,b,side:0,title:'',sub:''},true)}}
   if(!quick()){sfx.whistle();pop(pens?'¡Penaltis!':hv.q===1?'¡Empieza!':'Segunda parte',2,1);await wait(700)}
   for(let i=0;!dead;i++){let w=0;while(!dead&&!cur0.current.hv.ev[i]){const H=cur0.current.hv;if(!H.live)break;ctl.current.at=i-1;more(i-1,w%45===44);await nap(90);w++}
    const H=cur0.current.hv,e0=H.ev[i];if(!e0||dead)break;if(H.skip?.[0]&&H.skip[1])skip=true;const e={...e0,_s:fplan(H.ev,i,from.score,hv.q)};ctl.current.at=i;more(i);const hurry=!skip&&!pens&&(i<late0||H.live&&H.ev.length-1-i>6);if(hurry)skip=true;push({clock:e.c,side:e.t??0,...e.k==='shot'&&e.m?{}:{sc:e.s}});const keep=c.wake;await play1(e,i);if(e.k==='shot'&&e.m)push({sc:e.s});if(hurry){skip=false;await nap(0)}}
   if(dead)return;const H=cur0.current;push({sc:H.hv.score,clock:pens?60:30*hv.q});if(H.view.phase==='end'){skip=false;await finale(H.view,H.hv,film,()=>dead)}await nap(500);dead||onDone()})();
  return()=>{dead=true;c.stop?.();c.wake?.()}},[]);
 const list=L(null);I(()=>{list.current&&(list.current.scrollTop=0)},[st.log.length]);
 const act=x=>room.act({k:'live',...x}),mm=hv.mega[me],tm=t=>{const m=hv.mega[t];return m?.on&&st.meg[m.i]?{n:z.species[m.id].n,l:Math.max(0,Math.ceil(m.c0+15-st.clock)),m}:null},mine=tm(me);
 const team=view.picks.filter(p=>p.by===me).flatMap(p=>megasOf(view.pool[p.i],view.opts).map(id=>({i:p.i,id}))),cands=team.filter(m=>st.on[me].includes(m.i)),use=m=>{setPick(false);act({mega:m,at:ctl.current.at??0})};
 const spd=hv.live?hv.speed||1:pens?ls:hv.speed||1,setSpd=s=>hv.live?act({speed:s}):(setLs(s),R.set('hspeed',s)),sel=(k,opts,label)=>h('label',null,h('span',null,label),h('select',{id:`ft-${k}`,value:tac[k],onChange:e=>{const t={...tac,[k]:e.currentTarget.value};setTac(t);act({tac:t})}},...Object.entries(opts).map(([id,[n]])=>h('option',{key:id,value:id},n))));
 const vs=hv.skip||[0,0];
 return h('main',{class:'hoop playing fut'},h('section',{class:'hc-wrap'},h('header',{class:'hb'},h('div',{class:'side p0'},h(J,{id:view.faces[0]}),h('span',null,view.names[0]),h('b',null,st.sc[0])),h('div',{class:'mid'},h('strong',null,pens?`${st.dots[0].filter(Boolean).length} - ${st.dots[1].filter(Boolean).length}`:`${st.clock}'`),h('small',null,FN[hv.q-1])),h('div',{class:'side p1'},h('b',null,st.sc[1]),h('span',null,view.names[1]),h(J,{id:view.faces[1],flip:true}))),
   pens&&h('div',{class:'dots2'},...[0,1].map(t=>h('p',{key:t,class:`p${t}`},...Array.from({length:Math.max(5,st.dots[t].length)},(_,i)=>h('i',{key:i,class:st.dots[t][i]===undefined?'':st.dots[t][i]?'ok':'no'},st.dots[t][i]===undefined?'':st.dots[t][i]?'✓':'✕'))))),
   h('div',{class:'hc-stage',ref:stage},h('div',{class:'fp-world',ref:world},h('div',{class:'hc-crowd',style:{backgroundImage:`url(${G('bg/estadio')})`}}),h(Pitch,null),
    ...all.map(i=>{const on=st.on[byT[i]].includes(i),v=spi(i);return h('div',{key:i,ref:e=>{els.current[i]=e},class:`hp p${byT[i]} ${v.mega?'meg':''} ${on?'':'off'} ${st.hold===i?'has':''}`,style:{left:'50%',top:'110%','--h':(.86+.3*clamp(Math.log((v.hw?.[0]||1)/.3)/Math.log(20),0,1)).toFixed(2)}},h('i',{class:'disc'}),h('span',{class:'jumper'},h(q,{sp:v.sp,alt:v.n})),st.hold===i&&h('em',null,v.n))}),
    h('i',{class:'ball fb',ref:ball,style:{left:'50%',top:'60%'}})),st.pop&&h('p',{key:st.pop.k,class:`hc-pop p${st.pop.t} ${st.pop.big?'big':''}`},st.pop.txt),
    h('div',{class:'mgs'},...[0,1].map(t=>{const m=tm(t);return m&&h('span',{key:t,class:`p${t}`},m.n,h('b',null,`${m.l}'`))})),
    h('div',{class:'hc-cine',onClick:()=>ctl.current.stop?.()},h('canvas',{ref:cv,'aria-hidden':'true'}),h('button',{class:'ghost'},'Saltar escena'))),
   !pens&&h('div',{class:'fm'},mm?h('div',{class:'mgbar'},h(mark,null),h('div',null,h('b',null,mine?`${mine.n}: ${mine.l===1?'queda 1 minuto':`quedan ${mine.l} minutos`}`:mm.done?`Mega usada con ${z.species[mm.id].n}`:mm.on?`${z.species[mm.id].n} está a punto de salir`:`${z.species[mm.id].n} entra en la próxima jugada`),h('i',null,h('em',{style:{width:`${mine?mine.l/15*100:mm.done?0:100}%`}})))):
     h('button',{class:'megago',disabled:!hv.live||!cands.length,'aria-expanded':pick,onClick:()=>cands.length===1?use(cands[0]):setPick(!pick)},h(mark,null),h('b',null,'MEGA'),h('small',null,!team.length?'Nadie de tu equipo puede megaevolucionar':!cands.length?'Los que pueden están en el banquillo':cands.length===1?`${z.species[cands[0].id].n}, 15 minutos`:'Elige a uno: 15 minutos')),
     pick&&!mm&&h('ul',{class:'mglist'},...cands.map(m=>h('li',{key:m.id+m.i},h('button',{onClick:()=>use(m)},h(q,{sp:z.species[m.id].sp}),h('b',null,z.species[m.id].n))))),
     h('div',{class:'tl'},sel('o',FOFF,'En ataque'),sel('d',FDEF,'En defensa'))),
   h('div',{class:'hc-ctl'},h('span',null,hv.live?'Velocidad de los dos':'Velocidad'),...[1,2,4].map(s=>h('button',{key:s,class:'ghost',"aria-pressed":spd===s,onClick:()=>setSpd(s)},`×${s}`)),h('button',{class:'ghost',"aria-pressed":films,onClick:()=>{R.set('hfilms',films?0:1);setFilms(!films);films&&ctl.current.stop?.()}},films?'Escenas: sí':'Escenas: no'),h('button',{class:`ghost ${vs[1-me]&&!vs[me]&&hv.live?'ask':''}`,onClick:()=>hv.live?act({skip:!vs[me]}):ctl.current.skip?.()},!hv.live?pens?'Saltar penaltis':'Saltar':vs[me]?`Esperando a ${view.names[1-me]}`:vs[1-me]?`${view.names[1-me]} quiere saltar`:'Saltar parte'))),
  h(Full,{cv:cvF,stop:()=>ctl.current.stop?.()}),h('aside',{class:'hc-feed'},h('h2',null,'Minuto a minuto'),h('ol',{ref:list},...[...st.log].reverse().map((l,i)=>h('li',{key:st.log.length-i,class:`p${l.t??2}`},h('time',null,pens?'':`${l.c}'`),h('span',null,l.x),l.n?h('b',null,l.pk?`${l.pk[0]}-${l.pk[1]}`:`${l.s[0]}-${l.s[1]}`):null)))))}
