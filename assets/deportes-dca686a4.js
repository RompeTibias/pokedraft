export function createHoops({z,ok6,K,F,I,L,q,J,_c,fu,rs,su,iu,au,R,G,ps,fs,ds,FC,as,big,homeIx,megasOf,mark,chip,TC,cine}){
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
 c={st,res:r[6],pos,ps,ovr,trait:v.t[0],lab:HLAB,pn:POS[pos][1],tr:TRAIT[v.t[0]]};hcache.set(v,c);return c}
const slotEff=(h,s)=>h.trait==='Normal'?1:1-.04*Math.abs(h.pos-s);
const slotVal=(h,s,e=100)=>(h.ps[s])*slotEff(h,s)*(.8+.2*e/100);
function bestLine(ids,H,en){const n=ids.length;let best=null,bv=-1e9;const used=Array(n).fill(false),cur=[];(function go(s,v){if(s===5){if(v>bv){bv=v;best=[...cur]}return}for(let i=0;i<n;i++)if(!used[i]){used[i]=true;cur.push(ids[i]);go(s+1,v+slotVal(H[ids[i]],s,en?.[ids[i]]??100));cur.pop();used[i]=false}})(0,0);return best}
const TB={bal:{ind:.004,zon:.008,pre:.003},tri:{ind:.001,zon:.034,pre:.012},pin:{ind:-.002,zon:0,pre:.018},run:{ind:.017,zon:.036,pre:.024},est:{ind:.004,zon:.014,pre:.012}};
const BOX=['pts','reb','ast','stl','blk','to','fgm','fga','tm','ta','fm','fa'];
const emptyBox=()=>Array(12).fill(0);
function simQuarter({H,types,chart,line,own,tac,energy,box,score,q,rnd,keep=[]}){
 const ev=[],L=[[...line[0]],[...line[1]]],sc=[...score],E=energy,B=box,hot={},add=(p,k,n=1)=>{B[p][BOX.indexOf(k)]+=n};
 const pick=(a,w)=>{const W=a.map(w),T=W.reduce((x,y)=>x+y,0);let r=rnd()*T;for(let i=0;i<a.length;i++)if((r-=W[i])<=0)return a[i];return a.at(-1)};
 const slot=(t,p)=>L[t].indexOf(p),fat=p=>.8+.2*E[p]/100,R=(t,p,k)=>H[p].st[k]*slotEff(H[p],slot(t,p))*fat(p),avg=(t,k)=>L[t].reduce((a,p)=>a+R(t,p,k),0)/5,tr=(p,x)=>H[p].trait===x,any=(t,x)=>L[t].some(p=>tr(p,x));
 const ot=q>=4,total=ot?300:600;let clock=total,t=q===0||ot?(rnd()<.5?0:1):(q%2),live=0,sub=false;
 const last=()=>q>=3&&clock<300;
 while(clock>1){
  const o=t,d=1-t,to=tac[o],td=tac[d];
  if(!sub&&clock<total/2){sub=true;for(const k of[0,1])if(tac[k].rot!==false){const bench=own[k].filter(p=>!L[k].includes(p));for(let s=0;s<5;s++){const cur=L[k][s];if(keep.includes(cur))continue;let bp=null,bv=slotVal(H[cur],s,E[cur])*1.015;for(const p of bench){const v=slotVal(H[p],s,E[p]);if(v>bv){bv=v;bp=p}}if(bp!==null){L[k][s]=bp;bench.splice(bench.indexOf(bp),1,cur);ev.push({k:'sub',t:k,p:bp,d:cur,c:Math.round(clock),s:[...sc]})}}}}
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
   if(made){add(sh,'fgm');add(sh,'pts',val);if(z==='3')add(sh,'tm');sc[o]+=val;e.n=val;if(z==='r')e.dk=+(M>64||tr(sh,'Flying')||rnd()<.25);hot[sh]=(hot[sh]||0)+1;if(hot[sh]>2||tr(sh,'Fire')&&hot[sh]>1)e.hot=hot[sh]}else hot[sh]=0;
   if(foul){const n=made?1:val,ft=tr(sh,'Fairy')?.92:clamp(.64+(H[sh].st[0]-55)*.006,.45,.93);let f='';for(let i=0;i<n;i++)f+=rnd()<ft?'x':'o';e.f=f;const ok=[...f].filter(x=>x==='x').length;add(sh,'fa',n);add(sh,'fm',ok);add(sh,'pts',ok);sc[o]+=ok;e.n=(e.n||0)+ok;e.d=dm}
   const miss=foul?e.f.at(-1)==='o':!made;
   if(miss){if(!foul&&z==='r'&&!tr(sh,'Ghost')&&rnd()<clamp(.2+(rim-66)/140,.05,.5)){e.b=rimP;add(rimP,'blk')}
    const pO=clamp(.25+(avg(o,4)-avg(d,4))/200+(any(o,'Bug')?.035:0)-(any(d,'Ground')?.045:0),.08,.45),off=clock>2&&rnd()<pO,rt=off?o:d,rb=pick(L[rt],p=>Math.pow(R(rt,p,4)/60,2.1)*(off&&tr(p,'Bug')?1.8:1));add(rb,'reb');e.r=rb;if(off){e.ro=1;prev=rb;cont=tries<3;if(cont)clock-=3+rnd()*3}live=off?live:1}else live=0;
   e.s=[...sc];ev.push(e)}
  t=d}
 for(const k of[0,1])for(const p of own[k])E[p]=Math.min(100,Math.round(E[p]+(tr(p,'Grass')?34:17)));
 ev.push({k:'end',c:0,s:[...sc]});return{ev,score:sc}}
const mvpVal=b=>b[0]+b[1]*1.1+b[2]*1.4+b[3]*2+b[4]*1.8-b[5]-(b[7]-b[6])*.5;
// ---- Fútbol 7: estadísticas y simulación en directo ----
const FLAB=['Tiro','Reg','Pase','Def','Port','Vel'];
const FPOS=[['PO','Portero'],['DF','Defensa'],['MC','Medio'],['EX','Extremo'],['DL','Delantero']];
const FW=[[0,0,.08,.17,.75,0],[0,0,.15,.6,0,.25],[.12,.2,.42,.17,0,.09],[.2,.36,.14,0,0,.3],[.56,.2,.05,0,0,.19]];
const FDIST=[[0,4,5,5,5],[4,0,1.2,1.8,3],[5,1.2,0,1,1.6],[5,1.8,1,0,1],[5,3,1.6,1,0]];
const FTRAIT={Normal:['Polivalente','Rinde igual en cualquier puesto'],Fire:['En racha','Si marca, tira mejor el resto del partido'],Water:['Fluye','Se cansa mucho menos'],Electric:['Contragolpe','Su equipo sale mejor a la contra'],Grass:['Raíces','Descansando recupera el doble de energía'],Ice:['Sangre fría','Se crece en los últimos diez minutos y en los penaltis'],Fighting:['Al choque','Gana balones divididos, pero hace más faltas'],Poison:['Pegajoso','Su par pierde más balones'],Ground:['Tierra firme','Bloquea tiros lejanos y faltas'],Flying:['Juego aéreo','Remata mucho mejor de cabeza'],Psychic:['Visión','Sus pases acaban más veces en gol'],Bug:['Enjambre','Caza los rechaces del portero'],Rock:['Muralla','Se cruza en más tiros'],Ghost:['Intangible','Cuesta mucho quitarle el balón'],Dragon:['Estrella','Pide más balones y marca aunque le marquen bien'],Dark:['Pillo','Roba muchos más balones'],Steel:['Candado','Su par tira peor'],Fairy:['Encanto','Le pitan más faltas y las tira de maravilla']};
const FOFF={bal:['Equilibrado','Un poco de todo'],toq:['Toque','Posesión larga: pierde menos y busca el pase dentro'],con:['A la contra','Sale rápido al robar; mano a mano con el portero'],ban:['Por las bandas','Centros al área y remates de cabeza'],lej:['Tirar de lejos','Muchos tiros desde fuera del área']};
const FDEF={med:['Bloque medio','Ordenados, sin arriesgar'],pre:['Presión alta','Roba más, cansa más y deja espacio detrás'],bus:['Encerrados','Muy difícil entrar en el área; ataca menos']};
const FFORM={'2-3-1':['2-3-1','Extremos abiertos y un delantero',[0,1,1,3,2,3,4]],'3-2-1':['3-2-1','Una defensa más y dos medios',[0,1,1,1,2,2,4]],'3-1-2':['3-1-2','Tres atrás y dos delanteros',[0,1,1,1,2,4,4]]};
const FBASE={'2-3-1':[[-28,0],[-17,-8],[-17,8],[-3,-14],[-6,0],[-3,14],[9,0]],'3-2-1':[[-28,0],[-17,-12],[-19,0],[-17,12],[-5,-7],[-5,7],[9,0]],'3-1-2':[[-28,0],[-17,-12],[-19,0],[-17,12],[-6,0],[8,-7],[8,7]]};
function rawFoot(v){const [hp,atk,df,spa,spd,spe]=v.s.map(x=>clamp((x-25)/115,0,1.25)),[H,W]=v.hw||[1,10],h=clamp(Math.log(H/.3)/Math.log(20),0,1.1),w=clamp(Math.log10(Math.max(1,W))/2.7,0,1.1),t=(...a)=>a.some(x=>v.t.includes(x))?1:0;
 return[.42*atk+.34*Math.max(atk,spa)+.12*spe+.1*spa+.05*t('Fire','Dragon','Fighting'),
 .5*spe+.22*spa+.18*(1-h)+.1*spd+.05*t('Fairy','Ghost','Electric'),
 .4*spa+.34*spd+.14*spe+.12*hp+.07*t('Psychic')+.04*t('Normal','Water'),
 .42*df+.22*atk+.16*hp+.12*spe+.1*w+.05*t('Steel','Rock','Dark'),
 .3*spd+.28*df+.24*h+.18*spe+.05*t('Steel','Psychic','Flying'),
 .95*spe-.4*Math.max(0,w-.8)+.05*t('Electric')+.03*t('Flying'),
 .6*hp+.2*df+.2*spd+.08*t('Water'),
 .4*atk+.35*h+.15*spe+.1*hp+.08*t('Flying')]}
const FSC=/*SC*/[[0.424,0.821],[0.323,0.72],[0.363,0.726],[0.415,0.776],[0.393,0.684],[0.162,0.777],[0.374,0.713],[0.374,0.74]]/*SC*/,FPO=/*PO*/[1.93,-2.6,-1.55,1.69,0.53]/*PO*/,FOV=/*OV*/[61.93,90.44]/*OV*/;
const fcache=new WeakMap();
function foot(v){let c=fcache.get(v);if(c)return c;const lazy=v.a?.length===1&&['truant','slowstart','defeatist'].includes(v.a[0])?.84:1;const r=rawFoot(v).map((x,i)=>Math.round(clamp(50+40*(x-FSC[i][0])/(FSC[i][1]-FSC[i][0]),25,99)*lazy));
 const st=r.slice(0,6),ps=FW.map((w,i)=>w.reduce((a,b,j)=>a+b*st[j],0)-FPO[i]),pos=ps.indexOf(Math.max(...ps)),ovr=Math.round(clamp(60+30*(ps[pos]-FOV[0])/(FOV[1]-FOV[0]),40,99));
 c={st,res:r[6],cab:r[7],pos,ps,ovr,trait:v.t[0],lab:FLAB,pn:FPOS[pos][1],tr:FTRAIT[v.t[0]]};fcache.set(v,c);return c}
const roleEff=(h,r)=>h.trait==='Normal'?1:1-.045*FDIST[h.pos][r];
const roleOvr=(c,r)=>Math.round(clamp(60+30*(c.ps[r]-FOV[0])/(FOV[1]-FOV[0]),25,99)*roleEff(c,r));
const roleVal=(h,r,e=100)=>h.ps[r]*roleEff(h,r)*(.8+.2*e/100);
function bestSeven(ids,H,en,form='2-3-1'){const R=FFORM[form][2],n=ids.length,val=R.map((r,s)=>ids.map(i=>roleVal(H[i],r,en?.[i]??100)*(r===0?1.25:1)));let cur=new Map([[0,[0,[]]]]);for(let s=0;s<7;s++){const nx=new Map();for(const[m,[v,l]]of cur)for(let i=0;i<n;i++)if(!(m>>i&1)){const k=m|1<<i,w=v+val[s][i],o=nx.get(k);if(!o||w>o[0])nx.set(k,[w,[...l,ids[i]]])}cur=nx}let b=null;for(const x of cur.values())if(!b||x[0]>b[0])b=x;return b[1]}
const FBOX=['gol','ast','tir','tap','par','enc','rob','fal','ama'];
const emptyFoot=()=>Array(9).fill(0);
const FTB=/*TB*/{"bal":{"med":-0.006,"pre":-0.022,"bus":0.061},"toq":{"med":-0.083,"pre":-0.191,"bus":-0.062},"con":{"med":-0.03,"pre":0.031,"bus":-0.014},"ban":{"med":0.013,"pre":-0.013,"bus":0.091},"lej":{"med":0.052,"pre":0.023,"bus":0.214}}/*TB*/;
// Cada llamada simula la siguiente jugada: así la mega y la táctica cambian el partido en directo.
function footStep(h,{H,types,chart,own,rnd}){
 const E=h.energy,B=h.box,sc=h.score,L=h.line,end=30*h.q,add=(p,k,n=1)=>{B[p][FBOX.indexOf(k)]+=n},push=e=>{e.c=Math.min(end,Math.max(30*h.q-29,Math.ceil(h.clk)));e.s=[...sc];h.ev.push(e);return e};
 const roles=t=>FFORM[h.tac[t].f][2],mg=t=>h.mega[t]?.on?h.mega[t]:null;
 for(const t of[0,1]){const m=h.mega[t];if(m&&!m.on&&!m.done&&L[t].includes(m.i)){m.on=true;m.c0=h.clk;push({k:'mega',t,p:m.i,id:m.id});return}}
 let dt=1.15+rnd()*1.35;
 for(const t of[0,1]){const m=mg(t);if(m&&h.clk+dt>=m.c0+15){h.clk=m.c0+15;m.on=false;m.done=true;push({k:'mend',t,p:m.i,id:m.id});return}}
 h.clk+=dt;
 if(h.clk>=end){h.clk=end;push({k:'end'});h.live=false;for(const k of[0,1])for(const p of own[k])E[p]=Math.min(100,Math.round(E[p]+(H[p].trait==='Grass'?36:18)));return}
 const slot=(t,p)=>L[t].indexOf(p),tr=(p,x)=>H[p].trait===x,any=(t,x)=>L[t].some(p=>tr(p,x));
 for(const k of[0,1]){for(const p of L[k]){const gk=slot(k,p)===0;E[p]=Math.max(5,E[p]-dt*(gk?.45:1.32+(h.tac[k].d==='pre'?.42:0)+(h.tac[k].o==='con'?.12:0))*(1.5-H[p].res/110)*(tr(p,'Water')?.62:1))}for(const p of own[k])if(!L[k].includes(p))E[p]=Math.min(100,E[p]+dt*(tr(p,'Grass')?1.6:.8))}
 if(!h.subd&&h.clk>end-15){h.subd=true;for(const k of[0,1])if(h.tac[k].rot!==false){const bench=own[k].filter(p=>!L[k].includes(p)),r=roles(k);for(let s=1;s<7;s++){const cur=L[k][s];if(mg(k)?.i===cur)continue;let bp=null,bv=roleVal(H[cur],r[s],E[cur])*1.02;for(const p of bench){const v=roleVal(H[p],r[s],E[p]);if(v>bv){bv=v;bp=p}}if(bp!==null){L[k][s]=bp;bench.splice(bench.indexOf(bp),1,cur);push({k:'sub',t:k,p:bp,d:cur})}}}}
 const pick=(a,w)=>{const W=a.map(w),T=W.reduce((x,y)=>x+y,0);let r=rnd()*T;for(let i=0;i<a.length;i++)if((r-=W[i])<=0)return a[i];return a.at(-1)};
 const fat=p=>.78+.22*E[p]/100,R=(t,p,k)=>H[p].st[k]*roleEff(H[p],roles(t)[slot(t,p)])*fat(p),role=(t,p)=>roles(t)[slot(t,p)],field=t=>L[t].slice(1);
 const wm=[0,.5,1,.7,.35],mid=t=>{let a=0,b=0;for(const p of field(t)){const w=wm[role(t,p)];a+=w*(R(t,p,2)*.45+R(t,p,3)*.3+R(t,p,5)*.25);b+=w}return a/b},back=t=>{let a=0,b=0;for(const p of field(t)){const w=[0,1,.55,.25,.12][role(t,p)];a+=w*(R(t,p,3)*.75+R(t,p,5)*.25);b+=w}return a/b};
 let o=h.next?.t??null,fast=!!h.next?.fast,cor=!!h.next?.cor;h.next=null;
 if(o===null)o=rnd()<clamp(.5+(mid(0)-mid(1))/110+(h.tac[0].d==='bus'?-.05:0)-(h.tac[1].d==='bus'?-.05:0)+(h.tac[0].o==='toq'?.04:0)-(h.tac[1].o==='toq'?.04:0),.22,.78)?0:1;
 const d=1-o,to=h.tac[o].o,td=h.tac[d].d,gk=L[d][0],late=h.clk>=50;
 if(fast&&rnd()>clamp(.5+(to==='con'?.28:0)+(any(o,'Electric')?.1:0)+(td==='pre'?.08:0)-(td==='bus'?.2:0),0,.92))fast=false;
 // construcción de la jugada
 const st=cor?null:pick(field(o),p=>Math.pow(R(o,p,2)/60,2)*[0,1.5,1.6,.7,.4][role(o,p)]);
 const cr=pick(field(o).filter(p=>p!==st),p=>Math.pow((R(o,p,2)*(to==='toq'?1.3:1)+R(o,p,1))/120,2.6)*[0,.35,1.5,to==='ban'?2.4:1.35,.8][role(o,p)]*(tr(p,'Psychic')?1.2:1));
 const path=cor?[cr]:rnd()<(to==='toq'?.75:fast?.15:.4)?[st,pick(field(o).filter(p=>p!==st&&p!==cr),()=>1),cr]:[st,cr];
 const mk=pick(field(d),p=>Math.pow(R(d,p,3)/60,2)*[0,1.5,1.3,.8,.5][role(d,p)]*(tr(p,'Dark')?2:1)*(tr(p,'Fighting')?1.25:1));
 if(!cor){
  const pF=clamp(.085+(tr(cr,'Fairy')?.07:0)+(tr(mk,'Fighting')?.06:0)+(td==='pre'?.02:0),0,.25);
  if(rnd()<pF){const am=rnd()<.16,pen=rnd()<.13;add(mk,'fal');if(am)add(mk,'ama');push({k:'foul',t:o,p:cr,d:mk,b:path,y:am?1:0,pen:pen?1:0,far:!pen&&rnd()<.35?1:0});if(!pen&&h.ev.at(-1).far){h.next={t:o};return}
   const sh=pen?pick(field(o),p=>Math.pow(R(o,p,0)/60,6)*(tr(p,'Ice')?1.6:1)):pick(field(o),p=>Math.pow((R(o,p,0)+R(o,p,2))/120,5)*(tr(p,'Fairy')?2.6:1));return shot(sh,pen?'pen':'fk',null,[sh])}
  const pT=clamp(.31+(R(d,mk,3)*.5+R(d,mk,5)*.5-(R(o,cr,1)*.5+R(o,cr,2)*.5))/300+(back(d)-66)/420+(td==='pre'?.055:td==='bus'?.03:0)+(to==='toq'?-.075:0)+(tr(mk,'Poison')?.05:0)-(tr(cr,'Ghost')?.1:0)-(fast?.13:0),.08,.6);
  if(rnd()<pT){if(rnd()<.66){add(mk,'rob');push({k:'stl',t:o,p:cr,d:mk,b:path});h.next={t:d,fast:true}}else push({k:'to',t:o,p:cr,b:path});return}}
 const Z=cor?'cab':fast?(rnd()<.62?'1v1':'in'):pick(['in','out','cab','1v1'],x=>({in:.42*(to==='toq'?1.5:to==='lej'?.6:1)*(td==='bus'?.62:1),out:.24*(to==='lej'?3.2:to==='toq'?.6:1)*(td==='bus'?1.35:1),cab:.19*(to==='ban'?3:1)*(td==='bus'?.9:1),'1v1':.085*(td==='pre'?2:td==='bus'?.4:1)*(to==='con'?1.5:1)})[x]);
 const sh=pick(field(o).filter(p=>p!==cr),p=>Math.pow((Z==='cab'?H[p].cab*fat(p):R(o,p,0)*.75+R(o,p,Z==='out'?0:1)*.25)/60,3.4)*[0,Z==='cab'?.55:.22,Z==='out'?1.2:.75,1.15,1.9][role(o,p)]*(tr(p,'Dragon')?1.5:1)*(Z==='cab'&&tr(p,'Flying')?1.5:1));
 const solo=!cor&&Z!=='cab'&&rnd()<.2;return shot(solo?cr:sh,Z,solo?null:cr,solo?path:[...path,sh],mk);
 function shot(p,Z,as,b,dm){const T=Z==='cab'?H[p].cab*fat(p):R(o,p,0),G=R(d,gk,4),D=dm!==undefined?R(d,dm,3):66,e={k:'shot',t:o,p,z:Z,b,g:Math.floor(rnd()*7),sv:gk};if(as!==null)e.a=as;if(fast)e.fb=1;if(cor)e.cr=1;add(p,'tir');
  const mult=dm===undefined?1:types[dm].reduce((a,x)=>a*(chart[x]?.[types[p][0]]??1),1);
  if(Z!=='pen'){const pB=clamp({in:.17,out:.2,cab:.1,'1v1':.05,fk:.2}[Z]+(D-66)/420+(td==='bus'?.06:0)+(any(d,'Rock')?.045:0)+(any(d,'Ground')&&(Z==='out'||Z==='fk')?.06:0)-(tr(p,'Dragon')?.04:0),.02,.45);
   if(rnd()<pB){e.m=0;e.bl=dm??pick(field(d),x=>Math.pow(R(d,x,3)/60,2));if(rnd()<.4){e.co=1;h.next={t:o,cor:true}}delete e.a;push(e);return}}
  const pOn=clamp({in:.66,out:.5,cab:.58,'1v1':.76,fk:.52,pen:.92}[Z]+(T-68)*.0035,.25,.96);
  if(rnd()>pOn){e.m=0;if(rnd()<.17)e.po=1;delete e.a;push(e);return}
  add(p,'tap');let P={in:.47,out:.27,cab:.4,'1v1':.63,fk:.31,pen:.82}[Z]+(T-G)*(Z==='pen'?.003:.0062)-(D-66)*.0016*(tr(p,'Dragon')?.4:1);
  P+=(mult>1?.03:mult===0?-.05:mult<1?-.02:0)+(tr(p,'Fire')&&B[p][0]?.07:0)+(tr(p,'Ice')&&(late||Z==='pen')?.09:0)+(Z==='cab'&&tr(p,'Flying')?.08:0)+(as!==null&&tr(as,'Psychic')?.055:0)-(dm!==undefined&&tr(dm,'Steel')?.05:0)+(Z==='fk'&&tr(p,'Fairy')?.12:0)+(FTB[to][td]||0);
  if(rnd()<clamp(P,.06,.93)){goal(e,p,as);return}
  e.m=0;e.par=1;delete e.a;add(gk,'par');
  if(Z!=='cab'&&rnd()<.13+(any(o,'Bug')?.1:0)){e.rb=1;push(e);const q=pick(field(o).filter(x=>x!==p),x=>Math.pow((R(o,x,0)+R(o,x,5))/120,3)*(tr(x,'Bug')?2.6:1)*[0,.2,.6,1,2][role(o,x)]);add(q,'tir');const f={k:'shot',t:o,p:q,z:'reb',b:[q],g:Math.floor(rnd()*7),sv:gk};if(rnd()<.76){add(q,'tap');if(rnd()<clamp(.52+(R(o,q,0)-G)*.005,.2,.8)){goal(f,q,null);return}add(gk,'par');f.par=1}f.m=0;push(f);return}
  if(rnd()<.3){e.co=1;h.next={t:o,cor:true}}push(e)}
 function goal(e,p,as){e.m=1;sc[o]++;add(p,'gol');add(gk,'enc');if(as!==null&&as!==undefined)add(as,'ast');e.n=B[p][0];push(e);h.next={t:d}}}
// tanda de penaltis: cinco cada uno y, si siguen empatados, muerte súbita
function footPens(h,{H,rnd}){const ord=[0,1].map(t=>[...h.line[t].slice(1)].sort((a,b)=>H[b].st[0]+(H[b].trait==='Ice'?12:0)-H[a].st[0]-(H[a].trait==='Ice'?12:0)).concat(h.line[t][0])),pk=[0,0],n=[0,0],f=rnd()<.5?0:1;h.ev=[];
 for(let k=0;k<60;k++){const t=(f+k)%2,p=ord[t][Math.floor(k/2)%7],gk=h.line[1-t][0],T=H[p].st[0],G=H[gk].st[4],P=clamp(.77+(T-G)*.0042+(H[p].trait==='Ice'?.08:0),.42,.95),m=rnd()<P;n[t]++;if(m)pk[t]++;const e={k:'pen',t,p,sv:gk,m:+m,g:Math.floor(rnd()*7),c:60,s:[...h.score],pk:[...pk]};if(!m){const r=rnd();e.how=r<.68?'sv':r<.84?'po':'out';if(e.how==='sv')h.box[gk][4]++}h.ev.push(e);
  const L5=[0,1].map(i=>Math.max(0,5-n[i])),done=k<9?pk[0]>pk[1]+L5[1]||pk[1]>pk[0]+L5[0]:n[0]===n[1]&&pk[0]!==pk[1]||n[0]>=5&&n[1]>=5&&(pk[0]>pk[1]+(n[1]<n[0]?1:0)&&n[0]===n[1]);if(done&&pk[0]!==pk[1])break}
 h.pk=pk;h.ev.push({k:'end',c:60,s:[...h.score],pk:[...pk]})}
const footVal=b=>b[0]*5+b[1]*3+b[4]*1.35+b[6]*.7+b[3]*.5-b[7]*.3-b[8]*.6-b[5]*.35;
// ---- Estado de la partida (lo usa el anfitrión) ----
const other=t=>1-t;
const ownOf=(s,t)=>[...(s.caps?[30+t]:[]),...s.picks.filter(p=>p.by===t).map(p=>p.i)];
const spOf=(s,i)=>z.species[s.pool[i]];
const megaOn=h=>(h.from?.mega||[]).filter(Boolean);
const mid=()=>Math.random().toString(36).slice(2,9);
const modeOf=s=>SP[s.opts.mode]?s.opts.mode:'battle',TOTAL={battle:24,hoops:16,foot:20};
function init(s){const m=modeOf(s),P=SP[m],own=[0,1].map(t=>ownOf(s,t)),H={},energy={},box={};for(const i of own.flat()){H[i]=P.rate(spOf(s,i));energy[i]=100;box[i]=P.empty()}
 const tac=[0,1].map(()=>m==='foot'?{o:'bal',d:'med',f:'2-3-1',rot:true}:{o:'bal',d:'ind',rot:true});
 s.hoops={id:mid(),q:0,line:own.map((o,t)=>P.best(o,H,s.caps?{...energy,[30+t]:220}:energy,tac[t])),tac,energy,box,score:[0,0],qs:[],ev:[],from:null,mega:[null,null],sel:[null,null],...m==='foot'&&{clk:0,live:false,speed:1,skip:[0,0],pk:null,next:null}}}
const okMega=(s,t,m)=>m&&Number.isInteger(m.i)&&ownOf(s,t).includes(m.i)&&megasOf(s.pool[m.i],s.opts).includes(m.id);
function setTeam(s,t,{line,tac,mega}){const h=s.hoops,P=SP[modeOf(s)],own=ownOf(s,t);if(Array.isArray(line)&&line.length===P.n&&new Set(line).size===P.n&&line.every(i=>own.includes(i)))h.line[t]=[...line];
 if(tac&&Object.hasOwn(P.OFF,tac.o)&&Object.hasOwn(P.DEF,tac.d))h.tac[t]={o:tac.o,d:tac.d,rot:tac.rot!==false,...P.FORM&&{f:Object.hasOwn(P.FORM,tac.f)?tac.f:h.tac[t].f}};
 if(P.id==='hoops'&&mega!==undefined){h.sel||=[null,null];h.mega||=[null,null];h.sel[t]=!h.mega[t]&&okMega(s,t,mega)?{i:mega.i,id:mega.id}:null}}
function play(s,rnd){const h=s.hoops,own=[0,1].map(t=>ownOf(s,t)),H={},types={};if(modeOf(s)==='foot')return footPlay(s,rnd);h.mega||=[null,null];h.sel||=[null,null];
 const mg=[0,1].map(t=>{const m=h.sel[t];if(!m||h.mega[t]||!h.line[t].includes(m.i))return null;h.mega[t]={...m,q:h.q};return{...m}});h.sel=[null,null];
 for(const i of own.flat()){const m=mg.find(m=>m&&m.i===i),v=m?z.species[m.id]:spOf(s,i);H[i]=hoops(v);types[i]=v.t}
 h.from={line:h.line.map(l=>[...l]),score:[...h.score],tac:h.tac.map(t=>({...t})),mega:mg};
 const r=simQuarter({H,types,chart:z.typechart,line:h.line,own,tac:h.tac,energy:h.energy,box:h.box,score:h.score,q:h.q,rnd,keep:mg.filter(Boolean).map(m=>m.i)});
 h.qs.push([r.score[0]-h.score[0],r.score[1]-h.score[1]]);h.score=r.score;h.ev=r.ev;h.q++;
 return h.q>=4&&h.score[0]!==h.score[1]}
const winner=s=>{const h=s.hoops,a=h.score[0]===h.score[1]&&h.pk?h.pk:h.score;return a[0]>a[1]?0:1};
const viewFor=(s,t)=>{const h=s.hoops;return h&&{id:h.id||s.pool.join(),q:h.q,line:h.line[t],tac:h.tac[t],energy:Object.fromEntries(Object.entries(h.energy).map(([k,v])=>[k,Math.round(v)])),box:h.box,score:h.score,qs:h.qs,ev:h.ev,from:h.from&&{line:h.from.line,score:h.from.score,mega:h.from.mega||[null,null],form:h.from.form},mega:h.mega||[null,null],sel:h.sel?.[t]||null,...h.clk!==undefined&&{live:h.live,speed:h.speed,skip:h.skip,pk:h.pk}}};
// otra partida con los mismos equipos, en el modo que sea
function again(s,mode){s.opts={...s.opts,mode};if(s.caps){s.caps=s.caps.map(baseId);s.pool[30]=s.caps[0];s.pool[31]=s.caps[1]}
 Object.assign(s,{hoops:null,finalPicks:[],build:[null,null],finalSets:[null,null],ready:[false,false],score:[0,0],results:[],battles:[],winner:null,vote:null})}
const baseId=id=>{const v=z.species[id];if(!v?.mega)return id;return v.from&&z.species[v.from]?v.from:v.b};

// ---- Interfaz ----
const h=(t,p,...c)=>{const{key,...r}=p||{};return K(t,{...r,children:c.length>1?c:c[0]},key)};
const sfx={swish:su(()=>iu({type:'highpass',from:2200,to:6500,gain:.16,attack:.01,length:.26})),rim:su(()=>iu({from:900,to:620,q:9,gain:.35,attack:.004,length:.16})),dunk:su(()=>{au(.6);iu({type:'highpass',from:1800,to:5200,gain:.18,attack:.01,length:.3})}),block:su(()=>au(.5)),steal:su(()=>iu({from:500,to:1800,q:2,gain:.16,attack:.01,length:.16})),buzz:su(()=>{iu({from:330,to:320,q:22,gain:1,attack:.01,length:.9});iu({from:660,to:640,q:22,gain:.6,attack:.01,length:.9})}),crowd:su(()=>iu({from:700,to:1150,q:.6,gain:.12,attack:.25,length:1.6}))};
Object.assign(sfx,{whoosh:su(()=>iu({from:260,to:1900,q:.9,gain:.3,attack:.14,length:.36})),boom:su(()=>{au(1);iu({type:'lowpass',from:900,to:120,gain:.5,attack:.01,length:.5})}),glass:su(()=>{for(let i=0;i<7;i++)iu({type:'highpass',from:3600+i*500,to:7000,gain:.2,attack:.002,length:.12+i*.03,delay:i*.035})}),photo:su(()=>{iu({type:'highpass',from:5000,to:3000,gain:.3,attack:.002,length:.05});iu({type:'highpass',from:4000,to:2500,gain:.25,attack:.002,length:.07,delay:.09})}),pop:su(()=>iu({from:900,to:2400,q:6,gain:.4,attack:.004,length:.12})),beat:su(()=>{au(.45);iu({type:'highpass',from:6000,to:8000,gain:.08,attack:.002,length:.05,delay:.2})})});
// ---- escenas: qué momentos las merecen y con quién
Object.assign(sfx,{kick:su(()=>{au(.7);iu({type:'highpass',from:1500,to:3000,gain:.14,attack:.002,length:.07})}),net:su(()=>{iu({type:'highpass',from:2600,to:5200,gain:.26,attack:.01,length:.34});iu({from:500,to:900,q:.6,gain:.3,attack:.12,length:1.8})}),whistle:su(()=>{for(const d of[0,.16])iu({from:2500,to:2620,q:26,gain:1,attack:.01,length:d?.42:.12,delay:d})})});
const TIT={d:['¡MATAZO!','¡QUÉ MATE!','¡PA DENTRO!'],t:['¡TRIPLAZO!','¡BOMBAZO!','¡DESDE LEJOS!'],b:['¡TAPONAZO!','¡AQUÍ NO!','¡FUERA!'],s:['¡ROBO!','¡ES MÍA!','¡SE LA QUITA!']};
function plan(ev,start,q,score){const out=new Map(),hs=(i,s)=>{const x=Math.sin(i*91.7+s*17.3+score[0]*3.1+score[1]*7.7)*9999;return x-Math.floor(x)},cand=[];let prev=start,win=-1;const w=score[0]>score[1]?0:1;
 if(q>=4&&score[0]!==score[1])for(let i=ev.length-1;i>=0;i--){const e=ev[i],b=i?ev[i-1].s:start;if(e.k==='shot'&&e.m&&e.t===w&&b[w]<=b[1-w]&&e.s[w]>e.s[1-w]){win=i;break}}
 ev.forEach((e,i)=>{const b=i?ev[i-1].s:start,d0=b[0]-b[1],d1=e.s[0]-e.s[1],late=q>=4&&e.c<=60&&Math.abs(d1)<=5;let g=null,sc=0,x={};
  if(e.k==='stl'){g='s';sc=1.75}else if(e.k==='shot'&&e.b!==undefined){g='b';sc=2.1}else if(e.k==='shot'&&e.m&&e.z==='3'){g='t';sc=1.7}else if(e.k==='shot'&&e.m&&e.z==='r'&&e.dk){g='d';sc=1.75}
  if(e.k==='shot'&&e.m&&e.hot>=3&&(e.hot===3||e.hot===5))cand.push({i,g:'c',sc:3.6,after:true,title:`¡${e.hot} SEGUIDAS!`});
  if(!g&&i!==win)return;if(e.m){if(d0&&Math.sign(d0)!==Math.sign(d1)&&d1)sc+=1.3;else if(!d1)sc+=.8;if(e.fb)sc+=.7;if(e.a!==undefined&&g==='d')sc+=.4}if(late)sc+=2.2;
  if(e.m&&e.c===0&&(e.z==='3'||q>=4&&Math.abs(d1)<=3||hs(i,4)<.2)){sc+=6;x.buzzer=true;x.title='¡SOBRE LA BOCINA!'}
  if(i===win&&ev.length-i<9){g=g||(e.z==='r'?'d':'t');sc+=7;x.title=x.buzzer?'¡GANA SOBRE LA BOCINA!':'¡CANASTA GANADORA!';x.big=true}
  if(g)cand.push({i,g,sc:sc+hs(i,1)*1.1,...x})});
 const N=q>=4?6:4,gs={},who={};for(const c of cand.sort((a,b)=>b.sc-a.sc)){const e=ev[c.i],m=c.g==='b'?e.b:c.g==='s'?e.d:e.p,sp=c.sc>5.5;if(!sp){if(out.size>=N||(gs[c.g]||0)>=2||(who[m]||0)>=2)continue;if([...out.keys()].some(k=>Math.abs(k-c.i)<3))continue}else if(out.has(c.i))continue;gs[c.g]=(gs[c.g]||0)+1;who[m]=(who[m]||0)+1;c.title||=TIT[c.g][Math.floor(hs(c.i,2)*3)];out.set(c.i,c)}
 // escena al azar, sin repetir la última de ese tipo
 const was={};for(const i of[...out.keys()].sort((a,b)=>a-b)){const c=out.get(i),l=Object.keys(cine.A).filter(k=>cine.A[k].g===c.g&&cine.A[k].sp!=='f'&&k!==was[c.g]&&(k!=='alley'||ev[i].a!==undefined));c.id=was[c.g]=l[Math.floor(hs(i,q+9)*l.length)]}return out}
const pics=new Map(),getImg=url=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=url});
const pic=(kind,id)=>ps(kind,id).then(()=>{const x=fs(kind,id);if(!x)throw Error('sin imagen');return getImg(x)}).then(cine.prep);
function look2(v){let c=pics.get(v.sp);if(c)return c;if(pics.size>60)pics.delete(pics.keys().next().value);c={big:null,small:null};const b=v.sp.split('-')[0],hid=ds('home',v.sp)?v.sp:!v.ev&&ds('home',b)?b:null;c.s=(hid?pic('home',hid):(v.ev?chip(v.sp).then(getImg):getImg(FC(v.sp))).then(cine.prep)).then(p=>c.small=p).catch(()=>{});c.b=v.art&&ds('drawing',v.art)?pic('drawing',v.art).then(p=>c.big=p).catch(()=>{}):Promise.resolve();pics.set(v.sp,c);return c}
const preload=async l=>{for(const v of l){const c=look2(v);await c.b}};
const nap=ms=>new Promise(r=>setTimeout(r,ms));
async function castOf(v,own,ms=900){const c=look2(v);await Promise.race([c.b,nap(ms)]);if(!c.big&&!c.small)await Promise.race([c.s,nap(1500)]);const p=c.big||c.small;return p?cine.actor(p,v,own):null}
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const Basket=()=>h('svg',{class:'hc-basket',viewBox:'0 0 120 110','aria-hidden':'true',style:{left:'50%',top:`${RIM[1]}%`}},h('path',{d:'M57 60h6v50h-6z',fill:'#3b3b47'}),h('rect',{x:14,y:4,width:92,height:60,rx:4,fill:'#fff',stroke:'#17171f','stroke-width':4}),h('rect',{x:42,y:28,width:36,height:26,fill:'none',stroke:'#d9365d','stroke-width':4}),h('path',{class:'net',d:'M42 60l6 26h24l6-26M50 60l4 26M60 60v26M70 60l-4 26M45 72h30',fill:'none',stroke:'#c9c9d6','stroke-width':2.5}),h('ellipse',{cx:60,cy:60,rx:20,ry:5,fill:'none',stroke:'#f0672a','stroke-width':5}));
const SPOT=[[0,9.7],[5.3,7],[-5.3,7],[3.5,3.6],[-3,2.9]];
const shotAt=e=>{const a=(-78+e.g*26)*Math.PI/180,r=e.z==='3'?7.25:e.z==='m'?4.3:1.5;return[clamp(Math.sin(a)*r,-7.1,7.1),Math.max(.7,HOOP[1]+Math.cos(a)*r)]};
const nameOf=(view,i)=>{const n=z.species[view.pool[i]]?.n||'';return i>29&&view.pool[30]===view.pool[31]?`${n} de ${view.names[i-30]}`:n};

function Scoreboard({view,sc,q,clock,qs}){return h('header',{class:'hb'},h('div',{class:'side p0'},h(J,{id:view.faces[0]}),h('span',null,view.names[0]),h('b',null,sc[0])),h('div',{class:'mid'},h('strong',null,clock===null?'Descanso':mmss(clock)),h('small',null,q)),h('div',{class:'side p1'},h('b',null,sc[1]),h('span',null,view.names[1]),h(J,{id:view.faces[1],flip:true})),qs)}

function Play({view,hv,onDone}){const ev=hv.ev,from=hv.from,all=view.picks.map(p=>p.i),byT=Object.fromEntries(view.picks.map(p=>[p.i,p.by])),mgs=(from.mega||[]).filter(Boolean),spi=i=>{const m=mgs.find(m=>m.i===i);return z.species[m?m.id:view.pool[i]]},n=i=>mgs.some(m=>m.i===i)?spi(i).n:nameOf(view,i);
 const cvF=L(null),[st,setSt]=F(()=>({sc:from.score,clock:hv.q>4?300:600,log:[],pop:null,side:ev[0]?.t??0,on:from.line,hold:null})),[speed,setSpeed]=F(R.get('hspeed')||1),[films,setFilms]=F(R.get('hfilms')!==0),cv=L(null),fon=L(films),els=L({}),ball=L(null),stage=L(null),ctl=L({}),sp=L(speed);sp.current=speed;fon.current=films;
 I(()=>{let dead=false,skip=false;const c=ctl.current;c.skip=()=>{skip=true;c.stop?.();c.wake?.()};
  const wait=ms=>skip||dead?Promise.resolve():new Promise(r=>{const id=setTimeout(r,ms/sp.current);c.wake=()=>{clearTimeout(id);r()}});
  const cur={sc:from.score,clock:hv.q>4?300:600,log:[],pop:null,side:0,on:from.line.map(l=>[...l]),hold:null};const push=p=>{Object.assign(cur,p);dead||setSt({...cur})};
  const pos={};const put=(i,x,y,ms=430)=>{pos[i]=[x,y];const el=els.current[i];if(!el)return;el.style.transitionDuration=`${ms/sp.current}ms`;el.style.left=`${px(x,y)}%`;el.style.top=`${py(y)}%`;el.style.zIndex=Math.round(10+y*10);el.style.setProperty('--k',kk(y).toFixed(3))};
  let bp=[50,80];const hand=i=>{const[x,y]=pos[i]||[0,9];return[px(x,y)+2.4,py(y)-6]};
  const fly=(to,ms,arcH=0)=>{const b=ball.current;if(!b)return wait(ms);const f=bp;bp=to;const d=Math.max(1,ms/sp.current);if(skip||dead){b.style.left=to[0]+'%';b.style.top=to[1]+'%';return Promise.resolve()}const N=arcH?12:1;b.animate(Array.from({length:N+1},(_,i)=>{const t=i/N;return{left:`${f[0]+(to[0]-f[0])*t}%`,top:`${f[1]+(to[1]-f[1])*t-arcH*4*t*(1-t)}%`,transform:`translate(-50%,-50%) rotate(${t*300}deg)`}}),{duration:d,easing:arcH?'linear':'ease-out',fill:'forwards'});b.style.left=to[0]+'%';b.style.top=to[1]+'%';return wait(ms)};
  const jit=(a,b)=>((a*37+b*91)%17)/17-.5;
  const form=(o,i)=>{const d=1-o;cur.on[o].forEach((p,s)=>{const[x,y]=SPOT[s];put(p,clamp(x+jit(i,s)*2.2,-6.8,6.8),clamp(y+jit(s+3,i)*1.8,1.4,12))});cur.on[d].forEach((p,s)=>{const m=pos[cur.on[o][s]];put(p,m[0]*.68+jit(i,s+7)*.7,HOOP[1]+(m[1]-HOOP[1])*.66)})};
  const pop=(txt,t,big)=>push({pop:{txt,t,big,k:Math.random()}});
  const vOf=spi,own=i=>view.names[byT[i]],scenes=plan(ev,from.score,hv.q,hv.score);
  const film=async(id,o,force,full)=>{const cx=full?cvF.current:cv.current;if(skip||dead||!fon.current||!cx||(sp.current>=4&&!force)||!o.a)return false;const box=cx.parentNode;box.classList.add('on');push({pop:null});const f=cine.run(cx,id,o,{speed:full?1:sp.current>=4?1.8:sp.current>=2?1.45:1,cue:k=>sfx[k]?.(),still:calm()});c.stop=f.stop;const w0=c.wake;c.wake=()=>{f.stop();w0?.()};await f.done;c.stop=null;c.wake=null;box.classList.remove('on');return true};
  const scene=async(s,e,dm)=>{const g=s.g,m=g==='b'?e.b:g==='s'?e.d:e.p,v=vOf(m);const id=s.id;const vb=g==='b'||g==='s'?e.p:dm,need=cine.A[id].need;if(need==='b'&&vb===undefined)return false;const[a,b,w]=await Promise.all([castOf(v,own(m)),need==='b'?castOf(vOf(vb),own(vb)):null,need==='w'?castOf(vOf(e.a),own(e.a)):null]);if(dead||skip)return false;const X=n(m);
   const sub=g==='c'?`${X} está en llamas`:g==='b'?`${X} tapona a ${n(vb)}`:g==='s'?`${X} se la quita a ${n(vb)}`:id==='alley'?`${n(e.a)} la pone y ${X} la machaca`:id==='poster'?`${X}, por encima de ${n(vb)}`:e.a!==undefined?`${X}, a pase de ${n(e.a)}`:X;const title=id==='alley'&&!s.buzzer&&!s.big?'¡ALLEY-OOP!':s.title;
   if(sp.current<=1)fu(`${title[0]}${title.slice(1).toLowerCase()} ${sub}.`,{rate:1.2});return film(id,{a,b,w,side:byT[m],title,sub,buzzer:s.buzzer},s.buzzer||s.big)};
  const star=(l,k)=>[...l].sort((a,b)=>k(b)-k(a))[0];
  (async()=>{await new Promise(r=>setTimeout(r,60));let last=null;
   {const need=new Set();if(hv.q===1)for(const l of from.line)need.add(star(l,i=>hoops(vOf(i)).ovr-(i>29?200:0)));for(const[i,s]of scenes){const e=ev[i];need.add(s.g==='b'?e.b:s.g==='s'?e.d:e.p);if(e.a!==undefined)need.add(e.a);if(s.g==='b'||s.g==='s')need.add(e.p)}preload([...need].map(vOf))}
   if(hv.q===1){const[A,B]=from.line.map(l=>star(l,i=>hoops(vOf(i)).ovr-(i>29?200:0))),[a,b]=await Promise.all([castOf(vOf(A),own(A),2200),castOf(vOf(B),own(B),2200)]);if(a&&b){fu(`${own(A)} contra ${own(B)}. ¡Empieza el partido!`,{rate:1.1});await film('duelo',{a,b,side:0,title:'',sub:''},true)}}
   for(const m of mgs){const t=byT[m.i],[a,w]=await Promise.all([castOf(z.species[view.pool[m.i]],view.names[t],1500),castOf(z.species[m.id],view.names[t],1500)]);if(a&&w&&!dead){sp.current<=2&&fu(`${z.species[view.pool[m.i]].n} megaevoluciona. ¡${z.species[m.id].n}!`,{rate:1.1});await film('mega',{a,w,side:t,title:'¡MEGAEVOLUCIÓN!',sub:z.species[m.id].n},true)}}
   for(let i=0;i<ev.length&&!dead;i++){const e=ev[i],lines=say(e,n,i),add=()=>{cur.log=[...cur.log,{t:e.t,x:lines.join(' '),c:e.c,s:e.s,n:e.n}]};
    if(e.k==='sub'){cur.on=cur.on.map((l,t)=>t===e.t?l.map(p=>p===e.d?e.p:p):l);add();const p0=pos[e.d]||[0,9];put(e.p,p0[0],p0[1],0);push({clock:e.c});await wait(260);continue}
    if(e.k==='end'){add();push({clock:0,pop:{txt:hv.q>=4&&e.s[0]!==e.s[1]?'¡Final!':'Fin del cuarto',t:2,big:1,k:i},sc:e.s});sfx.buzz();await wait(1500);break}
    const o=e.t;if(!e.pb||last!==o){push({side:o,pop:null});form(o,i);last=o;const hd=e.k==='shot'?(e.a??(e.p===cur.on[o][0]?cur.on[o][1]:cur.on[o][0])):e.p;push({hold:hd,clock:e.c});await wait(60);await fly(hand(hd),340)}else push({clock:e.c});
    if(e.k!=='shot'){if(e.d!==undefined){const m=pos[e.p];put(e.d,m[0]+(m[0]>0?-1.5:1.5),m[1]-.2,220);await wait(200);sfx.steal();push({hold:e.d});pop('¡Robo!',1-o);add();const sc=scenes.get(i);if(sc)await scene(sc,e);await fly(hand(e.d),240);await wait(420)}else{pop('Pérdida',2);add();await fly([bp[0]>50?99:1,bp[1]+6],300,3);await wait(320)}continue}
    const at=shotAt(e);put(e.p,at[0],at[1],e.fb?300:360);const dm=cur.on[1-o][cur.on[o].indexOf(e.p)];if(dm!==undefined)put(dm,at[0]*.8,Math.max(.8,HOOP[1]+(at[1]-HOOP[1])*.72),420);await wait(180);push({hold:e.p});await fly(hand(e.p),240);await wait(110);
    const sc=scenes.get(i),seen=sc&&!sc.after?await scene(sc,e,dm):false;if(seen){bp=[RIM[0],RIM[1]]}const el=els.current[e.p];el?.classList.remove('jump');void el?.offsetWidth;el?.style.setProperty('--jt',`${(e.z==='r'?620:560)/sp.current}ms`);if(!skip&&!seen)el?.classList.add('jump');push({hold:null});
    if(seen&&e.b!==undefined){pop('¡Tapón!',1-o,1)}
    else if(seen);
    else if(e.b!==undefined){const m=pos[e.b];put(e.b,at[0]*.9,Math.max(.8,at[1]-.4),200);await fly([(bp[0]+RIM[0])/2,(bp[1]+RIM[1])/2],190,2);sfx.block();pop('¡Tapón!',1-o,1);sp.current<=1&&!skip&&fu(`¡Tapón de ${n(e.b)}!`,{rate:1.2})}
    else if(!e.m&&e.f){await fly([RIM[0]+3,RIM[1]-1],300,8);sfx.rim();pop('Falta',2);await wait(320)}
    else{await fly([RIM[0],RIM[1]],e.z==='3'?620:e.z==='m'?500:300,e.z==='3'?17:e.z==='m'?12:5);if(e.m){e.dk?sfx.dunk():sfx.swish();e.z==='3'&&sfx.crowd()}else sfx.rim()}
    if(e.m){pop(e.z==='3'?'+3':e.dk?'¡Mate! +2':'+2',o,e.z==='3'||e.dk);stage.current?.classList.remove('hit');void stage.current?.offsetWidth;stage.current?.classList.add('hit');if(sp.current<=1&&!skip&&!seen&&(e.z==='3'||e.dk))fu(e.z==='3'?`¡Triple de ${n(e.p)}!`:`¡Mate de ${n(e.p)}!`,{rate:1.25});await fly([RIM[0],RIM[1]+9],170)}
    if(e.f&&!skip){for(const x of e.f){await wait(e.m?220:120);x==='x'?sfx.swish():sfx.rim()}pop(e.f.split('').map(x=>x==='x'?'●':'○').join(' ')+' libres',o)}
    add();push({sc:e.s});if(sc?.after){await wait(260);await scene(sc,e)}if(e.r!==undefined){const m=pos[e.r]||[0,3];put(e.r,clamp(m[0]*.5,-3,3),clamp(m[1]*.5+1,1.8,5),260);push({hold:e.r});await fly(hand(e.r),330,6)}await wait(e.m?430:300)}
   if(dead)return;push({sc:hv.score,clock:0});if(view.phase==='end'){skip=false;await finale(view,hv,film,()=>dead)}await new Promise(r=>setTimeout(r,skip?250:700));dead||onDone()})();
  return()=>{dead=true;c.stop?.();c.wake?.()}},[]);
 const list=L(null);I(()=>{list.current&&(list.current.scrollTop=0)},[st.log.length]);
 return h('main',{class:'hoop playing'},h('section',{class:'hc-wrap'},h(Scoreboard,{view,sc:st.sc,q:qn(hv.q-1),clock:st.clock}),h('div',{class:'hc-stage',ref:stage},h('div',{class:'hc-crowd',style:{backgroundImage:`url(${G('bg/estadio')})`}}),h(CourtArt,{side:st.side}),h(Basket,null),
   ...all.map(i=>{const on=st.on[byT[i]].includes(i),v=spi(i);return h('div',{key:i,ref:e=>{els.current[i]=e},class:`hp p${byT[i]} ${v.mega?'meg':''} ${on?'':'off'} ${st.hold===i?'has':''}`,style:{left:'50%',top:'110%','--h':(.86+.3*clamp(Math.log((v.hw?.[0]||1)/.3)/Math.log(20),0,1)).toFixed(2)}},h('i',{class:'disc'}),h('span',{class:'jumper'},h(q,{sp:v.sp,alt:v.n})),st.hold===i&&h('em',null,v.n))}),
   h('i',{class:'ball',ref:ball,style:{left:'50%',top:'80%'}}),st.pop&&h('p',{key:st.pop.k,class:`hc-pop p${st.pop.t} ${st.pop.big?'big':''}`},st.pop.txt),h('div',{class:'hc-cine',onClick:()=>ctl.current.stop?.()},h('canvas',{ref:cv,'aria-hidden':'true'}),h('button',{class:'ghost'},'Saltar escena'))),
  h('div',{class:'hc-ctl'},h('span',null,'Velocidad'),...[1,2,4].map(s=>h('button',{key:s,class:'ghost',"aria-pressed":speed===s,onClick:()=>{setSpeed(s);R.set('hspeed',s)}},`×${s}`)),h('button',{class:'ghost',"aria-pressed":films,onClick:()=>{R.set('hfilms',films?0:1);setFilms(!films);films&&ctl.current.stop?.()}},films?'Escenas: sí':'Escenas: no'),h('button',{class:'ghost',onClick:()=>ctl.current.skip?.()},'Saltar cuarto'))),
  h(Full,{cv:cvF,stop:()=>ctl.current.stop?.()}),h('aside',{class:'hc-feed'},h('h2',null,'Jugada a jugada'),h('ol',{ref:list},...[...st.log].reverse().map((l,i)=>h('li',{key:st.log.length-i,class:`p${l.t??2}`},h('time',null,mmss(l.c)),h('span',null,l.x),l.n?h('b',null,`${l.s[0]}-${l.s[1]}`):null)))))}

// final común a los dos deportes: campeones y MVP
const valOf=(view,b)=>view.opts.mode==='foot'?footVal(b):mvpVal(b);
// primeras fases de líneas de dos o tres: las únicas que pueden ser ROOKIE (id, o id>evolución final)
const ROOK=new Map(`scyther>scizor misdreavus>mismagius girafarig>farigiraf dunsparce>dudunsparce qwilfishhisui>overqwil stantler>wyrdeer duraludon>archaludon corsolagalar>cursola typenull>silvally gligar>gliscor bulbasaur charmander squirtle caterpie weedle pidgey rattata rattataalola spearow ekans sandshrew sandshrewalola nidoranf nidoranm vulpix vulpixalola zubat oddish paras venonat diglett diglettalola meowth meowthalola meowthgalar psyduck mankey growlithe growlithehisui poliwag abra machop bellsprout tentacool geodude geodudealola ponyta ponytagalar slowpoke slowpokegalar magnemite farfetchdgalar doduo seel grimer grimeralola shellder gastly onix drowzee krabby voltorb voltorbhisui exeggcute cubone lickitung koffing rhyhorn tangela horsea goldeen staryu magikarp eevee porygon omanyte kabuto dratini chikorita cyndaquil totodile sentret hoothoot ledyba spinarak chinchou pichu cleffa igglybuff togepi natu mareep hoppip aipom sunkern yanma wooper wooperpaldea murkrow pineco snubbull sneasel sneaselhisui teddiursa slugma swinub remoraid houndour phanpy tyrogue smoochum elekid magby larvitar treecko torchic mudkip poochyena zigzagoon zigzagoongalar wurmple lotad seedot taillow wingull ralts surskit shroomish slakoth nincada whismur makuhita azurill nosepass skitty aron meditite electrike gulpin carvanha wailmer numel spoink trapinch cacnea swablu barboach corphish baltoy lileep anorith feebas shuppet duskull wynaut snorunt spheal clamperl bagon beldum turtwig chimchar piplup starly bidoof kricketot shinx budew cranidos shieldon burmy combee buizel cherubi shellos drifloon buneary glameow chingling stunky bronzor bonsly mimejr happiny gible munchlax riolu hippopotas skorupi croagunk finneon mantyke snover snivy tepig oshawott patrat lillipup purrloin pansage pansear panpour munna pidove blitzle roggenrola woobat drilbur timburr tympole sewaddle venipede cottonee petilil sandile darumaka darumakagalar dwebble scraggy yamask yamaskgalar tirtouga archen trubbish zorua zoruahisui minccino gothita solosis ducklett vanillite deerling karrablast foongus frillish joltik ferroseed klink tynamo elgyem litwick axew cubchoo shelmet mienfoo golett pawniard rufflet vullaby deino larvesta chespin fennekin froakie bunnelby fletchling scatterbug litleo flabebe skiddo pancham espurr honedge spritzee swirlix inkay binacle skrelp clauncher helioptile tyrunt amaura goomy phantump pumpkaboo bergmite noibat rowlet litten popplio pikipek yungoos grubbin crabrawler cutiefly rockruff mareanie mudbray dewpider fomantis morelull salandit stufful bounsweet wimpod sandygast jangmoo cosmog poipole grookey scorbunny sobble skwovet rookidee blipbug nickit gossifleur wooloo chewtle yamper rolycoly applin silicobra arrokuda toxel sizzlipede clobbopus sinistea hatenna impidimp milcery snom cufant dreepy kubfu sprigatito fuecoco quaxly lechonk tarountula nymble pawmi tandemaus fidough smoliv nacli charcadet tadbulb wattrel maschiff shroodle bramblin toedscool capsakid rellor flittle tinkatink wiglett finizen varoom glimmet greavard cetoddle frigibax gimmighoul poltchageist`.split(' ').map(x=>x.split('>'))),novato=id=>ROOK.has(id)?ROOK.get(id)||z.species[id]?.ev||true:null;
const PREMIO={rookie:['ROOKIE',n=>`El rookie es… ¡${n}!`],submvp:['SUBMVP',n=>`Segundo puesto. El sub MVP es… ¡${n}!`],mvp:['MVP',(n,q)=>`Y el MVP ${q} es… ¡${n}!`]};
const orden=(view,hv)=>{const f=view.opts.mode==='foot',s=p=>valOf(view,hv.box[p.i])+(p.by===view.winner?f?2.5:9:0);return[...view.picks].sort((a,b)=>s(b)-s(a))};
const premiosOf=(view,hv)=>{const o=orden(view,hv);return[['rookie',o.find(p=>novato(view.pool[p.i])&&valOf(view,hv.box[p.i])>0)],['submvp',o[1]],['mvp',o[0]]].filter(x=>x[1])};
const crece=(id,own)=>{const e=novato(id);return typeof e==='string'&&z.species[e]?castOf(z.species[e],own,1800):null},pie=(tipo,own)=>`Equipo de ${own}`+(tipo==='rookie'?', y aún le queda crecer':'');
const NUM=(n,a,b)=>[n,n===1?a:b],statsOf=(view,b)=>(view.opts.mode==='foot'?[[b[0]*5,NUM(b[0],'GOL','GOLES')],[b[1]*3,NUM(b[1],'ASISTENCIA','ASISTENCIAS')],[b[4]*1.4,NUM(b[4],'PARADA','PARADAS')],[b[6]*.9,NUM(b[6],'ROBO','ROBOS')],[b[3]*.8,NUM(b[3],'TIRO A PUERTA','TIROS A PUERTA')],[b[2]*.1,NUM(b[2],'TIRO','TIROS')]]:[[b[0]+20,NUM(b[0],'PUNTO','PUNTOS')],[b[1]*1.1+.5,NUM(b[1],'REBOTE','REBOTES')],[b[2]*1.4+.4,NUM(b[2],'ASISTENCIA','ASISTENCIAS')],[b[3]*2,NUM(b[3],'ROBO','ROBOS')],[b[4]*1.8,NUM(b[4],'TAPÓN','TAPONES')]]).filter(x=>x[0]>0&&x[1][0]>0).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]).concat([[clamp(view.opts.mode==='foot'?6+footVal(b)*.28:5+mvpVal(b)*.1,5,10).toFixed(1).replace('.',',').replace('10,0','10'),'NOTA']]);
const Full=({cv,stop})=>h('div',{class:'hc-cine full',onClick:stop},h('canvas',{ref:cv,'aria-hidden':'true'}),h('button',{class:'ghost'},'Saltar'));
async function premioFilm(view,hv,film,dead,[tipo,m]){const id=view.pool[m.i],v=z.species[id],own=view.names[m.by],[a,b]=await Promise.all([castOf(v,own,2500),tipo==='rookie'?crece(id,own):null]);if(!a||dead())return;const t=setTimeout(()=>dead()||fu(PREMIO[tipo][1](v.n,'del partido'),{rate:.95}),500);await film(tipo,{a,b,side:m.by,title:'',sub:pie(tipo,own),stats:statsOf(view,hv.box[m.i]),foot:view.opts.mode==='foot'},true,true);clearTimeout(t)}
async function premiosFilm(view,hv,film,dead){for(const p of premiosOf(view,hv)){if(dead())return;await premioFilm(view,hv,film,dead,p)}}
const SinRookie=()=>h('p',{class:'sinrook'},'Sin ROOKIE: no ha destacado ningún Pokémon de primera fase.');
// tarjeta de un premio en la pantalla final (también la usan los combates)
const Premio=({tipo,v,own,stats,again})=>h('div',{class:`mvp de-${tipo}`},h('strong',{class:'gold'},PREMIO[tipo][0]),h(q,{sp:v.sp}),h('div',null,h('small',null,`Equipo de ${own}`),h('h3',null,v.n),h('p',null,stats.map(([n,l])=>l==='NOTA'?`nota ${n}`:`${n} ${l==='K.O.'?l:l.toLowerCase()}`).join(', ')),h('button',{class:'ghost',onClick:again},tipo==='mvp'?'Ver la animación otra vez':'Verla otra vez')));
async function finale(view,hv,film,dead){const w=view.winner,vo=i=>z.species[view.pool[i]],own=view.names[w],l=view.picks.filter(p=>p.by===w).map(p=>p.i).sort((a,b)=>valOf(view,hv.box[b])-valOf(view,hv.box[a])),a=await castOf(vo(l[0]),own,1500),team=(await Promise.all(l.slice(1,5).map(i=>castOf(vo(i),own,500)))).filter(Boolean);if(a&&!dead()){fu(`¡${own} gana el partido!`);await film('campeon',{a,team,side:w,title:'¡CAMPEONES!',sub:`El equipo de ${own}`,foot:view.opts.mode==='foot'},true)}if(!dead())await premiosFilm(view,hv,film,dead)}

const Bars=({c,big})=>h('ul',{class:`hbars ${big?'big':''}`},...c.st.map((x,i)=>h('li',{key:i,class:x===Math.max(...c.st)?'mx':''},h('b',null,x),h('i',{style:{height:`${clamp((x-25)/74)*100}%`}}),h('span',null,c.lab[i]))));
const COLS={hoops:[['','PTS','REB','AST','ROB','TAP','TC','T3','TL'],b=>[b[0],b[1],b[2],b[3],b[4],`${b[6]}/${b[7]}`,`${b[8]}/${b[9]}`,`${b[10]}/${b[11]}`]],foot:[['','GOL','AST','TIR','PAR','ROB','FAL','AM'],b=>[b[0],b[1],`${b[3]}/${b[2]}`,b[4],b[6],b[7],b[8]]]};
const BoxTable=({view,hv,t})=>{const[hd,f]=COLS[view.opts.mode],rows=view.picks.filter(p=>p.by===t).map(p=>p.i).sort((a,b)=>view.opts.mode==='foot'?footVal(hv.box[b])-footVal(hv.box[a]):hv.box[b][0]-hv.box[a][0]);return h('div',{class:`hbox p${t}`},h('h3',null,view.names[t]),h('div',{class:'scroll'},h('table',null,h('thead',null,h('tr',null,...hd.map((x,i)=>h('th',{key:i},x)))),h('tbody',null,...rows.map(i=>{const v=z.species[view.pool[i]];return h('tr',{key:i},h('th',null,h('div',null,h(q,{sp:v.sp}),h('span',{title:v.n},v.n))),...f(hv.box[i]).map((x,k)=>h('td',{key:k},x)))})))))};
const Partials=({hv,view})=>hv.qs.length>0&&h('table',{class:'hq'},h('tbody',null,...[0,1].map(t=>h('tr',{key:t,class:`p${t}`},h('th',null,view.names[t]),...hv.qs.map((x,i)=>h('td',{key:i},hv.pk&&i===2?`(${x[t]})`:x[t])),h('td',{class:'tot'},hv.score[t])))));

function Coach({room,view,hv}){const me=view.you,P=SP[view.opts.mode],ft=P.id==='foot',pens=ft&&hv.q===2,mine=view.picks.filter(p=>p.by===me).map(p=>p.i),[mega,setMega]=F(hv.sel),spi=i=>z.species[mega?.i===i&&line.includes(i)?mega.id:view.pool[i]],C=i=>P.rate(spi(i)),[line,setLine]=F(hv.line),[tac,setTac]=F(hv.tac),[sel,setSel]=F(null),[look,setLook]=F(hv.line[0]),ready=view.ready[me],first=L(true);
 const send=r=>room.act({k:'hoop',line,tac,mega:mega&&line.includes(mega.i)?mega:null,ready:r});
 I(()=>{if(first.current){first.current=false;return}if(ready)return;const t=setTimeout(()=>send(false),450);return()=>clearTimeout(t)},[line,tac,mega]);
 const bench=mine.filter(i=>!line.includes(i));
 const tap=i=>{setLook(i);if(ready)return;if(sel===null||sel===i){setSel(sel===i?null:i);return}const a=line.indexOf(sel),b=line.indexOf(i);if(a<0&&b<0){setSel(i);return}const l=[...line];if(a>=0)l[a]=i;if(b>=0)l[b]=sel;setLine(l);setSel(null)};
 const card=(i,s)=>{const v=spi(i),c=C(i),fit=s===null?null:P.fit(c,s,tac),en=Math.round(hv.energy[i]);return h('button',{key:i,class:`hcard ${sel===i?'sel':''} ${look===i?'look':''}`,"data-t":v.t[0],onClick:()=>tap(i),"aria-pressed":sel===i},s!==null&&h('strong',{class:'slot'},P.slot(s,tac)),i>29&&h('i',{class:'capt',title:'Capitán'},'C'),h(q,{sp:v.sp}),h('b',{class:'nm'},!v.mega&&megasOf(view.pool[i],view.opts).length>0&&h(mark,null),v.n),h('span',{class:'meta'},h('em',null,c.pn),h('strong',{class:s!==null&&fit<c.ovr-4?'bad':''},fit??c.ovr)),h('span',{class:`en ${en<50?'low':''}`,title:`Energía: ${en} %`},h('i',{style:{width:`${en}%`}})))};
 const megs=mine.flatMap(i=>megasOf(view.pool[i],view.opts).map(id=>({i,id}))),used=hv.mega[me],lv=mine.includes(look)?spi(look):z.species[view.pool[look]],lc=P.rate(lv),foe=view.picks.filter(p=>p.by===1-me).map(p=>p.i).sort((a,b)=>C(b).ovr-C(a).ovr);
 const radio=(k,opts,title)=>h('fieldset',{disabled:ready},h('legend',null,title),h('div',{class:'tacs'},...Object.entries(opts).map(([id,[n,d]])=>h('label',{key:id,class:tac[k]===id?'on':''},h('input',{type:'radio',name:`tac-${k}`,id:`tac-${k}-${id}`,checked:tac[k]===id,onChange:()=>setTac({...tac,[k]:id})}),h('b',null,n),h('small',null,d)))));
 const lead=hv.score[me]-hv.score[1-me];
 const head=ft?hv.q===0?'Prepara tu equipo':pens?`¡Empate a ${hv.score[0]}! Hay penaltis`:`${hv.score[0]} a ${hv.score[1]} al descanso`:hv.q===0?'Prepara tu quinteto':hv.q>=4?'¡Empate! Hay prórroga':`${hv.score[0]} a ${hv.score[1]} tras ${hv.q===1?'el primer cuarto':hv.q===2?'la primera parte':'el tercer cuarto'}`;
 return h('main',{class:`hoop coach p${me}`},h('header',{class:'cabe'},h('div',null,h('h1',null,head),h('p',null,ready?`Esperando a ${view.names[1-me]}…`:hv.q===0?'Toca a uno y luego a otro para cambiarlos de sitio. Elige cómo jugar y dale a listo.':pens?'Tiran primero los que mejor tiro tienen. Mira a quién pones de portero.':lead>0?`Ganas de ${lead}. Mira quién está cansado antes de seguir.`:lead<0?`Pierdes de ${-lead}. Cambia la táctica o a los que juegan.`:'Vais empatados.')),h('button',{class:'main',onClick:()=>send(!ready)},ready?'Seguir editando':hv.q===0?'¡A jugar!':pens?'¡A los penaltis!':'¡Listo!')),
  h('section',{class:'panel five'},h('div',{class:'hd'},h('h2',null,ft?'Titulares':'Quinteto'),h('button',{class:'ghost',disabled:ready,onClick:()=>{const H={};mine.forEach(i=>H[i]=C(i));setLine(P.best(mine,H,hv.energy,tac));setSel(null)}},'Elegir los mejores')),h('div',{class:`cards on ${ft?'seven':''}`},...line.map((i,s)=>card(i,s))),h('h2',null,'Banquillo'),h('div',{class:`cards ${ft?'seven':''}`},...bench.map(i=>card(i,null))),
   h('div',{class:'ficha'},h('div',{class:'who'},h(q,{sp:lv.sp}),h('div',null,h('h3',null,lv.n),h(_c,{list:lv.t,small:true}),h('p',null,h('b',null,lc.tr[0]),': ',lc.tr[1],'.'),h('p',{class:'dim'},`${lc.pn}, media ${lc.ovr}. Resistencia ${lc.res}.`))),h(Bars,{c:lc,big:true}))),
  h('section',{class:'panel tac'},!pens&&megs.length>0&&h('div',{class:'megs'},h('h2',null,h(mark,null),'Megaevolución'),h('p',{class:'dim'},ft?used?used.done?`Ya la has usado con ${z.species[used.id].n}.`:`${z.species[used.id].n} sigue en mega cuando empiece la segunda parte.`:'Se activa en directo: verás el botón MEGA durante el partido. Dura 15 minutos y solo hay una por partido.':used?`Ya la has usado con ${z.species[used.id].n}.`:'Una por partido, y dura solo el cuarto que viene. Tiene que estar en el quinteto.'),!used&&h('ul',null,...megs.map(m=>{const v=z.species[m.id],on=mega?.id===m.id&&mega.i===m.i,ok=line.includes(m.i);return h('li',{key:m.id+m.i},ft?h('span',{class:'mg'},h(q,{sp:v.sp}),h('b',null,v.n)):h('button',{class:`mg ${on?'on':''}`,'aria-pressed':on,disabled:ready||!ok,title:ok?'':'Está en el banquillo',onClick:()=>{setMega(on?null:m);setLook(m.i)}},h(q,{sp:v.sp}),h('b',null,v.n),h('small',null,ok?`Media ${P.rate(v).ovr}`:'En el banquillo')))}))),
   ft&&!pens&&h('fieldset',{disabled:ready},h('legend',null,'Dibujo'),h('div',{class:'tacs dib'},...Object.entries(FFORM).map(([id,[n,d]])=>h('label',{key:id,class:tac.f===id?'on':''},h('input',{type:'radio',name:'tac-f',id:`tac-f-${id}`,checked:tac.f===id,onChange:()=>{const H={};line.forEach(i=>H[i]=C(i));setTac({...tac,f:id});setLine(bestSeven(line,H,hv.energy,id));setSel(null)}}),h('b',null,n),h('small',null,d))))),
   !pens&&radio('o',P.OFF,'En ataque'),!pens&&radio('d',P.DEF,'En defensa'),!pens&&h('label',{class:'check'},h('input',{type:'checkbox',id:'tac-rot',disabled:ready,checked:tac.rot,onChange:()=>setTac({...tac,rot:!tac.rot})}),ft?'Cambiar solo a los cansados a mitad de cada parte':'Cambiar solo a los cansados a mitad de cuarto'),h('div',{class:'foe'},h('h2',null,`Plantilla de ${view.names[1-me]}`),h('ul',null,...foe.map(i=>{const v=z.species[view.pool[i]],c=P.rate(v);return h('li',{key:i},h('button',{class:look===i?'on':'',onClick:()=>setLook(i)},h(q,{sp:v.sp,alt:v.n}),h('small',null,c.pn),h('b',null,c.ovr)))})))),
  hv.q>0&&h('section',{class:'panel stats'},h(Partials,{hv,view}),h('div',{class:'two'},h(BoxTable,{view,hv,t:0}),h(BoxTable,{view,hv,t:1}))))}

const MODES=[['battle','Combate'],['hoops','Baloncesto'],['foot','Fútbol 7'],['subasta','Subasta'],['torre','Torre']];
function Next({room,view}){const me=view.you,foe=view.names[1-me],v=view.vote||[null,null],mine=v[me],his=v[1-me],[same,setSame]=F(mine?mine.endsWith('1'):false),lab=x=>{const[m,s]=x.split('|');return`${MODES.find(y=>y[0]===m)[1]} ${/subasta|torre/.test(m)?'desde cero':s==='1'?'con los mismos equipos':'con draft nuevo'}`},vote=x=>{const[m,s]=(x||'').split('|');room.act({k:'next',mode:x?m:null,same:s==='1'})};
 return h('div',{class:'nextg'},h('h3',null,'¿A qué jugáis ahora?'),his&&his!==mine&&h('div',{class:'offer'},h('p',null,h('b',null,foe),` quiere: ${lab(his)}.`),h('button',{class:'main',onClick:()=>vote(his)},'Aceptar')),
  h('div',{class:'seg'},...[[false,'Draft nuevo'],[true,'Mismos equipos']].map(([s,n])=>h('button',{key:n,type:'button','aria-pressed':same===s,disabled:s&&!view.picks?.length,onClick:()=>{setSame(s);mine&&!/subasta|torre/.test(mine)&&vote(`${mine.split('|')[0]}|${+s}`)}},n))),
  h('div',{class:'mods'},...MODES.map(([m,n])=>{const x=`${m}|${/subasta|torre/.test(m)?0:+same}`;return h('button',{key:m,type:'button',class:mine===x?'on':'','aria-pressed':mine===x,onClick:()=>vote(mine===x?null:x)},n)})),
  h('p',{class:'hint'},mine?`Has elegido ${lab(mine)}. Empieza cuando ${foe} elija lo mismo.`:same?'Seguís con los Pokémon que tenéis; si el modo pide más, elegís los que falten.':'Capitán, moneda y mesa nuevas. El marcador de partidas sigue.'))}
function Final({room,view,hv}){const me=view.you,ft=view.opts.mode==='foot',won=view.winner===me,P3=premiosOf(view,hv).reverse(),cv=L(null),stop=L(null);
 I(()=>{rs('win');return()=>stop.current?.()},[]);
 const again=p=>{stop.current?.();let dead=false;premioFilm(view,hv,async(id,o)=>{const box=cv.current?.parentNode;if(!box)return;box.classList.add('on');const f=cine.run(cv.current,id,o,{cue:k=>sfx[k]?.(),still:calm()});stop.current=()=>{dead=true;f.stop()};await f.done;box.classList.remove('on')},()=>dead,p)};
 return h('main',{class:'hoop final'},h('section',{class:`result p${view.winner}`},h('h2',null,won?'¡Has ganado el partido!':`${view.names[view.winner]} gana el partido`),h('div',{class:'podium-r'},h(J,{id:view.faces[me],cls:`p${me} ${won?'up':''}`}),h('p',{class:'score'},h('b',null,hv.score[me]),h('span',null,'a'),h('b',null,hv.score[1-me])),h(J,{id:view.faces[1-me],cls:`p${1-me} ${won?'':'up'}`,flip:true})),hv.pk&&h('p',{class:'pks'},`${hv.pk[me]} a ${hv.pk[1-me]} en los penaltis`),
   h('div',{class:`premios n${P3.length}`},...P3.map(p=>h(Premio,{key:p[0],tipo:p[0],v:z.species[view.pool[p[1].i]],own:view.names[p[1].by],stats:statsOf(view,hv.box[p[1].i]),again:()=>again(p)})),P3.length<3&&view.opts.nfe&&h(SinRookie,null)),view.games[0]+view.games[1]>1&&h('p',null,`Partidas ganadas: ${view.names[0]} ${view.games[0]}, ${view.names[1]} ${view.games[1]}`),h(Next,{room,view})),
  h('section',{class:'panel stats'},h(Partials,{hv,view}),h('div',{class:'two'},h(BoxTable,{view,hv,t:0}),h(BoxTable,{view,hv,t:1}))),h(Full,{cv,stop:()=>stop.current?.()}))}

function Screen({room,view:vw}){const view=vw.caps?{...vw,picks:[{i:30,by:0},{i:31,by:1},...vw.picks]}:vw,hv=view.hoops,key=`hoop:${room.code}:${room.role}`,[seen,setSeen]=F(()=>{const s=R.get(key);return s&&s.id===hv.id?s.q:hv.q>1?hv.q-(hv.live?1:0):0}),ft=view.opts.mode==='foot';
 const done=q=>{setSeen(q);R.set(key,{id:hv.id,q})};
 I(()=>{seen<hv.q||rs(hv.q>=(ft?1:3)?'final':'battle')},[seen]);I(()=>{hv.q===0&&fu(ft?'Prepara tu equipo.':'Prepara tu quinteto.')},[]);
 if(hv.q>seen&&hv.from)return h(ft?FPlay:Play,{key:`p${hv.q}`,room,view,hv,onDone:()=>done(hv.q)});
 return view.phase==='end'?h(Final,{room,view,hv}):h(Coach,{key:`c${hv.q}`,room,view,hv})}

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
// ---- elección de capitán ----
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),BLAB=['PS','Atq','Def','AtE','DfE','Vel'],sum=v=>v.s.reduce((a,b)=>a+b,0);
const lists={};function every(mode){if(lists[mode])return lists[mode];const g=new Map();for(const[id,v]of Object.entries(z.species)){if(v.mega)continue;const k=`${v.num}|${v.s}|${v.mega||''}`;g.has(k)||g.set(k,[]);g.get(k).push(id)}return lists[mode]=[...g.values()].map(ids=>{const v=z.species[ids[0]];return{ids,v,val:SP[mode]?SP[mode].rate(v).ovr:sum(v),fine:SP[mode]?SP[mode].raw(v).slice(0,6).reduce((a,b)=>a+b,0):0,keys:ids.map(i=>{const s=z.species[i];return norm(`${s.n} ${s.en} ${s.t.map(t=>z.types[t]).join(' ')} ${s.num}`)})}})}
const Ico=({v,s=80,raw})=>{const b=homeIx(v.sp)??(v.nfe?undefined:homeIx(v.sp.split('-')[0]));if(b===undefined&&v.ev&&!raw){const a=TC[v.t[0]],c=TC[v.t[1]||v.t[0]];return h('span',{class:'pre',style:{width:`${s*.9}px`,height:`${s*.9}px`,margin:`${s*.05}px`,background:`linear-gradient(135deg,${a} 50%,${c} 50%)`}},h(Ico,{v:{sp:v.ev,t:v.t},s:s*.74,raw:true}),h('small',null,String(v.num).padStart(3,'0')))}if(b===undefined)return h('img',{class:'ico',src:FC(v.sp),alt:'',width:s,height:s,loading:'lazy'});const k=b%144;return h('i',{class:'ico',style:{width:`${s}px`,height:`${s}px`,backgroundImage:`url(${as(`h${Math.floor(b/144)}.webp`)})`,backgroundSize:`${12*s}px auto`,backgroundPosition:`-${k%12*s}px -${Math.floor(k/12)*s}px`}})};
const permite=(mode,o)=>{const l=every(mode);if(!o||mode!=='battle')return l;return l.map(x=>{const j=x.ids.map((_,j)=>j).filter(j=>ok6(x.ids[j],o));return j.length===x.ids.length?x:j.length?{...x,ids:j.map(i=>x.ids[i]),keys:j.map(i=>x.keys[i]),v:z.species[x.ids[j[0]]]}:null}).filter(Boolean)};
function Captain({room,view}){const me=view.you,mode=view.opts.mode,P=SP[mode],ball=!!P,todos=every(mode),pr=L(null),all=pr.current??=permite(mode,view.opts),ok=id=>id&&capOk(id,mode,view.opts),[sel,setSel]=F(()=>{const c=view.caps?.[me]||baseId(R.get('cap'));return ok(c)?c:null}),[f,setF]=F({q:'',g:'',t:'',p:'',o:'best'}),[lim,setLim]=F(60),end=L(null),ready=view.ready[me],foe=view.names[1-me],set=x=>{setF({...f,...x});setLim(60)};
 I(()=>{fu('Elige a tu capitán.')},[]);
 const words=norm(f.q).split(/\s+/).filter(Boolean),hit=(x,j)=>words.every(w=>x.keys[j].includes(w))&&(!f.t||z.species[x.ids[j]].t.includes(f.t)),first=x=>words.length&&x.keys[0].startsWith(words.join(' ')+' ')?0:1,list=all.filter(x=>x.ids.some((_,j)=>hit(x,j))&&(!f.g||x.v.g===+f.g)&&(!f.p||!ball||P.rate(x.v).pos===+f.p)).sort((a,b)=>first(a)-first(b)||(f.o==='best'?b.val-a.val||b.fine-a.fine||a.v.num-b.v.num:a.v.num-b.v.num));
 I(()=>{const e=end.current;if(!e)return;const o=new IntersectionObserver(x=>{x[0].isIntersecting&&setLim(l=>l+60)},{rootMargin:'500px'});o.observe(e);return()=>o.disconnect()},[list.length,lim]);
 const v=sel&&z.species[sel],c=v&&ball&&P.rate(v),mgl=v?megasOf(sel,view.opts):[],grp=sel&&all.find(x=>x.ids.includes(sel)),formOf=x=>x.ids[Math.max(0,x.ids.findIndex((_,j)=>hit(x,j)))];
 const S=(id,label,k,opts)=>h('label',null,h('span',null,label),h('select',{id,value:f[k],onChange:e=>set({[k]:e.currentTarget.value})},...opts.map(([a,b])=>h('option',{key:a,value:a},b))));
 const go=r=>{sel&&R.set('cap',sel);room.act({k:'captain',id:sel,ready:r})};
 return h('main',{class:`hoop caps p${me}`},h('header',{class:'cabe'},h('div',null,h('h1',null,'Elige a tu capitán'),h('p',null,ready?`Esperando a ${foe}…`:view.ready[1-me]?`${foe} ya ha elegido. Te toca.`:`${all.length===todos.length?'Vale cualquiera, legendarios incluidos.':`Las reglas permiten ${all.length} de ${todos.length}.`} ${foe} no ve a quién eliges hasta que estéis los dos.`))),
  h('section',{class:'panel who2'},v?h('div',{class:'cv'},h('div',{class:'art'},h(big,{s:v,key:v.sp})),h('div',{class:'inf'},h('h2',null,v.n),h(_c,{list:v.t}),ball?h('p',null,h('b',null,`${c.pn}, media ${c.ovr}. `),c.tr[0],': ',c.tr[1],'.'):h('p',null,`Suma ${sum(v)} en total. `,v.a.map(a=>z.abilities[a]?.n).filter(Boolean).slice(0,3).join(', ')),mgl.length>0&&h('p',{class:'megaline'},h(mark,null),h('span',null,mode==='hoops'?'Puede megaevolucionar durante un cuarto':mode==='foot'?'Puede megaevolucionar 15 minutos':'Puede megaevolucionar')),grp.ids.length>1&&h('label',{class:'form'},h('span',null,'Forma'),h('select',{id:'cap-form',disabled:ready,value:sel,onChange:e=>setSel(e.currentTarget.value)},...grp.ids.map(i=>h('option',{key:i,value:i},z.species[i].n))))),
    h('ul',{class:'hbars'},...(ball?c.st:v.s).map((x,i,a)=>h('li',{key:i,class:x===Math.max(...a)?'mx':''},h('b',null,x),h('i',{style:{height:`${clamp(ball?(x-25)/74:x/170)*100}%`}}),h('span',null,(ball?c.lab:BLAB)[i]))))):h('p',{class:'dim'},'Toca a uno de la lista para ver sus stats.'),
   h('button',{class:'main',disabled:!sel,onClick:()=>go(!ready)},ready?'Cambiar de capitán':v?`Elegir a ${v.n}`:'Elige a uno')),
  h('section',{class:'panel all'},h('div',{class:'filt'},h('input',{id:'cap-q',type:'search',placeholder:'Buscar por nombre, tipo o número','aria-label':'Buscar',value:f.q,onInput:e=>set({q:e.currentTarget.value})}),S('cap-o','Orden','o',[['best','Mejores'],['num','Pokédex']]),S('cap-g','Generación','g',[['','Todas'],...[1,2,3,4,5,6,7,8,9].map(x=>[x,`${x}.ª`])]),ball&&S('cap-p','Puesto','p',[['','Todos'],...(P?.POS||[]).map((x,i)=>[i,x[1]])]),h('button',{class:'ghost',disabled:ready||!list.length,onClick:()=>setSel(formOf(list[Math.floor(Math.random()*list.length)]))},'Al azar'),h('div',{class:'tf6',role:'group','aria-label':'Tipo'},...Object.entries(z.types).map(([k,n])=>h('button',{key:k,type:'button','aria-pressed':f.t===k,'aria-label':n,title:n,onClick:()=>set({t:f.t===k?'':k})},h('i',{class:'ti6','data-t':k}))))),
   h('p',{class:'dim'},list.length?`${list.length} Pokémon`:'Ninguno con ese nombre o esos filtros.'),
   h('ul',{class:'cgrid'},...list.slice(0,lim).map(x=>{const id=formOf(x),w=z.species[id];return h('li',{key:x.ids[0]},h('button',{class:x.ids.includes(sel)?'sel':'',"aria-pressed":x.ids.includes(sel),disabled:ready,onClick:()=>setSel(id)},h(Ico,{v:w}),h('b',null,megasOf(id,view.opts).length>0&&h(mark,null),w.n),h('span',null,ball?`${P.POS[P.rate(w).pos][0]} `:'',h('strong',null,x.val))))})),lim<list.length&&h('div',{ref:end,class:'more'})))}
function Reveal({view,onDone}){const cv=L(null),stop=L(null);I(()=>{let dead=false;(async()=>{const[A,B]=view.caps.map(i=>z.species[i]),[a,b]=await Promise.all([castOf(A,view.names[0],2600),castOf(B,view.names[1],2600)]);if(dead)return;if(a&&b&&cv.current){fu(`${view.names[0]} elige a ${A.n}. ${view.names[1]}, a ${B.n}.`,{rate:1.15});const r=cine.run(cv.current,'duelo',{a,b,side:0,title:'',sub:''},{cue:k=>sfx[k]?.(),still:calm()});stop.current=r.stop;await r.done}dead||onDone()})();return()=>{dead=true;stop.current?.()}},[]);
 return h('main',{class:'hoop reveal'},h('h1',null,'Los capitanes'),h('div',{class:'screen',onClick:()=>stop.current?.()},h('canvas',{ref:cv}),h('p',null,'Y los capitanes son…')))}
const anyCap=(mode,rnd,o)=>{const l=permite(mode,o);return l[Math.floor(rnd()*l.length)].ids[0]},capOk=(id,mode,o)=>typeof id==='string'&&Object.hasOwn(z.species,id)&&!z.species[id].mega&&(!o||mode!=='battle'||ok6(id,o));
const SP={hoops:{id:'hoops',n:5,rate:hoops,raw:rawHoops,POS,OFF,DEF,empty:emptyBox,best:(o,H,e)=>bestLine(o,H,e),fit:(c,s)=>Math.round(c.ovr*slotEff(c,s)),slot:s=>POS[s][1]},foot:{id:'foot',n:7,rate:foot,raw:rawFoot,POS:FPOS,OFF:FOFF,DEF:FDEF,FORM:FFORM,empty:emptyFoot,best:(o,H,e,t)=>bestSeven(o,H,e,t?.f),fit:(c,s,t)=>roleOvr(c,FFORM[t.f][2][s]),slot:(s,t)=>FPOS[FFORM[t.f][2][s]][1]}};
// la misma animación del MVP, para los combates
const mvpShow=async({tipo='mvp',id,v,side,own,stats,vivo=()=>true})=>{const[a,b]=await Promise.all([castOf(v,own,3500),tipo==='rookie'?crece(id,own):null]);if(!a||!vivo())return;document.querySelector('.mvp6')?.remove();const d=document.createElement('div');d.className='hc-cine full on mvp6';d.innerHTML='<canvas></canvas><button type="button" class="ghost">Saltar</button>';document.body.append(d);const t=setTimeout(()=>d.isConnected&&fu(PREMIO[tipo][1](v.n,'de la partida'),{rate:.95}),500),f=cine.run(d.querySelector('canvas'),tipo,{a,b,side,title:'',sub:pie(tipo,own),stats,foot:'duelo'},{cue:k=>sfx[k]?.(),still:calm()});d.querySelector('button').onclick=e=>{e.stopPropagation();f.stop()};d.onclick=()=>f.stop();await f.done;clearTimeout(t);d.remove()};
return{mvpShow,novato,Premio,SinRookie,SP,TOTAL,Next,Captain,Reveal,anyCap,capOk,Screen,init,setTeam,play,live,winner,again,viewFor,ovr:(id,m)=>SP[m].rate(z.species[id]).ovr,baseOf:i=>z.species[i].b};
}
