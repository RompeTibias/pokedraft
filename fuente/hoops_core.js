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
