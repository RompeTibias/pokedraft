// ---- cámara: mueve a la vez el mundo 3D y las capas de la página (fondo, clima y Pokémon), cada una según su profundidad
const REPOSO=c=>({z:1,x:c.W/2,y:c.H/2,tx:0,ty:0,tz:0,r:0}),CURVA={io:k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,o:k=>1-(1-k)**3,i:k=>k*k*k,l:k=>k,s:k=>k*k*(3-2*k)},FONDO=5.6;
Object.assign(Capa.prototype,{
 capasDOM(){const st=this.st,M=this.pl?this.pl.figs:[...st.querySelectorAll('.mon')];if(this.cdom&&this.cdom.pl===this.pl&&this.cdom.n===M.length&&this.cdom.every(l=>l.el.isConnected))return this.cdom;this.sueltaDOM();const L=[],pon=(el,d)=>{const s=getComputedStyle(el),o=s.transformOrigin.split(' ').map(parseFloat);L.push({el,d,x:el.offsetLeft,y:el.offsetTop,ox:o[0]||0,oy:o[1]||0,s:s.scale&&s.scale!=='none'?parseFloat(s.scale)||1:1})};
  if(this.pl){pon(this.pl.fondo,FONDO);for(const f of M)pon(f,f.hondo)}else{for(const q of['.back','.weather'])for(const x of st.querySelectorAll(':scope>'+q))pon(x,FONDO);const w=st.querySelectorAll(':scope>.capa6');if(w[0])pon(w[0],FONDO);if(w[1])pon(w[1],2.2);for(const x of M){const k=x.querySelector('[data-mon]')?.dataset.mon,b=k&&this.caja0(k);pon(x,this.hondo(b?b.pie:x.offsetTop+x.offsetHeight))}}
  for(const l of L)l.el.style.willChange='transform';L.pl=this.pl;L.n=M.length;return this.cdom=L},
 sueltaDOM(){for(const l of this.cdom||[]){l.el.style.transform='';l.el.style.willChange=''}this.cdom=null},
 // para medir, la página tiene que estar como si no hubiera cámara
 fuera(){if(this.cdom&&!this.apart){this.apart=1;for(const l of this.cdom){l.tr=l.el.style.transform;l.el.style.transform=''}return true}return false},
 dentro(){if(this.apart){this.apart=0;for(const l of this.cdom||[])if(l.el.isConnected)l.el.style.transform=l.tr||''}},
 caja(k){const f=this.fuera();try{return this.caja0(k)}finally{f&&this.dentro()}},
 // lista de posiciones con su momento; c: 'x' corta, 'o' frena, 'i' acelera, 'io' suave
 toma(K,v=1){if(this.sinCam||!K.length)return;const R=REPOSO(this),s0=this.cs||R;let t=0;const L=[{t:0,...s0}];for(const q of K){L.push({...R,...q,t:Math.max(t,q.t)});t=Math.max(t,q.t)}this.cm={t:0,k:L,v,dur:t};this.arranca()},
 sacude(d,a,dur=360,v=1){if(this.sinCam)return;(this.sac||=[]).push({t:-d,a,dur,v,s:az()*9});this.arranca()},
 // cámara lentísima en el momento del golpe
 para(d,ms,k=.06,v=1){this.hitos.push({t:d,v,f:()=>{this.ritmo=k;this.hitos.push({t:ms,v:1,real:1,f:()=>{this.ritmo=1}})}})},
 luego(d,f,v=1){this.hitos.push({t:d,v,f});this.arranca()},
 camara(dt){const m=this.cm;for(const s of this.sac||[])s.t+=(s.t<0?dt:this.dr)*s.v;this.sac=(this.sac||[]).filter(s=>s.t<s.dur);const S=this.sac.filter(s=>s.t>=0);if(m)m.t+=dt*m.v;if(m&&m.t>=m.dur){const f=m.k[m.k.length-1];this.cm=null;this.cs=f.z===1&&!f.r&&!f.tx&&!f.ty&&!f.tz?null:f}
  if(!this.cm&&!this.cs&&!S.length){if(this.cdom){this.sueltaDOM();this.mov=[0,0,0];this.LV=[1,0,0,0,1,0,0,0,1];this.bf=[0,0,1,0];this.ma=null}return}
  let s=this.cs||REPOSO(this);if(this.cm){const K=m.k;let i=1;while(i<K.length-1&&m.t>K[i].t)i++;const a=K[i-1],b=K[i],k=b.c==='x'?(m.t>=b.t?1:0):b.t>a.t?CURVA[b.c||'io'](cl((m.t-a.t)/(b.t-a.t))):1;s={};for(const q of['z','x','y','tx','ty','tz','r'])s[q]=mz(a[q],b[q],k);this.cs={...s}}
  s={...s};let am=0;for(const q of S){const k=q.t/q.dur,a=q.a*(1-k)**2,w=q.t/1000;am+=a;s.x+=a*(Math.sin(w*71+q.s)*.7+Math.sin(w*113+q.s*3)*.4)/s.z;s.y+=a*(Math.sin(w*83+q.s*2)*.7+Math.sin(w*127+q.s)*.4)/s.z;s.r+=a*.055*Math.sin(w*59+q.s*5);s.z+=a*.0035*Math.exp(-w*9)*4}this.pone(s,am)},
 pone(s,am=0){const W=this.W,H=this.H,f=this.f,a=s.r*Math.PI/180,co=Math.cos(a),si=Math.sin(a),sb=FONDO/(FONDO-s.tz);const mi=(Math.abs(co)+Math.abs(si)*Math.max(W/H,H/W))*(1+am*2.2/Math.min(W,H))/sb,z=Math.max(s.z,mi);
  // que nunca se vea el borde del escenario
  const hx=(W/2*Math.abs(co)+H/2*Math.abs(si))/z,hy=(H/2*Math.abs(co)+W/2*Math.abs(si))/z,ex=f*s.tx/(FONDO-s.tz),ey=f*s.ty/(FONDO-s.tz),x0=W/2-W/2*sb-ex,y0=H/2-H/2*sb+ey,x=cl(s.x,x0+hx,Math.max(x0+hx,x0+W*sb-hx)),y=cl(s.y,y0+hy,Math.max(y0+hy,y0+H*sb-hy));
  const X=W/2-x,Y=H/2-y;this.mov=[s.tx,s.ty,-s.tz];this.LV=[z*co,-z*si*W/H,0,z*si*H/W,z*co,0,z*2/W*(co*X-si*Y),-z*2/H*(si*X+co*Y),1];
  const M=this.ma=d=>{const k=d/(d-s.tz),A=z*k*co,B=z*k*si,ux=W/2*(1-k)-f*s.tx/(d-s.tz)-x,uy=H/2*(1-k)+f*s.ty/(d-s.tz)-y;return[A,B,-B,A,W/2+z*(co*ux-si*uy),H/2+z*(si*ux+co*uy)]};
  for(const l of this.capasDOM()){const m=M(l.d),px=l.x+l.ox,py=l.y+l.oy,tx=(m[0]*px+m[2]*py+m[4]-px)/l.s,ty=(m[1]*px+m[3]*py+m[5]-py)/l.s;l.el.style.transform=`matrix(${m[0].toFixed(5)},${m[1].toFixed(5)},${m[2].toFixed(5)},${m[3].toFixed(5)},${tx.toFixed(2)},${ty.toFixed(2)})`}
  const b=M(FONDO);this.bf=[(b[0]*W/2+b[2]*H/2+b[4]-W/2)/W,-(b[1]*W/2+b[3]*H/2+b[5]-H/2)/H,z*sb,0]},
 // un punto de la pantalla quieta, donde se ve ahora
 pt(x,y,d){if(!this.ma)return[x,y];const m=this.ma(d||this.hondo(y));return[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]},
 marca(d,P,r,m){this.marcas.push({d,P,r,m});this.ultM=m},
 // cambios en un elemento de la página, con el mismo reloj que los efectos
 dom(el,d,dur,f,fin,v=1){if(el)this.mas({d,dur,v,f,fin})},
 limpia(){for(const e of this.el)e.fin?.();this.el=[];this.pa=[]},
 adelanta(ms){for(const e of this.el)e.t+=ms;for(const p of this.pa)p.t+=ms},
 destello(el,d,co,v=1,f=1){if(!el)return;let C;this.dom(el,d,240,k=>{C||=(typeof co==='function'?co():co).map(x=>Math.round(cl(x)*255)).join();const a=(1-k)**1.5*f;el.style.filter=`brightness(${(1+1.25*a).toFixed(2)}) saturate(${(1-.45*a).toFixed(2)}) drop-shadow(0 0 ${(7*a).toFixed(1)}px rgb(${C}))`},()=>{el.style.filter=''},v)}});
// elige cómo se filma cada ataque
const filma=(c,q,o)=>{const{imp,fin,f,v,clase}=o;if(c.sinCam)return;const{A,D}=q,B=q.B.filter(b=>!b.no||q.B.length===1),W=c.W,H=c.H,b=B.length?{x:B.reduce((s,x)=>s+x.x/B.length,0),y:B.reduce((s,x)=>s+x.y/B.length,0)}:A,mu=B.length>1,al=W/H<1.3?.06:0,mi=(p,k)=>({x:mz(W/2,p.x,k),y:mz(H/2,p.y,k)});
 const casa={t:Math.max(fin,imp+520),c:'io'},a=azar6(o.k||'x',7),nc=GUION[o.k]?.cam??Math.floor(a*12);let K;
 if(clase==='estado'){const p=q.sobre?b:A;K=a<.5?[{t:360,z:1.22+al,...mi(p,.85),tz:.10,r:-1.2*D,c:'io'},{t:fin*.72,z:1.27+al,...mi(p,.85),tz:.14,r:-.4*D,c:'l'},casa]:[{t:420,z:1.16+al,...mi(p,.7),tx:-.10*D,c:'io'},{t:fin*.75,z:1.20+al,...mi(p,.75),tx:.08*D,c:'s'},casa]}
 else if(clase==='campo')K=[{t:600,z:1.10,y:H*.46,tz:.18,c:'io'},{t:fin*.8,z:1.12,y:H*.5,tz:.05,c:'s'},casa];
 else if(mu)K=[{t:Math.max(120,imp*.6),z:1.14+al,...mi(A,.55),r:-1*D,c:'io'},{t:imp,z:1.16+.08*f+al,...mi(b,.7),r:.8*D,c:'i'},{t:imp+380,z:1.2+.08*f+al,...mi(b,.7),c:'o'},casa];
 else K=[
  ()=>[{t:0,z:1.42+.22*f+al,...mi(A,1),tx:-.10*D,tz:.10,r:-1.5*D,c:'x'},{t:Math.max(150,imp-150),z:1.54+.22*f+al,...mi(A,1),tx:.02*D,tz:.16,r:-.5*D,c:'s'},{t:Math.max(151,imp-149),z:1.34+.18*f+al,...mi(b,1),tx:.12*D,r:1.4*D,c:'x'},{t:imp+430,z:1.44+.2*f+al,...mi(b,1),tx:.04*D,tz:.10,r:.6*D,c:'o'}],
  ()=>[{t:Math.max(130,imp*.62),z:1.24+.16*f+al,...mi(A,.8),tx:-.08*D,r:-1.1*D,c:'io'},{t:imp,z:1.30+.20*f+al,...mi(b,.95),tx:.08*D,r:1.2*D,c:'i'},{t:imp+360,z:1.36+.20*f+al,...mi(b,.95),tz:.08,r:.5*D,c:'o'}],
  ()=>[{t:Math.max(120,imp*.9),z:1.10+al,tx:-.16*D,ty:-.10,c:'io'},{t:imp+70,z:1.34+.20*f+al,...mi(b,.95),tx:.10*D,ty:-.06,tz:.12,r:1.6*D,c:'o'},{t:imp+430,z:1.38+.2*f+al,...mi(b,.95),tx:.05*D,r:.6*D,c:'l'}],
  ()=>[{t:0,z:1.12+al,tx:-.24*D,tz:.05,c:'x'},{t:imp,z:1.2+al,...mi(b,.5),tx:.04*D,tz:.14,c:'s'},{t:imp+420,z:1.28+.2*f+al,...mi(b,.85),tx:.16*D,tz:.18,c:'o'}],
  // tres saltos de zoom sobre quien ataca y corte al rival
  ()=>[{t:0,z:1.18+al,...mi(A,.8),c:'x'},{t:imp*.33,z:1.42+al,...mi(A,.95),r:-1*D,c:'x'},{t:imp*.64,z:1.70+al,...mi(A,1),r:-2*D,c:'x'},{t:Math.max(imp*.64+1,imp-70),z:1.36+.2*f+al,...mi(b,1),r:1.6*D,c:'x'},{t:imp+420,z:1.46+.2*f+al,...mi(b,1),tz:.08,r:.8*D,c:'o'}],
  // desde arriba, cayendo sobre el rival
  ()=>[{t:0,z:1.14+al,ty:.34,tz:-.10,c:'x'},{t:imp*.8,z:1.18+al,...mi(b,.5),ty:.22,c:'s'},{t:imp+60,z:1.42+.2*f+al,...mi(b,1),ty:-.04,tz:.14,r:-1.2*D,c:'i'},{t:imp+440,z:1.44+.2*f+al,...mi(b,1),tz:.12,c:'l'}],
  // a ras de suelo, inclinada
  ()=>[{t:0,z:1.22+al,...mi(A,.6),ty:-.20,r:-3*D,c:'x'},{t:imp*.85,z:1.26+al,...mi(A,.4),ty:-.16,tx:.08*D,r:-2*D,c:'s'},{t:imp+40,z:1.40+.2*f+al,...mi(b,1),ty:-.10,r:2.6*D,c:'i'},{t:imp+420,z:1.42+.2*f+al,...mi(b,1),r:1.2*D,c:'o'}],
  // recorrido largo de lado, sin cortes
  ()=>[{t:0,z:1.16+al,tx:.24*D,c:'x'},{t:Math.max(imp+420,fin*.7),z:1.26+.12*f+al,...mi(b,.7),tx:-.22*D,tz:.12,r:1*D,c:'s'}],
  // quieta… y zoom de golpe
  ()=>[{t:imp-1,z:1,c:'l'},{t:imp+55,z:1.52+.24*f+al,...mi(b,1),r:-2.4*D,c:'o'},{t:imp+400,z:1.48+.24*f+al,...mi(b,1),r:-1.4*D,c:'l'}],
  // pegada al ataque
  ()=>[{t:0,z:1.40+al,...mi(A,1),tz:.08,c:'x'},{t:imp*.55,z:1.36+al,...mi(A,.9),tx:-.06*D,r:-1.4*D,c:'l'},{t:imp,z:1.52+.2*f+al,...mi(b,1),tx:.10*D,r:2*D,c:'i'},{t:imp+300,z:1.40+.2*f+al,...mi(b,1),r:.4*D,c:'o'}],
  // empieza en el rival y se abre
  ()=>[{t:0,z:1.50+al,...mi(b,1),r:1.4*D,c:'x'},{t:imp*.7,z:1.40+al,...mi(b,.95),r:.6*D,c:'l'},{t:imp+30,z:1.24+al,...mi(b,.8),tz:-.08,c:'o'},{t:imp+460,z:1.16+al,...mi(b,.6),r:-.6*D,c:'s'}],
  // al hombro, con nervio
  ()=>[{t:imp*.3,z:1.20+al,...mi(A,.6),r:-.9*D,c:'io'},{t:imp*.6,z:1.23+al,...mi(A,.5),ty:-.05,r:.7*D,c:'io'},{t:imp,z:1.30+.18*f+al,...mi(b,.85),ty:.03,r:-1*D,c:'i'},{t:imp+170,z:1.36+.18*f+al,...mi(b,.95),r:1.2*D,c:'io'},{t:imp+400,z:1.34+.18*f+al,...mi(b,.9),ty:-.03,r:-.5*D,c:'io'}]
 ][nc%12]().concat(casa);
 c.toma(K,v)};
