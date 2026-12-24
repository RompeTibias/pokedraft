export function createHoops({z,K,F,I,L,q,J,_c,fu,rs,su,iu,au,R,G}){
// ---- Baloncesto: estadísticas y simulación ----
const HKEYS=['tri','mat','pas','def','reb','vel'],HLAB=['Tri','Mate','Pase','Def','Reb','Vel'];
const POS=[['B','Base'],['E','Escolta'],['A','Alero'],['AP','Ala-pívot'],['P','Pívot']];
const PW=[[.22,.06,.34,.14,0,.24],[.4,.1,.12,.18,0,.2],[.18,.26,.06,.24,.14,.12],[.06,.32,.02,.24,.3,.06],[0,.26,0,.28,.46,0]];
const PM=[0,0,0,0,0],CAL=[];
const TRAIT={Normal:['Comodín','Rinde igual en cualquier puesto'],Fire:['En llamas','Cada canasta seguida le sube la puntería'],Water:['Fluye','Se cansa mucho menos'],Electric:['Contraataque','Su equipo corre más y mejor'],Grass:['Raíces','Descansando recupera el doble de energía'],Ice:['Sangre fría','Se crece en el último tramo del partido'],Fighting:['Al contacto','Saca más faltas y anota con ellas'],Poison:['Pegajoso','Su par pierde más balones'],Ground:['Cierra el rebote','A su equipo le cogen menos rebotes en ataque'],Flying:['Alley-oop','Termina mejor por encima del aro'],Psychic:['Visión','Sus pases acaban más veces en canasta'],Bug:['Enjambre','Pesca rebotes en ataque'],Rock:['Muralla','Cuesta mucho anotarle cerca del aro'],Ghost:['Intangible','No le pueden poner tapones'],Dragon:['Estrella','Pide más balones y anota aunque le defiendan bien'],Dark:['Manos rápidas','Roba muchos más balones'],Steel:['Candado','Su par tira peor'],Fairy:['Encanto','Los árbitros le pitan más y no falla los libres']};
const OFF={bal:['Equilibrado','Reparte juego y tiros'],tri:['Lluvia de triples','Más tiros de tres, menos cerca del aro'],pin:['Ir a la pintura','Balones dentro: mates, bandejas y faltas'],run:['Correr','Contraataques y posesiones cortas; cansa más'],est:['Balones a la estrella','Tu mejor anotador tira el doble']};
const DEF={ind:['Individual','Cada uno con su par'],zon:['Zona','Protege el aro y deja más triples'],pre:['Presión','Roba más, cansa más y deja hueco dentro']};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
function rawHoops(v){const [hp,atk,df,spa,spd,spe]=v.s.map(x=>clamp((x-25)/115,0,1.25)),[H,W]=v.hw||[1,10],h=clamp(Math.log(H/.3)/Math.log(20),0,1.1),w=clamp(Math.log10(Math.max(1,W))/2.7,0,1.1),t=(...a)=>a.some(x=>v.t.includes(x))?1:0;
 return[.6*spa+.15*spe+.15*spd+.05*t('Psychic','Electric','Water')-.05*t('Fighting','Rock','Ground'),
 .5*atk+.28*h+.17*spe+.06*t('Flying')+.05*t('Dragon','Fighting'),
 .32*spd+.3*spe+.26*spa+.12*(1-h)+.08*t('Psychic')+.05*t('Fairy','Normal'),
 .42*df+.28*spd+.25*spe+.06*t('Steel')+.04*t('Dark','Rock'),
 .4*h+.25*w+.2*hp+.12*atk+.04*t('Ground','Rock','Steel'),
 .95*spe-.4*Math.max(0,w-.8)+.05*t('Electric')+.03*t('Flying'),
 .6*hp+.2*df+.2*spd+.08*t('Water')]}
// escala: [valor que da 50, valor que da 90]
const SC=/*SC*/[[0.248,0.728],[0.346,0.731],[0.366,0.727],[0.373,0.676],[0.337,0.752],[0.162,0.777],[0.374,0.713]]/*SC*/,PO=/*PO*/[1.29,-0.03,-1.89,-0.73,1.36]/*PO*/,OV=/*OV*/[59.86,86.93]/*OV*/;
const hcache=new WeakMap();
function hoops(v){let c=hcache.get(v);if(c)return c;const lazy=v.a?.length===1&&['truant','slowstart','defeatist'].includes(v.a[0])?.84:1;const r=rawHoops(v).map((x,i)=>Math.round(clamp(50+40*(x-SC[i][0])/(SC[i][1]-SC[i][0]),25,99)*lazy));
 const st=r.slice(0,6),ps=PW.map((w,i)=>w.reduce((a,b,j)=>a+b*st[j],0)-PO[i]),pos=ps.indexOf(Math.max(...ps)),ovr=Math.round(clamp(60+30*(ps[pos]-OV[0])/(OV[1]-OV[0]),40,99));
 c={st,res:r[6],pos,ps,ovr,trait:v.t[0]};hcache.set(v,c);return c}
const slotEff=(h,s)=>h.trait==='Normal'?1:1-.04*Math.abs(h.pos-s);
const slotVal=(h,s,e=100)=>(h.ps[s])*slotEff(h,s)*(.8+.2*e/100);
function bestLine(ids,H,en){const n=ids.length;let best=null,bv=-1e9;const used=Array(n).fill(false),cur=[];(function go(s,v){if(s===5){if(v>bv){bv=v;best=[...cur]}return}for(let i=0;i<n;i++)if(!used[i]){used[i]=true;cur.push(ids[i]);go(s+1,v+slotVal(H[ids[i]],s,en?.[ids[i]]??100));cur.pop();used[i]=false}})(0,0);return best}
const TB={bal:{ind:.004,zon:0,pre:.002},tri:{ind:-.008,zon:.03,pre:.012},pin:{ind:-.002,zon:-.012,pre:.018},run:{ind:.03,zon:.056,pre:.034},est:{ind:-.004,zon:.012,pre:.012}};
const BOX=['pts','reb','ast','stl','blk','to','fgm','fga','tm','ta','fm','fa'];
const emptyBox=()=>Array(12).fill(0);
function simQuarter({H,types,chart,line,own,tac,energy,box,score,q,rnd}){
 const ev=[],L=[[...line[0]],[...line[1]]],sc=[...score],E=energy,B=box,hot={},add=(p,k,n=1)=>{B[p][BOX.indexOf(k)]+=n};
 const pick=(a,w)=>{const W=a.map(w),T=W.reduce((x,y)=>x+y,0);let r=rnd()*T;for(let i=0;i<a.length;i++)if((r-=W[i])<=0)return a[i];return a.at(-1)};
 const slot=(t,p)=>L[t].indexOf(p),fat=p=>.8+.2*E[p]/100,R=(t,p,k)=>H[p].st[k]*slotEff(H[p],slot(t,p))*fat(p),avg=(t,k)=>L[t].reduce((a,p)=>a+R(t,p,k),0)/5,tr=(p,x)=>H[p].trait===x,any=(t,x)=>L[t].some(p=>tr(p,x));
 const ot=q>=4,total=ot?300:600;let clock=total,t=q===0||ot?(rnd()<.5?0:1):(q%2),live=0,sub=false;
 const last=()=>q>=3&&clock<300;
 while(clock>1){
  const o=t,d=1-t,to=tac[o],td=tac[d];
  if(!sub&&clock<total/2){sub=true;for(const k of[0,1])if(tac[k].rot!==false){const bench=own[k].filter(p=>!L[k].includes(p));for(let s=0;s<5;s++){const cur=L[k][s];let bp=null,bv=slotVal(H[cur],s,E[cur])*1.015;for(const p of bench){const v=slotVal(H[p],s,E[p]);if(v>bv){bv=v;bp=p}}if(bp!==null){L[k][s]=bp;bench.splice(bench.indexOf(bp),1,cur);ev.push({k:'sub',t:k,p:bp,d:cur,c:Math.round(clock),s:[...sc]})}}}}
  const fastP=live?.1+(avg(o,5)-avg(d,5))/160+(to.o==='run'?.2:0)+(any(o,'Electric')?.07:0):0,fast=rnd()<fastP;
  clock-=fast?4+rnd()*4:(to.o==='run'?10:13)+rnd()*10;const c=Math.max(0,Math.round(clock));
  for(const k of[0,1])for(const p of L[k])E[p]=Math.max(5,E[p]-(1.02+(tac[k].o==='run'?.18:0)+(k===d&&td.d==='pre'?.55:0)+(fast?.2:0))*(1.5-H[p].res/110)*(tr(p,'Water')?.62:1));
  for(const k of[0,1])for(const p of own[k])if(!L[k].includes(p))E[p]=Math.min(100,E[p]+(tr(p,'Grass')?1.3:.65));
  const hd=pick(L[o],p=>Math.pow(R(o,p,2)/60,3)*[5,3,1.6,1,.6][slot(o,p)]),hm=L[d][slot(o,hd)];
  const pT=clamp(.115+(R(d,hm,3)*.5+R(d,hm,5)*.5-R(o,hd,2))/420+(td.d==='pre'?.05:0)+(tr(hm,'Poison')?.05:0)+(to.o==='run'?.012:0)-(fast?.05:0),.04,.28);
  if(rnd()<pT){add(hd,'to');if(rnd()<.62){const st=pick(L[d],p=>Math.pow((R(d,p,3)+R(d,p,5))/120,3)*(tr(p,'Dark')?2.6:1)*(p===hm?2:1));add(st,'stl');ev.push({k:'stl',t:o,p:hd,d:st,c,s:[...sc]});live=1}else{ev.push({k:'to',t:o,p:hd,c,s:[...sc]});live=0}hot[hd]=0;t=d;continue}
  let tries=0,cont=true,prev=null;
  while(cont&&tries<3){tries++;cont=false;
   const star=to.o==='est'?[...L[o]].sort((a,b)=>Math.max(R(o,b,0),R(o,b,1))-Math.max(R(o,a,0),R(o,a,1)))[0]:null;
   const sh=prev!==null&&rnd()<.6?prev:pick(L[o],p=>Math.pow(Math.max(R(o,p,0),R(o,p,1))/60,3.2)*(tr(p,'Dragon')?1.45:1)*(p===star?2.4:1));
   const dm=L[d][slot(o,sh)],rimP=[...L[d]].sort((a,b)=>R(d,b,4)+R(d,b,3)-R(d,a,4)-R(d,a,3))[0],rim=(R(d,rimP,4)+R(d,rimP,3))/2;
   const T=R(o,sh,0),M=R(o,sh,1),zn=td.d==='zon',pr=td.d==='pre';
   const w3=Math.pow(T/62,3)*(to.o==='tri'?2:to.o==='pin'?.45:1)*(zn?1.35:1),wr=Math.pow(M/62,3)*1.25*(to.o==='pin'?1.75:to.o==='tri'?.6:1)*(zn?.72:1),wm=.6*Math.pow((T+M)/124,2)*(to.o==='tri'||to.o==='pin'?.7:1);
   const z=fast||prev!==null?(rnd()<(fast&&T>70?.22:.06)?'3':'r'):pick(['3','r','m'],x=>({3:w3,r:wr,m:wm})[x]);
   let as=null;if(prev===null&&rnd()<(fast?.62:.6)){as=pick(L[o].filter(p=>p!==sh),p=>Math.pow(R(o,p,2)/60,3.5)*(p===hd?2:1))}
   const mult=types[dm].reduce((a,b)=>a*(chart[b]?.[types[sh][0]]??1),1);
   const cd=tr(sh,'Dragon')?.6:1;let P=z==='3'?.35+(T-66)*.0045-(R(d,dm,3)-66)*.0030*cd:z==='r'?.565+(M-66)*.0045-((R(d,dm,3)+rim)/2-66)*.0042*cd:.425+((T+M)/2-66)*.0042-(R(d,dm,3)-66)*.0032*cd;
   P+=mult>1?.03:mult===0?-.05:mult<1?-.02:0;if(tr(dm,'Steel'))P-=.04;if(z==='r'&&(tr(dm,'Rock')||tr(rimP,'Rock')))P-=.045;if(tr(sh,'Fire'))P+=.035*Math.min(3,hot[sh]||0);if(tr(sh,'Ice')&&last())P+=.08;if(z==='r'&&tr(sh,'Flying'))P+=.055;if(as!==null)P+=.02+(tr(as,'Psychic')?.045:0);if(zn)P+=z==='3'?.02:z==='r'?-.045:0;if(pr)P+=z==='r'?.03:0;if(to.o==='est'&&sh===star)P-=.022;if(to.o==='tri'&&z==='3')P-=.012;if(to.o==='pin'&&z==='r')P-=.012;if(fast)P+=.1;P=clamp(P-.028+TB[to.o][td.d],.12,.86);
   const val=z==='3'?3:2,pF=clamp((z==='r'?.125:z==='m'?.045:.018)+(tr(sh,'Fighting')?.08:0)+(tr(sh,'Fairy')?.07:0)+(to.o==='pin'&&z==='r'?.02:0),0,.35),foul=rnd()<pF,made=rnd()<P*(foul?.55:1),g=Math.floor(rnd()*7);
   const e={k:'shot',t:o,p:sh,z,g,c,m:+made};if(as!==null&&made){e.a=as;add(as,'ast')}if(fast&&tries===1)e.fb=1;if(prev!==null)e.pb=1;if(mult>1)e.v=1;
   if(made||!foul){add(sh,'fga');if(z==='3')add(sh,'ta')}
   if(made){add(sh,'fgm');add(sh,'pts',val);if(z==='3')add(sh,'tm');sc[o]+=val;e.n=val;if(z==='r')e.dk=+(M>64||tr(sh,'Flying')||rnd()<.25);hot[sh]=(hot[sh]||0)+1;if(tr(sh,'Fire')&&hot[sh]>1)e.hot=hot[sh]}else hot[sh]=0;
   if(foul){const n=made?1:val,ft=tr(sh,'Fairy')?.92:clamp(.64+(H[sh].st[0]-55)*.006,.45,.93);let f='';for(let i=0;i<n;i++)f+=rnd()<ft?'x':'o';e.f=f;const ok=[...f].filter(x=>x==='x').length;add(sh,'fa',n);add(sh,'fm',ok);add(sh,'pts',ok);sc[o]+=ok;e.n=(e.n||0)+ok;e.d=dm}
   const miss=foul?e.f.at(-1)==='o':!made;
   if(miss){if(!foul&&z==='r'&&!tr(sh,'Ghost')&&rnd()<clamp(.2+(rim-66)/140,.05,.5)){e.b=rimP;add(rimP,'blk')}
    const pO=clamp(.25+(avg(o,4)-avg(d,4))/200+(any(o,'Bug')?.035:0)-(any(d,'Ground')?.045:0),.08,.45),off=clock>2&&rnd()<pO,rt=off?o:d,rb=pick(L[rt],p=>Math.pow(R(rt,p,4)/60,3.4)*(off&&tr(p,'Bug')?1.8:1));add(rb,'reb');e.r=rb;if(off){e.ro=1;prev=rb;cont=tries<3;if(cont)clock-=3+rnd()*3}live=off?live:1}else live=0;
   e.s=[...sc];ev.push(e)}
  t=d}
 for(const k of[0,1])for(const p of own[k])E[p]=Math.min(100,Math.round(E[p]+(tr(p,'Grass')?34:17)));
 ev.push({k:'end',c:0,s:[...sc]});return{ev,score:sc}}
const mvpVal=b=>b[0]+b[1]*1.1+b[2]*1.4+b[3]*2+b[4]*1.8-b[5]-(b[7]-b[6])*.5;
// ---- Estado de la partida (lo usa el anfitrión) ----
const other=t=>1-t;
const ownOf=(s,t)=>s.picks.filter(p=>p.by===t).map(p=>p.i);
const spOf=(s,i)=>z.species[s.pool[i]];
function init(s){const own=[0,1].map(t=>ownOf(s,t)),H={},energy={},box={};for(const i of own.flat()){H[i]=hoops(spOf(s,i));energy[i]=100;box[i]=emptyBox()}
 s.hoops={q:0,line:own.map(o=>bestLine(o,H,energy)),tac:[0,1].map(()=>({o:'bal',d:'ind',rot:true})),energy,box,score:[0,0],qs:[],ev:[],from:null}}
function setTeam(s,t,{line,tac}){const h=s.hoops,own=ownOf(s,t);if(Array.isArray(line)&&line.length===5&&new Set(line).size===5&&line.every(i=>own.includes(i)))h.line[t]=[...line];
 if(tac&&Object.hasOwn(OFF,tac.o)&&Object.hasOwn(DEF,tac.d))h.tac[t]={o:tac.o,d:tac.d,rot:tac.rot!==false}}
function play(s,rnd){const h=s.hoops,own=[0,1].map(t=>ownOf(s,t)),H={},types={};for(const i of own.flat()){H[i]=hoops(spOf(s,i));types[i]=spOf(s,i).t}
 h.from={line:h.line.map(l=>[...l]),score:[...h.score],tac:h.tac.map(t=>({...t}))};
 const r=simQuarter({H,types,chart:z.typechart,line:h.line,own,tac:h.tac,energy:h.energy,box:h.box,score:h.score,q:h.q,rnd});
 h.qs.push([r.score[0]-h.score[0],r.score[1]-h.score[1]]);h.score=r.score;h.ev=r.ev;h.q++;
 // propone de salida el quinteto más en forma si el jugador lo tiene en automático
 for(const t of[0,1])if(h.tac[t].rot)h.line[t]=bestLine(own[t],H,h.energy);
 return h.q>=4&&h.score[0]!==h.score[1]}
const viewFor=(s,t)=>s.hoops&&{q:s.hoops.q,line:s.hoops.line[t],tac:s.hoops.tac[t],energy:s.hoops.energy,box:s.hoops.box,score:s.hoops.score,qs:s.hoops.qs,ev:s.hoops.ev,from:s.hoops.from&&{line:s.hoops.from.line,score:s.hoops.from.score}};

// ---- Interfaz ----
const h=(t,p,...c)=>{const{key,...r}=p||{};return K(t,{...r,children:c.length>1?c:c[0]},key)};
const sfx={swish:su(()=>iu({type:'highpass',from:2200,to:6500,gain:.16,attack:.01,length:.26})),rim:su(()=>iu({from:900,to:620,q:9,gain:.35,attack:.004,length:.16})),dunk:su(()=>{au(.6);iu({type:'highpass',from:1800,to:5200,gain:.18,attack:.01,length:.3})}),block:su(()=>au(.5)),steal:su(()=>iu({from:500,to:1800,q:2,gain:.16,attack:.01,length:.16})),buzz:su(()=>{iu({from:330,to:320,q:22,gain:1,attack:.01,length:.9});iu({from:660,to:640,q:22,gain:.6,attack:.01,length:.9})}),crowd:su(()=>iu({from:700,to:1150,q:.6,gain:.12,attack:.25,length:1.6}))};
const qn=q=>q<4?`${q+1}.º cuarto`:q===4?'Prórroga':`${q-3}.ª prórroga`;
const mmss=c=>`${Math.floor(c/60)}:${String(c%60).padStart(2,'0')}`;
const say=(e,n,i)=>{const v=a=>a[(i*7+(e.p||0))%a.length],X=n(e.p),out=[];
 if(e.k==='sub')return[`Cambio: entra ${X} por ${n(e.d)}.`];if(e.k==='end')return['Final del cuarto.'];
 if(e.k==='stl')return[v([`¡${n(e.d)} le roba el balón a ${X}!`,`¡Robo de ${n(e.d)}! La pierde ${X}.`])];if(e.k==='to')return[v([`${X} pierde el balón.`,`Mal pase de ${X}: balón fuera.`,`Pasos de ${X}.`])];
 const as=e.a!==undefined?`, a pase de ${n(e.a)}`:'';
 if(e.m){out.push(e.z==='3'?(e.fb?`¡Triple de ${X} al contraataque${as}!`:v([`¡Triple de ${X}${as}!`,`¡${X} la clava desde lejos${as}!`,`¡${X}, de tres${as}!`])):e.z==='m'?v([`${X} anota desde media distancia${as}.`,`Tiro limpio de ${X}${as}.`]):e.pb?`${X} remacha su rebote. Dos puntos.`:e.dk?(e.fb?`¡Contraataque y mate de ${X}${as}!`:v([`¡Mate de ${X}${as}!`,`¡${X} la machaca${as}!`])):v([`Bandeja de ${X}${as}.`,`${X} deja la bandeja${as}.`]));if(e.f)out.push(`Falta de ${n(e.d)}: ${e.f==='x'?'mete también el tiro libre.':'falla el tiro libre.'}`)}
 else if(e.f){const k=[...e.f].filter(x=>x==='x').length;out.push(`Falta de ${n(e.d)} a ${X}: mete ${k} de ${e.f.length}.`)}
 else if(e.b!==undefined)out.push(v([`¡Taponazo de ${n(e.b)} a ${X}!`,`¡${n(e.b)} le pone un tapón a ${X}!`]));
 else out.push(e.z==='3'?v([`${X} falla el triple.`,`El triple de ${X} no entra.`]):e.z==='m'?`${X} falla de media distancia.`:v([`${X} falla cerca del aro.`,`Se le sale a ${X}.`]));
 if(e.r!==undefined)out.push(e.ro?`¡Rebote en ataque de ${n(e.r)}!`:`Rebote de ${n(e.r)}.`);if(e.hot>2)out.push(`¡${X} está en llamas!`);return out};
// geometría de la media pista: metros -> % del escenario
const HOOP=[0,1.6],kk=y=>.7+.3*clamp(y/14,0,1.1),px=(x,y)=>50+x*5.95*kk(y),py=y=>30+Math.pow(Math.max(0,y)/14,.92)*66;
const poly=(pts,close)=>pts.map(([x,y],i)=>`${i?'L':'M'}${px(x,y).toFixed(2)} ${py(y).toFixed(2)}`).join('')+(close?'Z':'');
const arc=(cx,cy,r,a,b,n=36)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return[cx+Math.sin(t)*r,cy+Math.cos(t)*r]});
const a3=Math.acos((2.99-HOOP[1])/6.75),three=[[-6.6,0],[-6.6,2.99],...arc(0,HOOP[1],6.75,-a3,a3).filter(([x])=>Math.abs(x)<=6.6),[6.6,2.99],[6.6,0]];
const RIM=[50,py(HOOP[1])-17.5];
const CourtArt=({side})=>h('svg',{class:'hc-floor',viewBox:'0 0 100 100',preserveAspectRatio:'none','aria-hidden':'true'},
 h('path',{d:poly([[-7.9,-.5],[7.9,-.5],[8.1,14.6],[-8.1,14.6]],true),class:'wood'}),
 ...Array.from({length:17},(_,i)=>h('path',{d:poly([[-7.5+i*.94,0],[-7.5+i*.94,14.6]]),class:'plank',key:'w'+i})),
 h('path',{d:poly([[-2.45,0],[2.45,0],[2.45,5.8],[-2.45,5.8]],true),class:`paint p${side}`}),
 h('path',{d:poly(arc(0,14,1.8,Math.PI/2,Math.PI*1.5),false),class:'ln'}),
 h('path',{d:poly([[-7.5,0],[7.5,0],[7.5,14],[-7.5,14]],true),class:'ln'}),
 h('path',{d:poly([[-2.45,0],[-2.45,5.8],[2.45,5.8],[2.45,0]]),class:'ln'}),h('path',{d:poly(arc(0,5.8,1.8,-Math.PI,Math.PI)),class:'ln'}),h('path',{d:poly(three),class:'ln'}),h('path',{d:poly(arc(0,HOOP[1],1.25,-Math.PI/2,Math.PI/2)),class:'ln'}));
const Basket=()=>h('svg',{class:'hc-basket',viewBox:'0 0 120 110','aria-hidden':'true',style:{left:'50%',top:`${RIM[1]}%`}},h('path',{d:'M57 60h6v50h-6z',fill:'#3b3b47'}),h('rect',{x:14,y:4,width:92,height:60,rx:4,fill:'#fff',stroke:'#17171f','stroke-width':4}),h('rect',{x:42,y:28,width:36,height:26,fill:'none',stroke:'#d92a1f','stroke-width':4}),h('path',{class:'net',d:'M42 60l6 26h24l6-26M50 60l4 26M60 60v26M70 60l-4 26M45 72h30',fill:'none',stroke:'#c9c9d6','stroke-width':2.5}),h('ellipse',{cx:60,cy:60,rx:20,ry:5,fill:'none',stroke:'#f0672a','stroke-width':5}));
const SPOT=[[0,9.7],[5.3,7],[-5.3,7],[3.5,3.6],[-3,2.9]];
const shotAt=e=>{const a=(-78+e.g*26)*Math.PI/180,r=e.z==='3'?7.25:e.z==='m'?4.3:1.5;return[clamp(Math.sin(a)*r,-7.1,7.1),Math.max(.7,HOOP[1]+Math.cos(a)*r)]};
const nameOf=(view,i)=>z.species[view.pool[i]].n;

function Scoreboard({view,sc,q,clock,qs}){return h('header',{class:'hb'},h('div',{class:'side p0'},h(J,{id:view.faces[0]}),h('span',null,view.names[0]),h('b',null,sc[0])),h('div',{class:'mid'},h('strong',null,clock===null?'Descanso':mmss(clock)),h('small',null,q)),h('div',{class:'side p1'},h('b',null,sc[1]),h('span',null,view.names[1]),h(J,{id:view.faces[1],flip:true})),qs)}

function Play({view,hv,onDone}){const ev=hv.ev,from=hv.from,all=view.picks.map(p=>p.i),byT=Object.fromEntries(view.picks.map(p=>[p.i,p.by])),n=i=>nameOf(view,i);
 const [st,setSt]=F(()=>({sc:from.score,clock:hv.q>4?300:600,log:[],pop:null,side:ev[0]?.t??0,on:from.line,hold:null})),[speed,setSpeed]=F(R.get('hspeed')||1),els=L({}),ball=L(null),stage=L(null),ctl=L({}),sp=L(speed);sp.current=speed;
 I(()=>{let dead=false,skip=false;const c=ctl.current;c.skip=()=>{skip=true;c.wake?.()};
  const wait=ms=>skip||dead?Promise.resolve():new Promise(r=>{const id=setTimeout(r,ms/sp.current);c.wake=()=>{clearTimeout(id);r()}});
  const cur={sc:from.score,clock:hv.q>4?300:600,log:[],pop:null,side:0,on:from.line.map(l=>[...l]),hold:null};const push=p=>{Object.assign(cur,p);dead||setSt({...cur})};
  const pos={};const put=(i,x,y,ms=430)=>{pos[i]=[x,y];const el=els.current[i];if(!el)return;el.style.transitionDuration=`${ms/sp.current}ms`;el.style.left=`${px(x,y)}%`;el.style.top=`${py(y)}%`;el.style.zIndex=Math.round(10+y*10);el.style.setProperty('--k',kk(y).toFixed(3))};
  let bp=[50,80];const hand=i=>{const[x,y]=pos[i]||[0,9];return[px(x,y)+2.4,py(y)-6]};
  const fly=(to,ms,arcH=0)=>{const b=ball.current;if(!b)return wait(ms);const f=bp;bp=to;const d=Math.max(1,ms/sp.current);if(skip||dead){b.style.left=to[0]+'%';b.style.top=to[1]+'%';return Promise.resolve()}const N=arcH?12:1;b.animate(Array.from({length:N+1},(_,i)=>{const t=i/N;return{left:`${f[0]+(to[0]-f[0])*t}%`,top:`${f[1]+(to[1]-f[1])*t-arcH*4*t*(1-t)}%`,transform:`translate(-50%,-50%) rotate(${t*300}deg)`}}),{duration:d,easing:arcH?'linear':'ease-out',fill:'forwards'});b.style.left=to[0]+'%';b.style.top=to[1]+'%';return wait(ms)};
  const jit=(a,b)=>((a*37+b*91)%17)/17-.5;
  const form=(o,i)=>{const d=1-o;cur.on[o].forEach((p,s)=>{const[x,y]=SPOT[s];put(p,clamp(x+jit(i,s)*2.2,-6.8,6.8),clamp(y+jit(s+3,i)*1.8,1.4,12))});cur.on[d].forEach((p,s)=>{const m=pos[cur.on[o][s]];put(p,m[0]*.68+jit(i,s+7)*.7,HOOP[1]+(m[1]-HOOP[1])*.66)})};
  const pop=(txt,t,big)=>push({pop:{txt,t,big,k:Math.random()}});
  (async()=>{await new Promise(r=>setTimeout(r,60));let last=null;
   for(let i=0;i<ev.length&&!dead;i++){const e=ev[i],lines=say(e,n,i),add=()=>{cur.log=[...cur.log,{t:e.t,x:lines.join(' '),c:e.c,s:e.s,n:e.n}]};
    if(e.k==='sub'){cur.on=cur.on.map((l,t)=>t===e.t?l.map(p=>p===e.d?e.p:p):l);add();const p0=pos[e.d]||[0,9];put(e.p,p0[0],p0[1],0);push({clock:e.c});await wait(260);continue}
    if(e.k==='end'){add();push({clock:0,pop:{txt:hv.q>=4&&e.s[0]!==e.s[1]?'¡Final!':'Fin del cuarto',t:2,big:1,k:i},sc:e.s});sfx.buzz();await wait(1500);break}
    const o=e.t;if(!e.pb||last!==o){push({side:o,pop:null});form(o,i);last=o;const hd=e.k==='shot'?(e.a??(e.p===cur.on[o][0]?cur.on[o][1]:cur.on[o][0])):e.p;push({hold:hd,clock:e.c});await wait(60);await fly(hand(hd),340)}else push({clock:e.c});
    if(e.k!=='shot'){if(e.d!==undefined){const m=pos[e.p];put(e.d,m[0]*.94,m[1]-.5,220);await wait(200);sfx.steal();push({hold:e.d});pop('¡Robo!',1-o);add();await fly(hand(e.d),240);await wait(420)}else{pop('Pérdida',2);add();await fly([bp[0]>50?99:1,bp[1]+6],300,3);await wait(320)}continue}
    const at=shotAt(e);put(e.p,at[0],at[1],e.fb?300:360);const dm=cur.on[1-o][cur.on[o].indexOf(e.p)];if(dm!==undefined)put(dm,at[0]*.8,Math.max(.8,HOOP[1]+(at[1]-HOOP[1])*.72),420);await wait(180);push({hold:e.p});await fly(hand(e.p),240);await wait(110);
    const el=els.current[e.p];el?.classList.remove('jump');void el?.offsetWidth;el?.style.setProperty('--jt',`${(e.z==='r'?620:560)/sp.current}ms`);if(!skip)el?.classList.add('jump');push({hold:null});
    if(e.b!==undefined){const m=pos[e.b];put(e.b,at[0]*.9,Math.max(.8,at[1]-.4),200);await fly([(bp[0]+RIM[0])/2,(bp[1]+RIM[1])/2],190,2);sfx.block();pop('¡Tapón!',1-o,1);sp.current<=1&&!skip&&fu(`¡Tapón de ${n(e.b)}!`,{rate:1.2})}
    else if(!e.m&&e.f){await fly([RIM[0]+3,RIM[1]-1],300,8);sfx.rim();pop('Falta',2);await wait(320)}
    else{await fly([RIM[0],RIM[1]],e.z==='3'?620:e.z==='m'?500:300,e.z==='3'?17:e.z==='m'?12:5);if(e.m){e.dk?sfx.dunk():sfx.swish();e.z==='3'&&sfx.crowd()}else sfx.rim()}
    if(e.m){pop(e.z==='3'?'+3':e.dk?'¡Mate! +2':'+2',o,e.z==='3'||e.dk);stage.current?.classList.remove('hit');void stage.current?.offsetWidth;stage.current?.classList.add('hit');if(sp.current<=1&&!skip&&(e.z==='3'||e.dk))fu(e.z==='3'?`¡Triple de ${n(e.p)}!`:`¡Mate de ${n(e.p)}!`,{rate:1.25});await fly([RIM[0],RIM[1]+9],170)}
    if(e.f&&!skip){for(const x of e.f){await wait(e.m?220:120);x==='x'?sfx.swish():sfx.rim()}pop(e.f.split('').map(x=>x==='x'?'●':'○').join(' ')+' libres',o)}
    add();push({sc:e.s});if(e.r!==undefined){const m=pos[e.r]||[0,3];put(e.r,clamp(m[0]*.5,-3,3),clamp(m[1]*.5+1,1.8,5),260);push({hold:e.r});await fly(hand(e.r),330,6)}await wait(e.m?430:300)}
   if(dead)return;push({sc:hv.score,clock:0});await new Promise(r=>setTimeout(r,skip?250:700));dead||onDone()})();
  return()=>{dead=true;c.wake?.()}},[]);
 const list=L(null);I(()=>{list.current&&(list.current.scrollTop=0)},[st.log.length]);
 return h('main',{class:'hoop playing'},h('section',{class:'hc-wrap'},h(Scoreboard,{view,sc:st.sc,q:qn(hv.q-1),clock:st.clock}),h('div',{class:'hc-stage',ref:stage},h('div',{class:'hc-crowd',style:{backgroundImage:`url(${G('bg/estadio')})`}}),h(CourtArt,{side:st.side}),h(Basket,null),
   ...all.map(i=>{const on=st.on[byT[i]].includes(i),v=z.species[view.pool[i]];return h('div',{key:i,ref:e=>{els.current[i]=e},class:`hp p${byT[i]} ${on?'':'off'} ${st.hold===i?'has':''}`,style:{left:'50%',top:'110%','--h':(.86+.3*clamp(Math.log((v.hw?.[0]||1)/.3)/Math.log(20),0,1)).toFixed(2)}},h('i',{class:'disc'}),h('span',{class:'jumper'},h(q,{sp:v.sp,alt:v.n})),st.hold===i&&h('em',null,v.n))}),
   h('i',{class:'ball',ref:ball,style:{left:'50%',top:'80%'}}),st.pop&&h('p',{key:st.pop.k,class:`hc-pop p${st.pop.t} ${st.pop.big?'big':''}`},st.pop.txt)),
  h('div',{class:'hc-ctl'},h('span',null,'Velocidad'),...[1,2,4].map(s=>h('button',{key:s,class:'ghost',"aria-pressed":speed===s,onClick:()=>{setSpeed(s);R.set('hspeed',s)}},`×${s}`)),h('button',{class:'ghost',onClick:()=>ctl.current.skip?.()},'Saltar cuarto'))),
  h('aside',{class:'hc-feed'},h('h2',null,'Jugada a jugada'),h('ol',{ref:list},...[...st.log].reverse().map((l,i)=>h('li',{key:st.log.length-i,class:`p${l.t??2}`},h('time',null,mmss(l.c)),h('span',null,l.x),l.n?h('b',null,`${l.s[0]}-${l.s[1]}`):null)))))}

const Bars=({c,big})=>h('ul',{class:`hbars ${big?'big':''}`},...c.st.map((x,i)=>h('li',{key:i,class:x===Math.max(...c.st)?'top':''},h('b',null,x),h('i',{style:{height:`${clamp((x-25)/74)*100}%`}}),h('span',null,HLAB[i]))));
const BoxTable=({view,hv,t})=>{const rows=view.picks.filter(p=>p.by===t).map(p=>p.i).sort((a,b)=>hv.box[b][0]-hv.box[a][0]);return h('div',{class:`hbox p${t}`},h('h3',null,view.names[t]),h('div',{class:'scroll'},h('table',null,h('thead',null,h('tr',null,...['','PTS','REB','AST','ROB','TAP','TC','T3','TL'].map((x,i)=>h('th',{key:i},x)))),h('tbody',null,...rows.map(i=>{const b=hv.box[i],v=z.species[view.pool[i]];return h('tr',{key:i},h('th',null,h(q,{sp:v.sp}),h('span',null,v.n)),...[b[0],b[1],b[2],b[3],b[4],`${b[6]}/${b[7]}`,`${b[8]}/${b[9]}`,`${b[10]}/${b[11]}`].map((x,k)=>h('td',{key:k},x)))})))))};
const Partials=({hv,view})=>hv.qs.length>0&&h('table',{class:'hq'},h('tbody',null,...[0,1].map(t=>h('tr',{key:t,class:`p${t}`},h('th',null,view.names[t]),...hv.qs.map((x,i)=>h('td',{key:i},x[t])),h('td',{class:'tot'},hv.score[t])))));

function Coach({room,view,hv}){const me=view.you,mine=view.picks.filter(p=>p.by===me).map(p=>p.i),C=i=>hoops(z.species[view.pool[i]]),[line,setLine]=F(hv.line),[tac,setTac]=F(hv.tac),[sel,setSel]=F(null),[look,setLook]=F(hv.line[0]),ready=view.ready[me],first=L(true);
 const send=r=>room.act({k:'hoop',line,tac,ready:r});
 I(()=>{if(first.current){first.current=false;return}if(ready)return;const t=setTimeout(()=>send(false),450);return()=>clearTimeout(t)},[line,tac]);
 const bench=mine.filter(i=>!line.includes(i));
 const tap=i=>{setLook(i);if(ready)return;if(sel===null||sel===i){setSel(sel===i?null:i);return}const a=line.indexOf(sel),b=line.indexOf(i);if(a<0&&b<0){setSel(i);return}const l=[...line];if(a>=0)l[a]=i;if(b>=0)l[b]=sel;setLine(l);setSel(null)};
 const card=(i,s)=>{const v=z.species[view.pool[i]],c=C(i),fit=s===null?null:Math.round(c.ovr*slotEff(c,s)),en=Math.round(hv.energy[i]);return h('button',{key:i,class:`hcard ${sel===i?'sel':''} ${look===i?'look':''}`,"data-t":v.t[0],onClick:()=>tap(i),"aria-pressed":sel===i},s!==null&&h('strong',{class:'slot'},POS[s][1]),h(q,{sp:v.sp}),h('b',{class:'nm'},v.n),h('span',{class:'meta'},h('em',null,POS[c.pos][1]),h('strong',{class:s!==null&&fit<c.ovr-4?'bad':''},fit??c.ovr)),h('span',{class:`en ${en<50?'low':''}`,title:`Energía: ${en} %`},h('i',{style:{width:`${en}%`}})))};
 const lv=z.species[view.pool[look]],lc=C(look),foe=view.picks.filter(p=>p.by===1-me).map(p=>p.i).sort((a,b)=>C(b).ovr-C(a).ovr);
 const radio=(k,opts,title)=>h('fieldset',{disabled:ready},h('legend',null,title),h('div',{class:'tacs'},...Object.entries(opts).map(([id,[n,d]])=>h('label',{key:id,class:tac[k]===id?'on':''},h('input',{type:'radio',name:`tac-${k}`,id:`tac-${k}-${id}`,checked:tac[k]===id,onChange:()=>setTac({...tac,[k]:id})}),h('b',null,n),h('small',null,d)))));
 const lead=hv.score[me]-hv.score[1-me];
 return h('main',{class:`hoop coach p${me}`},h('header',{class:'top'},h('div',null,h('h1',null,hv.q===0?'Prepara tu quinteto':hv.q>=4?'¡Empate! Hay prórroga':`${hv.score[0]} a ${hv.score[1]} tras ${hv.q===1?'el primer cuarto':hv.q===2?'la primera parte':'el tercer cuarto'}`),h('p',null,ready?`Esperando a ${view.names[1-me]}…`:hv.q===0?'Toca a uno y luego a otro para cambiarlos de sitio. Elige cómo jugar y dale a listo.':lead>0?`Ganas de ${lead}. Mira quién está cansado antes del siguiente cuarto.`:lead<0?`Pierdes de ${-lead}. Cambia la táctica o el quinteto.`:'Vais empatados.')),h('button',{class:'main',onClick:()=>send(!ready)},ready?'Seguir editando':hv.q===0?'¡A jugar!':'¡Listo!')),
  h('section',{class:'panel five'},h('div',{class:'hd'},h('h2',null,'Quinteto'),h('button',{class:'ghost',disabled:ready,onClick:()=>{const H={};mine.forEach(i=>H[i]=C(i));setLine(bestLine(mine,H,hv.energy));setSel(null)}},'Elegir los mejores')),h('div',{class:'cards on'},...line.map((i,s)=>card(i,s))),h('h2',null,'Banquillo'),h('div',{class:'cards'},...bench.map(i=>card(i,null))),
   h('div',{class:'look'},h('div',{class:'who'},h(q,{sp:lv.sp}),h('div',null,h('h3',null,lv.n),h(_c,{list:lv.t,small:true}),h('p',null,h('b',null,TRAIT[lc.trait][0]),': ',TRAIT[lc.trait][1],'.'),h('p',{class:'dim'},`${POS[lc.pos][1]}, media ${lc.ovr}. Resistencia ${lc.res}.`))),h(Bars,{c:lc,big:true}))),
  h('section',{class:'panel tac'},radio('o',OFF,'En ataque'),radio('d',DEF,'En defensa'),h('label',{class:'check'},h('input',{type:'checkbox',id:'tac-rot',disabled:ready,checked:tac.rot,onChange:()=>setTac({...tac,rot:!tac.rot})}),'Cambiar solo a los cansados a mitad de cuarto'),h('div',{class:'foe'},h('h2',null,`Plantilla de ${view.names[1-me]}`),h('ul',null,...foe.map(i=>{const v=z.species[view.pool[i]],c=C(i);return h('li',{key:i},h('button',{class:look===i?'on':'',onClick:()=>setLook(i)},h(q,{sp:v.sp,alt:v.n}),h('span',null,POS[c.pos][0],' ',c.ovr)))})))),
  hv.q>0&&h('section',{class:'panel stats'},h(Partials,{hv,view}),h('div',{class:'two'},h(BoxTable,{view,hv,t:0}),h(BoxTable,{view,hv,t:1}))))}

function Final({room,view,hv}){const me=view.you,won=view.winner===me,all=view.picks.map(p=>p.i),m=[...all].sort((a,b)=>mvpVal(hv.box[b])+(view.picks.find(p=>p.i===b).by===view.winner?4:0)-mvpVal(hv.box[a])-(view.picks.find(p=>p.i===a).by===view.winner?4:0))[0],v=z.species[view.pool[m]],b=hv.box[m],mt=view.picks.find(p=>p.i===m).by,wait=view.ready[me];
 I(()=>{rs('win')},[]);
 return h('main',{class:'hoop final'},h('section',{class:`result p${view.winner}`},h('h2',null,won?'¡Has ganado el partido!':`${view.names[view.winner]} gana el partido`),h('div',{class:'podium-r'},h(J,{id:view.faces[me],cls:`p${me} ${won?'up':''}`}),h('p',{class:'score'},h('b',null,hv.score[me]),h('span',null,'a'),h('b',null,hv.score[1-me])),h(J,{id:view.faces[1-me],cls:`p${1-me} ${won?'':'up'}`,flip:true})),h('div',{class:'mvp'},h(q,{sp:v.sp}),h('div',null,h('small',null,`Mejor jugador, del equipo de ${view.names[mt]}`),h('h3',null,v.n),h('p',null,`${b[0]} puntos, ${b[1]} rebotes, ${b[2]} asistencias`+(b[3]?`, ${b[3]} robo${b[3]>1?'s':''}`:'')+(b[4]?`, ${b[4]} tap${b[4]>1?'ones':'ón'}`:'')))),view.games[0]+view.games[1]>1&&h('p',null,`Partidas ganadas: ${view.names[0]} ${view.games[0]}, ${view.names[1]} ${view.games[1]}`),h('button',{class:'main',disabled:wait,onClick:()=>room.act({k:'next'})},wait?`Esperando a ${view.names[1-me]}…`:'Revancha'),!wait&&view.ready[1-me]&&h('p',{class:'hint'},`${view.names[1-me]} ya está listo.`)),
  h('section',{class:'panel stats'},h(Partials,{hv,view}),h('div',{class:'two'},h(BoxTable,{view,hv,t:0}),h(BoxTable,{view,hv,t:1}))))}

function Screen({room,view}){const hv=view.hoops,key=`hoop:${room.code}:${room.role}`,g=view.games[0]+view.games[1]-(view.phase==='end'?1:0),[seen,setSeen]=F(()=>{const s=R.get(key);return s&&s.g===g&&s.p===view.pool[0]?s.q:hv.q>1?hv.q:0});
 const done=q=>{setSeen(q);R.set(key,{g,q,p:view.pool[0]})};
 I(()=>{seen<hv.q||rs(hv.q>=3?'final':'battle')},[seen]);I(()=>{hv.q===0&&fu('Prepara tu quinteto.')},[]);
 if(hv.q>seen&&hv.from)return h(Play,{key:`p${hv.q}`,view,hv,onDone:()=>done(hv.q)});
 return view.phase==='end'?h(Final,{room,view,hv}):h(Coach,{key:`c${hv.q}`,room,view,hv})}
return{Screen,hoops,init,setTeam,play,viewFor,HLAB,POS,TRAIT,OFF,DEF,bestLine,simQuarter};
}
