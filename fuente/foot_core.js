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
