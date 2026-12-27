// ---- compás: cada ataque tiene sus propios tiempos (en milésimas de verdad), y todo el 3D, la cámara y los Pokémon los siguen
const deB=(K,b)=>{for(let i=1;i<K.length;i++)if(b<=K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*(b-K[i-1][0])/(K[i][0]-K[i-1][0]);const u=K[K.length-1];return u[1]+b-u[0]},deR=(K,r)=>{for(let i=1;i<K.length;i++)if(r<=K[i][1])return K[i-1][0]+(K[i][0]-K[i-1][0])*(r-K[i-1][1])/(K[i][1]-K[i-1][1]);const u=K[K.length-1];return u[0]+r-u[1]};
Object.assign(Capa.prototype,{compas(L,v){const K=[[0,0]];for(const[b,r]of L){const u=K[K.length-1];if(b>u[0]+.5)K.push([b,Math.max(r,u[1]+1)])}if(K.length<2)return;this.cps={K,t:0,b:0,v,fin:K[K.length-1][1]};this.ritmo=K[1][0]/K[1][1];this.arranca()}});
export const dura6=(st,b)=>{const c=CAPAS.get(st);return c?.cps?Math.round(deB(c.cps.K,b)):b};
// golpes juntos cuentan como uno
const latidos=M=>{const L=[];for(const d of M.map(x=>x.d).sort((a,b)=>a-b))if(!L.length||d-L[L.length-1]>38)L.push(d);return L.length?L:[420]};
// de los tiempos de la coreografía a los del ataque. b0 y r0: dónde empieza este tramo
const tramo=(L,M,fin,R,b0=0,r0=0,a=R.a)=>{const m=M[0],vi=Math.min((m-b0)*.45,150),rv=Math.min(R.v??cl(vi*.9,60,150),a*.7);L.push([m-vi,r0+a-rv],[m,r0+a]);let r=r0+a;const S=[];for(let i=1;i<M.length;i++)S.push(R.g[i-1]??(R.g.length?Math.min(M[i]-M[i-1],R.g[R.g.length-1]*.62**(i-R.g.length)):M[i]-M[i-1]));const su=S.reduce((x,y)=>x+y,0),es=su>1150?1150/su:1;for(let i=1;i<M.length;i++){r+=Math.max(24,S[i-1]*es);L.push([M[i],r])}const u=M[M.length-1];r+=40;L.push([u+40,r]);r+=R.p;L.push([u+45,r]);r+=Math.min(R.c,Math.max(560,4300-r));L.push([Math.max(fin,u+120),r]);return r};
// ---- gestos de quien ataca y reacciones de quien recibe
let GES={};
const rota=(t,d,dur,f,v)=>{const x=t.pic,c=t.el&&capa(t.el.closest('.stage'));x&&c&&c.dom(x,(t.length||0)+d,dur,k=>{x.style.rotate=f(k).toFixed(1)+'deg'},()=>{x.style.rotate=''},v)};
const lado6=t=>t.behindx?(t.behindx(10)>t.x?-1:1):1;
const GESTO={
 retro:(t,n,i)=>t.anim({x:t.behindx?.(20)??t.x,time:i*.6},'decel').anim({x:n.x,y:n.y,z:n.behind(-22),time:i*.4},'accel'),
 zigzag:(t,n,i)=>{const p=(u,y,z)=>({x:mz(t.x,n.x,u),y:mz(t.y,n.y,u)+y,z:mz(t.z,n.z,u)+z});t.anim({...p(.25,22,0),time:i*.28}).anim({...p(.5,-16,0),time:i*.24}).anim({...p(.75,18,0),time:i*.24}).anim({x:n.x,y:n.y,z:n.behind(-22),time:i*.24},'accel')},
 salto:(t,n,i)=>t.anim({x:mz(t.x,n.x,.5),y:Math.max(t.y,n.y)+46,z:mz(t.z,n.z,.5),time:i*.55},'decel').anim({x:n.x,y:n.y+4,z:n.behind(-22),time:i*.45},'accel'),
 picado:(t,n,i)=>{const u={x:n.x,y:n.y+130,z:n.behind(-20),opacity:.3};t.anim({y:t.y+130,opacity:.3,time:i*.42},'accel').anim({...u,time:1}).anim({...u,time:i*.2}).anim({x:n.x,y:n.y+4,z:n.behind(-20),time:i*.38},'accel')},
 sombra:(t,n,i)=>{const u={x:n.behindx?.(-26)??n.x,y:n.y,z:n.behind(-24)};t.anim({opacity:0,scale:.9,time:i*.4}).anim({...u,opacity:0,time:1}).anim({...u,opacity:0,time:i*.25}).anim({...u,time:i*.18}).anim({x:n.x,y:n.y,z:n.behind(-22),time:i*.17},'accel')},
 rodea:(t,n,i)=>t.anim({x:mz(t.x,n.x,.6),y:t.y+16,z:n.behind(-40),time:i*.45},'accel').anim({x:n.behindx?.(46)??n.x,y:n.y+8,z:n.behind(20),time:i*.3}).anim({x:n.x,y:n.y,z:n.behind(4),time:i*.25},'accel'),
 baja:(t,n,i)=>t.anim({y:t.y-8,yscale:.78,xscale:1.08,time:i*.35},'decel').anim({x:n.x,y:n.y-10,z:n.behind(-22),time:i*.65},'accel'),
 rodar:(t,n,i,v)=>{rota(t,0,i+330,k=>lado6(t)*1080*k,v);t.anim({x:n.x,y:n.y-4,z:n.behind(-22),time:i},'accel')},
 gira:(t,n,i,v)=>{rota(t,i*.35,i*.65+120,k=>lado6(t)*360*sal(k),v);t.anim({y:t.y+10,time:i*.35},'decel').anim({x:n.x,y:n.y,z:n.behind(-22),time:i*.65},'accel')},
 gancho:(t,n,i,v)=>{rota(t,0,i+260,k=>-lado6(t)*24*Math.sin(Math.PI*k),v);t.anim({x:mz(t.x,n.x,.8),y:n.y-18,z:n.behind(-22),time:i*.75},'accel').anim({x:n.x,y:n.y+16,z:n.behind(-22),time:i*.25})},
 cabeza:(t,n,i,v)=>{rota(t,0,i+200,k=>lado6(t)*(k<.5?-14*sal(k*2):-14+44*sal((k-.5)*2.4))*(1-sv(.8,1,k)),v);t.anim({x:t.behindx?.(12)??t.x,time:i*.4},'decel').anim({x:n.x,y:n.y,z:n.behind(-22),time:i*.6},'accel')},
 temblon:(t,n,i)=>{for(let j=0;j<3;j++)t.anim({x:t.x+(j%2?-4:4),time:i*.15});t.anim({x:n.x,y:n.y,z:n.behind(-22),time:i*.55},'accel')},
 rayo:(t,n,i)=>t.anim({time:i*.7,xscale:1.04,yscale:.96}).anim({x:n.x,y:n.y,z:n.behind(-22),xscale:1.25,yscale:.86,opacity:.55,time:i*.3}),
 martillo:(t,n,i,v)=>{rota(t,0,i+280,k=>lado6(t)*(k<.6?-34*sal(k/.6):-34+80*sal((k-.6)/.18))*(1-sv(.82,1,k)),v);t.anim({x:mz(t.x,n.x,.7),y:n.y+34,z:n.behind(-22),time:i*.7},'decel').anim({x:n.x,y:n.y+2,z:n.behind(-22),time:i*.3},'accel')}};
// quien ataca de lejos también se mueve a su manera
const DISPARO={cule:(t)=>t.anim({x:t.behindx?.(6)??t.x,time:180}).anim({time:60}).anim({x:t.behindx?.(26)??t.x,y:t.y+4,time:70}).anim({time:420}),alza:t=>t.anim({y:t.y+22,time:260},'decel').anim({y:t.y+25,time:300}).anim({time:260},'accel'),planta:t=>t.anim({y:t.y-5,yscale:.88,xscale:1.06,time:220}).anim({y:t.y,yscale:1.08,xscale:.97,time:90}).anim({time:420}),vibra:t=>{for(let j=0;j<6;j++)t.anim({x:t.x+(j%2?-3:3),time:48});t.anim({time:260})},voltea:(t,v)=>{rota(t,60,420,k=>lado6(t)*360*sal(k),v);t.anim({y:t.y+14,time:200},'decel').anim({time:240},'accel')},latiga:(t,v)=>{rota(t,0,460,k=>lado6(t)*18*Math.sin(TAU*k),v);t.anim({x:t.behindx?.(8)??t.x,time:180}).anim({x:t.behindx?.(-14)??t.x,time:90}).anim({time:240})},infla:t=>t.anim({scale:1.14,time:320},'decel').anim({scale:.95,time:80}).anim({time:260}),quieto:t=>t.anim({time:500})};
const REACC={
 vuela:(n,f,v)=>{rota(n,0,560,k=>-lado6(n)*30*Math.sin(Math.PI*k),v);n.anim({x:n.behindx?.(16*f)??n.x,y:n.y+44*f,time:190},'decel').anim({x:n.behindx?.(10*f)??n.x,y:n.y,time:230},'accel').anim({y:n.y+7,time:70}).anim({time:110})},
 aplas:(n,f)=>n.anim({y:n.y-9*f,yscale:.60,xscale:1.22,time:60}).anim({time:160}).anim({yscale:1.10,xscale:.94,y:n.y+4,time:110}).anim({time:150}),
 trompo:(n,f,v)=>{rota(n,0,520,k=>-lado6(n)*360*sal(k),v);n.anim({x:n.behindx?.(18*f)??n.x,y:n.y+12,time:200},'decel').anim({time:320})},
 sacude:(n,f)=>{for(let i=0;i<8;i++)n.anim({x:n.x+(i%2?-1:1)*9*f*(1-i/9),time:42});n.anim({time:80})},
 lejos:(n,f)=>n.anim({x:n.behindx?.(40*f)??n.x,y:n.y+6,time:130},'decel').anim({x:n.behindx?.(36*f)??n.x,y:n.y,time:260}).anim({time:300},'swing'),
 hunde:(n,f)=>n.anim({y:n.y-16*f,yscale:.86,time:90}).anim({y:n.y-14*f,time:240}).anim({time:260}),
 hiela:(n,f)=>{n.anim({time:260});for(let i=0;i<5;i++)n.anim({x:n.x+(i%2?-3:3),time:40});n.anim({time:120})},
 dobla:(n,f,v)=>{rota(n,0,430,k=>lado6(n)*22*Math.sin(Math.PI*k**.6),v);n.anim({x:n.behindx?.(9*f)??n.x,yscale:.9,time:110}).anim({time:300})},
 cae:(n,f,v)=>{rota(n,0,760,k=>-lado6(n)*46*sv(0,.2,k)*(1-sv(.72,1,k)),v);n.anim({x:n.behindx?.(14*f)??n.x,y:n.y-8,time:150},'accel').anim({x:n.behindx?.(14*f)??n.x,y:n.y-8,time:330}).anim({time:260})},
 eleva:(n,f)=>n.anim({y:n.y+30*f,time:260},'decel').anim({y:n.y+34*f,x:n.x+3,time:120}).anim({y:n.y+31*f,x:n.x-3,time:120}).anim({x:n.x,y:n.y,time:150},'accel').anim({y:n.y-3,time:60}).anim({time:90})};
// ---- sellos: detalles que distinguen un ataque de otro. Antes (en quien ataca), en el golpe (en quien recibe) y después
const anilloT=(c,C,R,g,N,Q,m,o,cz)=>c.malla(m.t==='fuego'?'lla':'haz',tubo(Array.from({length:37},(_,i)=>{const a=i/36*TAU;return vm(vm(C,N,Math.cos(a)*R),Q,Math.sin(a)*R)}),()=>g,6),m.t==='fuego'?{cerr:1,P:m.P,vel:[1.4,0],til:[1.2,1],op:o.op??1,cal:.45}:haz(m,{nuc:1.3,vet:.3,...o}),cz);
const ejes=T=>{const N=U3(X3(T,Math.abs(T[1])>.9?[1,0,0]:[0,1,0]));return[N,X3(N,T)]},pt6=m=>m.part||(m.t==='agua'?m.emi?[1]:[18,2]:m.t==='fuego'?[1,0]:[0,6]);
const emi6=(c,id,m,o)=>c.emi({forma:id,P:m.P,r:FORMA[id].r.map(x=>x*(o.R||1)*(o.g||1)),gira:FORMA[id].gira,vida:FORMA[id].vida,...o});
const S6={
 // antes, sobre quien ataca (d = momento del golpe)
 abs:(c,m,A,d,v,z)=>{for(const id of pt6(m).slice(0,1))emi6(c,id===7||id===17?2:id,m,{v,p:A.P,e:A.r*3.2*z,n:170*z,at:A.P,ven:d*.7,vida:[Math.min(300,d*.5),Math.min(520,d*.8)],R:A.r,en:.2,fin:.85});c.mas({v,dur:d,f:k=>c.luz(A.P,A.r*(.6+1.6*k*k)*z,m.P[1],.7*k,0,A.d)})},
 aro:(c,m,A,d,v,z)=>c.mas({v,dur:Math.max(260,d),f:k=>{const R=A.r*(2.6-1.9*ent(k))*z;c.suelo(A.F,R,R,3,{co:m.P[2],k:.85,op:.9*sv(0,.2,k),sm:.2},A.d);c.suelo(A.F,A.r*1.6,A.r*1.6,0,{co:m.P[1],op:.8*k},A.d)}}),
 aur:(c,m,A,d,v,z)=>aura(c,A,m,{v,dur:d+140,fuerte:z>=1}),
 orb:(c,m,A,d,v,z)=>c.mas({v,dur:d,f:(k,s)=>{for(let i=0;i<5;i++){const a=i/5*TAU+s*9*(1+k),R=A.r*(1.5-.9*ent(k))*z,p=[A.P[0]+Math.cos(a)*R,A.P[1]+Math.sin(a*1.5+i)*A.r*.35,A.P[2]+Math.sin(a)*R*.8];c.bola(p,A.r*.11*z*(1+k),m.orb===8?8:5,m.P[1],{s:i*.2+s*.3});c.luz(p,A.r*.55*z,m.P[1],.8)}}}),
 dest:(c,m,A,d,v,z)=>c.mas({d:Math.max(0,d-210),v,dur:240,f:k=>{const p=vs(A.P,[0,A.h*.22,A.r*.5]),q=Math.sin(Math.PI*k);c.luz(p,A.r*2.2*q*z,m.P[2],1.1*q,6,TODO,{ry:A.r*.4});c.luz(p,A.r*.9*q*z,m.P[3],1.3*q,1,TODO,{rot:k*2})}}),
 polv:(c,m,A,d,v,z)=>{const D=c.q6?.D||1;for(let i=0;i<9*z;i++)c.par({d:d*.35+ax(0,120),v,p:vs(A.F,[ax(-.3,.3)*A.r,.03,ax(-.2,.3)*A.r]),vel:[-D*A.r*ax(1,4),A.r*ax(.4,1.6),ax(-.5,.5)*A.r],dr:2.4,vida:ax(380,720),r:A.r*ax(.16,.34),tipo:4,cre:[.4,1.4],co:[.80,.72,.60],op:.55,en:.1,fin:.35});emi6(c,17,TE,{v,d:d*.35,p:A.F,e:A.r*.3,n:26,dir:[-D,.5,0],abre:.5,vel:[A.r*2,A.r*7],g:A.r*10,ven:90,R:A.r*.6,suelo:1})},
 col:(c,m,A,d,v,z)=>columna(c,A,{m,v,d:0,r:A.r*.62*z,dur:Math.max(420,d+120),H:1.2,cor:0}),
 run:(c,m,A,d,v,z)=>runa(c,A,{v,m,dur:d+260,r:1.8*z}),
 som:(c,m,A,d,v,z)=>{c.mas({v,dur:d+200,f:k=>c.suelo(A.F,A.r*2.6*sal(k*2)*z,A.r*2.2*sal(k*2)*z,1,{co:vp(m.P[0],.5),op:.85*(1-sv(.8,1,k))},A.d)});emi6(c,1,m,{v,p:vs(A.F,[0,.02,0]),e:[A.r,.01,A.r*.8],n:70,sube:A.h*1.3,ven:d*.8,R:A.r,cz:A.d})},
 vap:(c,m,A,d,v,z)=>{for(const s of[-1,1])vaho(c,vs(A.P,[s*A.r*.6,A.h*.1,0]),7*z,A.r*.7,{v,dd:d*.7,sube:2.4,cz:A.d})},
 gir:(c,m,A,d,v,z)=>emi6(c,pt6(m)[0],m,{v,p:vs(A.F,[0,.02,0]),p1:vs(A.F,[0,A.h,0]),n:150*z,gi:{w:11,r:A.r*1.3*z,e:-.3},vel:[0,0],sube:A.r,ven:d*.8,vida:[300,560],R:A.r,est:1}),
 arc:(c,m,A,d,v,z)=>c.mas({v,dur:d+80,f:(k,s)=>{const q=Math.floor(s*20);for(let i=0;i<4;i++){const r=dado(q+i*7.1),a=r()*TAU,b=a+1.2+r()*1.6,R=A.r*1.05*z;c.rayo([A.F[0]+Math.cos(a)*R,r()*A.h,A.F[2]+Math.sin(a)*R],[A.F[0]+Math.cos(b)*R,r()*A.h,A.F[2]+Math.sin(b)*R],{w:A.r*.035,s:q+i,rug:.22,ram:1,n:4,op:.4+.6*k,P:m.P,cz:A.d})}}}),
 sat:(c,m,A,d,v,z)=>gira6(c,A,{v,dur:d+120,malla:MROCA[1],mat:m.t==='luz'&&(m===RC||m===TE)?1:3,co:m.P[1],n:5,s:.24*z,R:1.35,gi:1}),
 cam:(c,m,A,d,v,z)=>{const b=c.q6?.B?.[0];if(!b||b.no)return;for(let i=0;i<7;i++){const u=(i+1)/8,F=vl(A.F,b.F,u),t=d*(.25+.7*u);c.mas({d:t,v,dur:420,f:k=>{c.suelo(F,b.r*1.1*z,b.r*.9*z,3,{co:m.P[2],k,op:.8,sm:u});c.luz(vs(F,[0,b.r*.2,0]),b.r*.9*z,m.P[1],.7*(1-k))}});emi6(c,pt6(m)[0],m,{d:t,v,p:F,e:b.r*.2,n:22,dir:[0,1,0],abre:.4,vel:[b.r*2,b.r*6],g:b.r*8,ven:60,R:b.r*.8})}},
 lin:(c,m,A,d,v,z)=>{const b=c.q6?.B?.[0];b&&!b.no&&rafaga(c,{p:A.P,r:A.r},b,{v,m,n:110*z,dur:d+120,g:1.2})},
 mira:(c,m,A,d,v,z)=>{const b=c.q6?.B?.[0];b&&!b.no&&c.mas({v,dur:d,f:(k,s)=>{const q=1-ent(k),R=b.r*(1+1.4*q)*z,p=vs(b.P,[0,0,b.r*.6]);c.luz(p,R*1.5,m.P[1],.8,4,TODO,{k:.8,sm:.2});for(let i=0;i<4;i++){const a=i/4*TAU+q*2+.785;c.tira([vs(p,[Math.cos(a)*R*1.35,Math.sin(a)*R*1.35,0]),vs(p,[Math.cos(a)*R*.75,Math.sin(a)*R*.75,0])],b.r*.035,.9,m.P,i,TODO,1.2,0)}}})},
 // en el golpe, sobre quien recibe (d = momento del golpe)
 cruz:(c,m,b,d,v,z)=>{for(const s of[-1,1])tajo(c,b,{m,v,d:d-60,rot:s*.8,a0:-1.5*s,a1:1.5*s,R:b.r*1.5*z,ancho:.26,gota:6})},
 raja:(c,m,b,d,v,z)=>tajo(c,b,{m,v,d:d-70,rot:c.q6?.D*-.25,a0:-2.2,a1:1.6,R:b.r*1.5*z,ancho:.3,gota:6}),
 aro2:(c,m,b,d,v,z)=>{const T=c.q6?.dir(b)||[0,0,1],[N,Q]=ejes(T);for(let i=0;i<2;i++)c.mas({d:d+i*90,v,dur:430,f:k=>anilloT(c,vm(b.P,T,b.r*(.2-.9*k*i)),b.r*(.5+2*sal(k))*z,b.r*.085*(1-k),i?N:vs(vp(N,.8),vp(T,.6)),Q,m,{op:1-k,sm:i})})},
 cono:(c,m,b,d,v,z)=>{const T=vp(c.q6?.dir(b)||[0,0,1],-1);T[1]=.1;for(const id of pt6(m))emi6(c,id,m,{d,v,p:b.P,e:b.r*.4,n:FORMA[id].n*1.3*z,dir:U3(T),abre:.42,vel:[b.r*5,b.r*15],dr:2.6,g:(FORMA[id].g||0)*b.r*.3,ven:60,R:b.r*1.1,est:id===0?1:0});emi6(c,14,m,{d,v,p:b.P,e:b.r*.6,n:60*z,dir:U3(T),abre:.3,vel:[b.r*9,b.r*22],dr:3,ven:50,R:b.r*1.4,est:1})},
 implo:(c,m,b,d,v,z)=>{emi6(c,0,m,{d:Math.max(0,d-230),v,p:b.P,e:b.r*3*z,n:170,at:b.P,ven:110,vida:[110,190],R:b.r,en:.2,fin:.95,est:1.4});c.mas({d:Math.max(0,d-200),v,dur:200,f:k=>{c.luz(b.P,b.r*(3.2-2.8*k)*z,m.P[1],.9*k,4,TODO,{k:.9});c.bola(b.P,b.r*.35*(1-k)*z,8,m.P[1],{s:k})}});c.mas({d,v,dur:460,f:k=>c.luz(b.P,b.r*3.6*sal(k)*z,m.P[2],.9*(1-k),4,TODO,{k:sal(k),sm:.4})})},
 pilar:(c,m,b,d,v,z)=>columna(c,b,{m,v,d,r:b.r*.75*z,dur:720,H:1.9,cor:0}),
 cielo:(c,m,b,d,v,z)=>c.mas({d:Math.max(0,d-110),v,dur:430,f:k=>{const y=2.6,p=sal(k*3.4),op=1-sv(.55,1,k),P=[[b.F[0],y,b.F[2]],[b.F[0],mz(y,0,p*.5),b.F[2]],[b.F[0],mz(y,.0,p),b.F[2]]];c.malla('haz',tubo(P,()=>b.r*.52*z*op,12),haz(m.t==='luz'?m:{...NO,P:m.P},{vel:[-3,.1],nuc:1,op}),b.d);c.luz([b.F[0],.9,b.F[2]],b.r*1.3*z,m.P[1],.6*op,0,TODO,{ry:1.6});c.suelo(b.F,b.r*3*z,b.r*3*z,0,{co:m.P[1],op},b.d)}}),
 griet:(c,m,b,d,v,z)=>seismo(c,b,{d,v,m:TE,n:5,r:.85*z,dur:900,emi:m.t==='fuego'||m===DR?1:0}),
 puas:(c,m,b,d,v,z)=>brota(c,b,{d,v,m:m.t==='luz'?m:TE,malla:[MCONO],mat:m===IC||m===NI?2:m===AE?0:m===TE||m===RC||m===LU?1:3,co:m===TE||m===RC||m===LU?[.56,.44,.32]:vl(m.P[1],m.P[2],.4),n:9,alto:.7*z,R:1.25,dur:640,centro:0}),
 espir:(c,m,b,d,v,z)=>{for(const w of[13,-13])emi6(c,pt6(m)[0],m,{d,v,p:vs(b.F,[0,.04,0]),n:90*z,gi:{w,r:b.r*.5*z,e:2.4},vel:[0,0],sube:b.r*3.4,ven:150,vida:[380,760],R:b.r,est:1})},
 lluev:(c,m,b,d,v,z)=>{const id=pt6(m)[0];emi6(c,id===7?17:id,m,{d,v,p:vs(b.F,[0,b.h+1,0]),e:[b.r*1.5,.15,b.r],n:80*z,dir:[0,-1,0],abre:.05,vel:[1.2,2.6],g:2,ven:380,vida:[380,640],R:b.r,suelo:1,est:id<2?1:0})},
 flor:(c,m,b,d,v,z)=>c.mas({d,v,dur:620,f:(k,s)=>{const p=vs(b.P,[0,0,b.r*.5]),R=b.r*(.4+1.7*sal(k))*z,P=[];for(let i=0;i<=80;i++){const a=i/80*TAU,q=R*(.55+.45*Math.abs(Math.cos(a*2.5)));P.push([p[0]+Math.cos(a+k)*q,p[1]+Math.sin(a+k)*q,p[2]])}c.malla('haz',tubo(P,()=>b.r*.05*(1-k*.7),5),haz(m.t==='luz'?m:{...HA,P:m.P},{nuc:1.4,vet:.2,op:1-sv(.5,1,k)}))}}),
 onda3:(c,m,b,d,v,z)=>{for(let i=0;i<3;i++)c.mas({d:d+i*110,v,dur:520,f:k=>c.suelo(b.F,b.r*(3+i*.7)*z,b.r*(3+i*.7)*z,3,{co:m.P[2],k,op:.9-.2*i,sm:i*.3},b.d)})},
 estr:(c,m,b,d,v,z)=>c.mas({d,v,dur:420,f:(k,s)=>c.sola(MESTR,vs(b.P,[0,b.r*.2,b.r*.7]),b.r*1.9*sal(k*2.4)*z,[0,0,.3+k*2],m.P[2],3,.3,1-sv(.45,1,k))}),
 jaula:(c,m,b,d,v,z)=>c.mas({d,v,dur:760,f:(k,s)=>{const op=1-sv(.75,1,k),h=b.h*1.3*sal(k*4);for(let i=0;i<9;i++){const a=i/9*TAU+s,x=b.F[0]+Math.cos(a)*b.r*1.2*z,y=b.F[2]+Math.sin(a)*b.r*1.2*z;c.malla('haz',tubo([[x,0,y],[x,h*.5,y],[x,h,y]],()=>b.r*.045,5),haz(m.t==='luz'?m:{...NO,P:m.P},{sm:i*.1,nuc:1.4,vet:.2,op}),b.d)}anilloT(c,[b.F[0],h,b.F[2]],b.r*1.2*z,b.r*.05,[1,0,0],[0,0,1],m,{op},b.d)}}),
 burb:(c,m,b,d,v,z)=>emi6(c,10,m,{d,v,p:b.P,e:b.r,n:46*z,vel:[b.r*.4,b.r*1.8],g:-b.r*1.6,dr:1.4,ven:240,R:b.r,turb:b.r*.1}),
 humo:(c,m,b,d,v,z)=>humo(c,b.P,14*z,b.r*1.15,{d,v,dd:180,co:m.hum||[.24,.22,.24],op:.7,sube:1.5}),
 chis:(c,m,b,d,v,z)=>{emi6(c,0,m,{d,v,p:b.P,e:b.r*.2,n:170*z,vel:[b.r*5,b.r*14],dr:2.4,g:b.r*6,ven:40,vida:[260,620],R:b.r,est:1.2})},
 gel:(c,m,b,d,v,z)=>c.mas({d,v,dur:620,f:k=>{const op=1-sv(.7,.8,k);if(k<.8)for(const[x,y,s]of[[0,0,1.5],[-.5,.1,1.05],[.5,.05,1.1],[.15,0,1.25]])c.sola(MCRI,vs(b.F,[x*b.r,-.02,y*b.r+.02]),b.r*s*z*sal(k*4)*1.15,[.1*x,0,.18*x],[.62,.88,1],2,x+.5,op)},fin:()=>0})||chis(c,b.P,b.r,IC,[3],{d:d+470,v,n:1.4}),
 zig:(c,m,b,d,v,z)=>c.mas({d,v,dur:520,f:(k,s)=>{const q=Math.floor(s*22);for(let i=0;i<5;i++){const r=dado(q+i*3.7),a=r()*TAU,l=b.r*(1+1.3*r())*z;c.rayo(b.P,vs(b.P,[Math.cos(a)*l,Math.sin(a)*l*.8,r()*b.r*.5]),{w:b.r*.04,s:q+i,rug:.2,ram:1,n:4,op:1-sv(.5,1,k),P:m.t==='rayo'?m.P:PAL.rayo})}}}),
 hex:(c,m,b,d,v,z)=>c.mas({d,v,dur:480,f:k=>{const p=vs(b.P,[0,0,b.r*.7]);for(let i=0;i<7;i++){const a=i?i/6*TAU+.52:0,R=i?b.r*.72*z:0,C=vs(p,[Math.cos(a)*R,Math.sin(a)*R,0]),r=b.r*.38*z*sal(cl(k*3-i*.12)),P=Array.from({length:7},(_,j)=>{const w=j/6*TAU+.52;return vs(C,[Math.cos(w)*r,Math.sin(w)*r,0])});c.tira(P,b.r*.03,1-sv(.5,1,k),m.P,i,TODO,1.1,0)}}}),
 pix:(c,m,b,d,v,z)=>{for(let i=0;i<16*z;i++){const u=dirz(),s=b.r*ax(.12,.28),V=vp(u,b.r*ax(2,6)),g=ax(0,9),C=vl(m.P[1],m.P[2],az());c.mas({d,v,dur:ax(420,760),f:(k,t)=>c.sola(MOCT,vs(b.P,[V[0]*t,V[1]*t-b.r*3*t*t,V[2]*t]),s*(1-k),[g+t*8,g+t*6,0],C,3,g%1)})}},
 nova:(c,m,b,d,v,z)=>c.mas({d,v,dur:520,f:(k,s)=>{const R=b.r*(.4+2.1*sal(k))*z;c.malla('haz',giro(x=>{const h=(x-.5)*Math.PI;return{x:b.P[0],y:Math.max(.005,b.P[1]+Math.sin(h)*R),z:b.P[2],r:Math.max(.0004,Math.cos(h)*R),v:x*2,g:s*.4}},10,26,3),haz(m.t==='luz'?m:{...NO,P:m.P},{nuc:.03,bor:1,vet:.8,dis:k*.7,op:1-k,den:.3}))}}),
 vort:(c,m,b,d,v,z)=>portal(c,vs(b.P,[0,0,b.r*.4]),b.r*.9*z,{d:d-60,v,m,dur:620}),
 runb:(c,m,b,d,v,z)=>runa(c,b,{d:Math.max(0,d-160),v,m,dur:820,r:1.7*z}),
 estal:(c,m,b,d,v,z)=>explota(c,b.P,b.r*.95*z,{d:d+30,v,m,F:b.F,cz:b.d,n:.7}),
 orla:(c,m,b,d,v,z)=>corona(c,b.F,b.r*1.15*z,m.t==='agua'||m.t==='fuego'?m:MA(m.P,{dens:.9}),{d,v,cz:b.d,alto:.8}),
 // después: lo que queda en el aire o en el suelo
 arde:(c,m,b,d,v,z)=>{const M=m.t==='fuego'?m:FU;for(let i=0;i<4;i++)llamas(c,vs(b.F,[ax(-.9,.9)*b.r,.03,ax(-.5,.5)*b.r]),6*z,b.r*.55,M,{d:d+90+i*110,dd:260,v,sube:2.2,cz:i%2?b.d:TODO});emi6(c,1,M,{d:d+80,v,p:b.F,e:[b.r,.02,b.r*.7],n:60,sube:b.r*2.6,ven:520,R:b.r*.8})},
 escar:(c,m,b,d,v,z)=>{c.mas({d,v,dur:1000,f:k=>c.suelo(b.F,b.r*2.4*z,b.r*2.4*z,5,{co:PAL.frio[2],k:sal(k*2),op:.9*(1-sv(.6,1,k)),sm:.3},b.d)});vaho(c,vs(b.F,[0,.05,0]),9*z,b.r*1.2,{d:d+60,dd:260,v,sube:.4});emi6(c,5,IC,{d:d+60,v,p:vs(b.P,[0,b.h*.7,0]),e:[b.r*1.3,b.r*.3,b.r],n:44*z,g:b.r*1.1,ven:360,R:b.r,turb:b.r*.1})},
 moja:(c,m,b,d,v,z)=>{charco(c,b,{d,v,r:1.15*z,m:m.t==='agua'&&!m.emi?m:AG});emi6(c,18,m.t==='agua'&&!m.emi?m:AG,{d,v,p:vs(b.F,[0,.02,0]),e:[b.r*1.2,.01,b.r*.8],n:50*z,dir:[0,1,0],abre:.25,vel:[b.r*2,b.r*5],g:b.r*11,ven:420,R:b.r})},
 brasa:(c,m,b,d,v,z)=>emi6(c,1,m.t==='fuego'?m:{P:m.P},{d:d+60,v,p:vs(b.F,[0,.05,0]),e:[b.r*1.2,b.r*.2,b.r*.8],n:80*z,sube:b.r*2.4,turb:b.r*.25,ven:460,vida:[700,1400],R:b.r}),
 polvo:(c,m,b,d,v,z)=>humo(c,vs(b.F,[0,.04,0]),11*z,b.r*1.3,{d,v,dd:260,co:[.72,.62,.48],op:.55,sube:.6,cz:b.d}),
 cae4:(c,m,b,d,v,z)=>emi6(c,4,HI,{d:d+40,v,p:vs(b.P,[0,b.h*.8,0]),e:[b.r*1.5,b.r*.3,b.r],n:34*z,g:b.r*1.0,dr:2,ven:380,vida:[800,1400],R:b.r*.8,turb:b.r*.3}),
 cae8:(c,m,b,d,v,z)=>emi6(c,8,{P:PAL.nieve},{d:d+40,v,p:vs(b.P,[0,b.h*.8,0]),e:[b.r*1.3,b.r*.3,b.r],n:20*z,g:b.r*.8,dr:2,ven:380,vida:[900,1500],R:b.r,turb:b.r*.35}),
 cae9:(c,m,b,d,v,z)=>emi6(c,9,{P:PAL.hada},{d:d+40,v,p:vs(b.P,[0,b.h*.8,0]),e:[b.r*1.5,b.r*.3,b.r],n:44*z,g:b.r*.9,dr:2,ven:420,vida:[800,1400],R:b.r,turb:b.r*.35}),
 chsp:(c,m,b,d,v,z)=>{for(let i=0;i<4;i++)c.mas({d:d+140+i*130,v,dur:110,f:(k,s)=>{const r=dado(i*9.7+Math.floor(s*30)),a=r()*TAU;c.rayo(vs(b.F,[Math.cos(a)*b.r,.02,Math.sin(a)*b.r*.6]),vs(b.P,[Math.cos(a+2)*b.r*.8,r()*b.r*.6,b.r*.3]),{w:b.r*.03,s:i,rug:.25,ram:1,n:4,op:1,P:m.t==='rayo'?m.P:PAL.rayo})}});emi6(c,0,{P:PAL.rayo},{d:d+100,v,p:b.P,e:b.r,n:50*z,vel:[b.r,b.r*3],ven:420,R:b.r*.8})},
 pomp:(c,m,b,d,v,z)=>emi6(c,10,{P:m.P},{d:d+80,v,p:vs(b.F,[0,.04,0]),e:[b.r*1.1,.02,b.r*.7],n:40*z,g:-b.r*1.3,ven:520,vida:[600,1200],R:b.r*.9,turb:b.r*.12}),
 vapor:(c,m,b,d,v,z)=>vaho(c,b.P,16*z,b.r*1.1,{d,dd:420,v,sube:2.2}),
 gota:(c,m,b,d,v,z)=>emi6(c,18,{P:m.P},{d:d+60,v,p:vs(b.P,[0,b.r*.4,0]),e:b.r*.8,n:54*z,g:b.r*6,ven:460,vida:[380,760],R:b.r,suelo:1}),
 brill:(c,m,b,d,v,z)=>emi6(c,6,{P:m.P},{d:d+50,v,p:vs(b.P,[0,b.h*.3,0]),e:[b.r*1.3,b.r*.7,b.r],n:48*z,g:b.r*.8,ven:460,vida:[380,900],R:b.r*.9}),
 negro:(c,m,b,d,v,z)=>{humo(c,b.P,9*z,b.r,{d:d+60,dd:360,v,co:m.hum||[.10,.05,.13],op:.8,sube:1.1});emi6(c,1,{P:m.P},{d:d+60,v,p:b.P,e:b.r,n:50*z,sube:b.r*1.4,ven:420,R:b.r,turb:b.r*.2})},
 nieve:(c,m,b,d,v,z)=>emi6(c,5,NI,{d:d-100,v,p:vs(b.F,[0,1.7,0]),e:[1.5,.2,.8],n:120*z,dir:[0,-1,0],abre:.1,vel:[.4,1.1],ven:700,vida:[800,1500],R:b.r*.8,turb:b.r*.2}),
 rebot:(c,m,b,d,v,z)=>{const A=c.q6.A;chis(c,A.P,A.r*.8,m,pt6(m),{d:d+260,v,n:.6*z});c.mas({d:d+260,v,dur:320,f:k=>c.luz(A.P,A.r*2*z,m.P[2],.8*(1-k),4,A.d,{k:sal(k)})})},
 curaA:(c,m,b,d,v,z)=>cura(c,c.q6.A,{d:d+240,v,dur:760}),
 subeA:(c,m,b,d,v,z)=>cambio(c,c.q6.A,{d:d+240,v,m,n:3,dur:700}),
 bajaB:(c,m,b,d,v,z)=>cambio(c,b,{d:d+200,v,m,sube:0,n:3,dur:700}),
 notas:(c,m,b,d,v,z)=>emi6(c,15,m,{d:d-80,v,p:b.P,e:b.r,n:16*z,vel:[b.r*.5,b.r*2],g:-b.r*.7,ven:300,R:b.r,turb:b.r*.15}),
 coraz:(c,m,b,d,v,z)=>emi6(c,11,COR,{d,v,p:b.P,e:b.r*.6,n:22*z,vel:[b.r*.8,b.r*3],g:-b.r*1.1,ven:220,R:b.r}),
 mone:(c,m,b,d,v,z)=>emi6(c,16,DOR,{d,v,p:b.P,e:b.r*.3,n:34*z,dir:[0,1,0],abre:1,vel:[b.r*2,b.r*6],g:b.r*9,ven:140,R:b.r,suelo:1}),
 bicho:(c,m,b,d,v,z)=>emi6(c,13,m,{d:d-60,v,p:b.P,e:b.r*1.2,n:46*z,gi:{w:5,r:b.r*.9,e:.3},vel:[0,b.r],ven:460,R:b.r,turb:b.r*.4}),
 nebla:(c,m,b,d,v,z)=>nube(c,b.P,b.r*1.05*z,{d,v,m,n:12,dur:560,op:.45,cz:b.d,forma:2}),
 temb:(c,m,b,d,v,z)=>{for(let i=0;i<4;i++)c.sacude(d+i*150,4*z*(1-i*.18),300,v)},
 oscu:(c,m,b,d,v,z)=>negro(0,Math.max(700,d+700),.42*z)({stage:c.st},0,{c,v}),
 flech:(c,m,b,d,v,z)=>flecha6(c,m,b,Math.max(0,d-200),v,1,z),flecb:(c,m,b,d,v,z)=>flecha6(c,m,b,Math.max(0,d-200),v,-1,z)};
// una pieza que gira encima de alguien y avisa de qué va el movimiento
const flecha6=(c,m,b,d,v,s,z)=>{for(let i=0;i<3;i++)c.mas({d:d+i*150,v,dur:620,f:k=>{const y=b.h*(s>0?.2+.95*k:1.15-.95*k),p=[b.F[0],y,b.F[2]+b.r*.9],w=b.r*.46*z,op=Math.sin(Math.PI*k)**.7;for(const q of[0,1])c.tira([vs(p,[-w,-s*w*.55-s*q*w*.5,0]),vs(p,[0,-s*q*w*.5,0]),vs(p,[w,-s*w*.55-s*q*w*.5,0])],b.r*.07,op*(q?.5:1),m.P,i,TODO,1.3,0);c.luz(p,w*1.8,m.P[1],.4*op)}})};
const icono=(M,mat,co,gi)=>(c,m,b,d,v,z)=>{const C=co||(m.P&&vl(m.P[1],m.P[2],.5));c.mas({d:Math.max(0,d-260),v,dur:1000,f:(k,s)=>{const q=sal(cl(k*4))*(1-sv(.82,1,k)),p=[b.F[0],b.h*1.12+Math.sin(s*4)*b.r*.06,b.F[2]+b.r*.25];c.sola(M,p,b.r*.85*z*q,gi?[0,s*4,0]:[0,s*3.2,.0],C,mat,.3);c.luz(p,b.r*1.5*q,m.P[1],.55);c.luz(p,b.r*1.1*q,m.P[3],.5,1,TODO,{rot:s})}})};
Object.assign(S6,{esp:icono(MCUCHI,0,[.84,.90,1]),eng:icono(MENGR,0,[.78,.84,.94]),est:icono(MESTR,3),gem:icono(MGEMA,3),hoj:icono(MHOJA,4,[.34,.70,.20]),die:icono(MDIE,5,[.97,.95,.88]),mon:icono(MCILI,0,[1,.82,.28],1),oct:icono(MOCT,3),cri:icono(MCRI,2,[.62,.88,1]),roc:icono(MROCA[0],1,[.60,.50,.40]),
 duo:(c,m,b,d,v,z)=>{const A=c.q6.A;if(A===b)return;for(const s of[1,-1])c.mas({d:Math.max(0,d-260)+(s<0?90:0),v,dur:620,f:(k,t)=>{const u=k*k*(3-2*k),p=vl(s>0?A.P:b.P,s>0?b.P:A.P,u);p[1]+=s*Math.sin(Math.PI*u)*b.r*1.1;c.bola(p,b.r*.24*z*Math.sin(Math.PI*cl(k*1.05))**.4,5,m.P[s>0?1:2],{s:t*.3+s});c.luz(p,b.r*1.1*z,m.P[1],.8)}})},
 ojo:(c,m,b,d,v,z)=>c.mas({d:Math.max(0,d-240),v,dur:760,f:k=>{const p=[b.F[0],b.h*1.15,b.F[2]+b.r*.3],q=Math.sin(Math.PI*k)**.6,w=b.r*.62*z,P=[-1,1].flatMap(s=>Array.from({length:13},(_,i)=>{const u=i/12*2-1;return vs(p,[s*u*w,s*(1-u*u)*w*.52*q,0])}));c.tira(P,b.r*.045,q,m.P,1,TODO,1.2,0);c.luz(p,w*.62*q,m.P[2],1.1);c.luz(p,w*1.5*q,m.P[3],.9,1,TODO,{rot:.4})}}),
 reloj:(c,m,b,d,v,z)=>c.mas({d:Math.max(0,d-260),v,dur:1000,f:(k,s)=>{const p=vs(b.P,[0,b.h*.1,b.r*.8]),q=sal(cl(k*4))*(1-sv(.82,1,k)),R=b.r*1.1*z*q;c.luz(p,R*1.1,m.P[1],.9,4,TODO,{k:.9,sm:.2});for(let i=0;i<12;i++){const a=i/12*TAU;c.tira([vs(p,[Math.cos(a)*R*.80,Math.sin(a)*R*.80,0]),vs(p,[Math.cos(a)*R*.95,Math.sin(a)*R*.95,0])],b.r*.03,q,m.P,i,TODO,1.1,0)}for(const[l,w]of[[.72,-9],[.46,-1.4]])c.tira([p,vs(p,[Math.sin(-s*w)*R*l,Math.cos(-s*w)*R*l,0])],b.r*.045,q,m.P,3,TODO,1.2,0)}}),
 eco6:(c,m,b,d,v,z)=>eco(Math.round(5*z))({},[],{c,v,A:b})});
for(const k of['abs','aur','esp','eng','est','gem','hoj','die','mon','oct','cri','roc','flech','flecb','ojo','reloj','brill','nova','flor','pomp','notas','coraz','espir','eco6','runb','gel','onda3','vapor','cae4','cae8','cae9','nieve','negro','chis','estr','burb','nebla','hex','gota','pix','vort'])S6[k+'A']??=S6[k];
const ANTES=new Set('abs aro aur orb dest polv col run som vap gir arc sat cam lin mira'.split(' ').concat('esp eng est gem hoj die mon oct cri roc flech flecb ojo reloj brill nova flor pomp notas coraz espir eco6 runb gel onda3 vapor cae4 cae8 cae9 nieve negro chis estr burb nebla hex gota pix vort dest'.split(' ').map(x=>x+'A')));
const MATS={NO,LU,VO,TE,RC,BI,AE,HI,PS,IC,DR,SI,ESP,HA,VN,LN,VI,SG,OL,NI,AQ,AG,FU,RY,LA,AZ,FA,RS,OR,RA,RV,RR,VE,AI,MI,SIF,DRF,HAF,PSF,VNF,ICF,ESF,HIF,LO,CA,PR,AB,JA,TI,AC};
// tabla de guiones: «id gestos y sellos | llegada golpes pausa cola | cámara»
const GUION={};
const lee6=s=>{for(const l of s.split('\n')){const m=/^\s*([a-z0-9]+)\s+([^|]*)\|\s*([^|]*?)\s*(?:\|\s*(\d+))?\s*$/.exec(l);if(!m)continue;const G=GUION[m[1]]={s:[],r:null,cam:m[4]?+m[4]:null};for(const t of m[2].trim().split(/\s+/)){if(!t)continue;const q=/^([a-z0-9]+[AB]?)(?:@([A-Z]+))?(?:\*([\d.]+))?$/.exec(t);if(!q)throw Error('Guion '+m[1]+' '+t);const[,n,M,z]=q;if(GESTO[n]&&!G.g&&!S6[n])G.g=n;else if(DISPARO[n])G.g=n;else if(REACC[n])G.re=n;else if(S6[n])G.s.push([n,M?MATS[M]:null,+(z||1)]);else throw Error('Guion '+m[1]+' '+t);if(M&&!MATS[M])throw Error('Color '+m[1]+' '+t)}const[a,g,p,c]=m[3].split(/\s+/);if(a)G.r={a:+a,g:g==='.'||!g?[]:g.split(',').map(Number),p:+(p||60),c:+(c||620)}}};
const huella6=s=>{let h=2166136261;for(const x of s)h=Math.imul(h^x.charCodeAt(0),16777619)>>>0;return h},azar6=(k,i)=>((huella6(k+'·'+i)>>>7)%1000)/1000;
// si un ataque no trae tiempos escritos, salen de lo que es: fuerza, prioridad, alcance… con su propio matiz
const tiempos6=(k,I)=>{const G=GUION[k]?.r;if(G)return G;const u=azar6(k,1),w=azar6(k,2),x=azar6(k,3),f=cl(I.b/150);if(I.c==='s')return{a:Math.round(240+260*u),g:[],p:0,c:Math.round(640+420*w)};return{a:Math.round((I.c==='f'?250:380)+(I.c==='f'?260:420)*f+150*u),g:[],p:Math.round(30+110*f+30*w),c:Math.round(430+380*f+190*x)}};
// pone el gesto, lanza la coreografía y añade los sellos
const sella=(k,n)=>(e,m,q)=>{const G=GUION[k],c=q.c;c.q6=q;GES={g:G?.g,r:G?.re,v:q.v};try{n(e,m,q)}finally{GES={}}if(!G||!G.s.length)return;const L=latidos(c.marcas),d0=L[0],d1=L[L.length-1],M=c.marcas[0]?.m||TIPOM[INFO[k]?.t]||NO,yo=!q.B.length||q.B[0].no;for(const[s,mm,z]of G.s){const w=mm||M;if(ANTES.has(s))S6[s](c,w,q.A,d0,q.v,z);else for(const b of yo?[q.A]:q.B)b.no&&!yo||S6[s](c,w,b,d1,q.v,z)}};
