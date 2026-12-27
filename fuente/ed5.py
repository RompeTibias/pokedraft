from cam import r
S='vfx_sello.js'
r(S,[
("const rota=(t,d,dur,f,v)=>{const x=t.pic,c=t.el&&capa(t.el.closest('.stage'));x&&c&&c.dom(x,d,dur,","const rota=(t,d,dur,f,v)=>{const x=t.pic,c=t.el&&capa(t.el.closest('.stage'));x&&c&&c.dom(x,(t.length||0)+d,dur,"),
("picado:(t,n,i)=>t.anim({y:t.y+130,opacity:.2,time:i*.42},'accel').anim({x:n.x,y:n.y+130,z:n.behind(-20),opacity:.6,time:1}).anim({time:i*.2}).anim({y:n.y+4,opacity:1,time:i*.38},'accel')","picado:(t,n,i)=>{const u={x:n.x,y:n.y+130,z:n.behind(-20),opacity:.3};t.anim({y:t.y+130,opacity:.3,time:i*.42},'accel').anim({...u,time:1}).anim({...u,time:i*.2}).anim({x:n.x,y:n.y+4,z:n.behind(-20),time:i*.38},'accel')}"),
("sombra:(t,n,i)=>t.anim({opacity:0,scale:.9,time:i*.4}).anim({x:n.behindx?.(-26)??n.x,y:n.y,z:n.behind(-24),time:1}).anim({time:i*.25}).anim({opacity:1,scale:1,time:i*.18}).anim({x:n.x,time:i*.17},'accel')","sombra:(t,n,i)=>{const u={x:n.behindx?.(-26)??n.x,y:n.y,z:n.behind(-24)};t.anim({opacity:0,scale:.9,time:i*.4}).anim({...u,opacity:0,time:1}).anim({...u,opacity:0,time:i*.25}).anim({...u,time:i*.18}).anim({x:n.x,y:n.y,z:n.behind(-22),time:i*.17},'accel')}"),
("time:i*.75},'accel').anim({x:n.x,y:n.y+16,time:i*.25})","time:i*.75},'accel').anim({x:n.x,y:n.y+16,z:n.behind(-22),time:i*.25})"),
(".anim({x:n.x,y:n.y+2,time:i*.3},'accel')}};",".anim({x:n.x,y:n.y+2,z:n.behind(-22),time:i*.3},'accel')}};"),
("time:150},'accel').anim({time:330}).anim({x:n.x,y:n.y,time:260})","time:150},'accel').anim({x:n.behindx?.(14*f)??n.x,y:n.y-8,time:330}).anim({time:260})"),
])
M='vfx_movs.js'
r(M,[
("const embiste=(e,t,n,ida=250,vu=1)=>{t.anim(","const embiste=(e,t,n,ida=250,vu=1)=>{const G=GESTO[GES.g];if(G)G(t,n,ida,GES.v||e.speed);else t.anim("),
("n.delay(d);for(let i=0;i<veces;i++)n.anim(","n.delay(d);const RE=REACC[GES.r];if(RE){for(let i=1;i<veces;i++)n.anim({x:n.behindx?n.behindx(9*f):n.x,y:n.y+2*f,time:60}).anim({time:110});return RE(n,Math.min(1.5,f),e.speed)}for(let i=0;i<veces;i++)n.anim("),
("golpe(c,b.P,b.r,m,{d:d0+40+i*60,v,cz:b.d,dir:dir(b),F:b.F,n:20});recul(e,n,d0+30+i*60,.8,4)}temblor(e,d0+30,1.3)}else if(","golpe(c,b.P,b.r,m,{d:d0+40+i*60,v,cz:b.d,dir:dir(b),F:b.F,n:20});recul(e,n,d0+30+i*60,.8,4)}temblor(e,d0+30,1.3)}else if(!n.isMissedPokemon)c.marca(d0+50+i*60,b.P,b.r,m);if(m.t!=='rayo'&&"),
("d:120,dur:o.dur||1500,H:","d:120,dur:o.dur||1500,H:"),
("const n=ns[i];if(!n.isMissedPokemon&&n.sp?.w&&!tapado(c,key(n))){n.delay(260);","const n=ns[i];if(!n.isMissedPokemon)for(let j=0;j<3;j++)c.marca(300+j*((o.dur||1500)-500)/3,b.P,b.r,m);if(!n.isMissedPokemon&&n.sp?.w&&!tapado(c,key(n))){n.delay(260);"),
])
r('vfx_mapa2.js',[("const mueve=(e,t,k='tira')=>{const x=n=>t.behindx?.(n)??t.x;","const mueve=(e,t,k='tira')=>{const G=DISPARO[GES.g];if(G)return G(t,GES.v||e.speed);const x=n=>t.behindx?.(n)??t.x;")])
r('vfx_haces.js',[("columna(c,{...b,F,d:fi?b.d:c.hondo?b.d-.001+(1-u)*1.2*0+(1-u)*-.8:b.d},{m,","columna(c,{...b,F},{m,")])
r('vfx.js',[
("for(const h of this.hitos)h.t-=dt*h.v;","const dr=this.dr=dt;if(this.cp){const q=this.cp,t1=q.t+dt*q.v,b1=deR(q.K,t1);this.ritmo=dt>0?(b1-q.b)/(dt*q.v):1;q.t=t1;q.b=b1;if(t1>=q.fin)this.cp=null}else if(this.finc){this.finc=0;this.ritmo=1}if(this.cp)this.finc=1;for(const h of this.hitos)h.t-=(h.real?dr:dr*this.ritmo)*h.v;"),
])
r('vfx_cam.js',[
("this.hitos.push({t:ms,v:1,f:()=>{this.ritmo=1}})","this.hitos.push({t:ms,v:1,real:1,f:()=>{this.ritmo=1}})"),
("for(const s of this.sac||[])s.t+=dt*s.v;","for(const s of this.sac||[])s.t+=(s.t<0?dt:this.dr)*s.v;"),
])
t=open('vfx_cam.js',encoding='utf8').read()
i=t.index("const casa={t:Math.max(fin,imp+520),c:'io'},a=Math.random();let K;")
t=t.replace("const casa={t:Math.max(fin,imp+520),c:'io'},a=Math.random();let K;","const casa={t:Math.max(fin,imp+520),c:'io'},a=azar6(o.k||'x',7),nc=GUION[o.k]?.cam??Math.floor(a*12);let K;")
j=t.index(" else if(a<.30)K=[");e=t.index(" c.toma(K,v)};",j)
t=t[:j]+""" else K=[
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
"""+t[e:]
open('vfx_cam.js','w',encoding='utf8').write(t)
P='vfx_planos.js'
r(P,[
("t1=T??(toca?sale+215:cl(i0+190,560,1050));","t1=T??(toca?sale+215:cl(i0+190,560,1050));c.sale6=sale;const gi=o.g;"),
("if(toca&&t>sale){const u=ent((t-sale)/210);x+=D*u*W*1.1;es+=u*.35;y-=u*H*.05}","if(toca&&t>sale){const u=ent((t-sale)/210);if(gi==='picado'||gi==='salto'){y-=u*H*1.1;x+=D*u*W*.3}else if(gi==='sombra'){f.g.style.opacity=1-cl(u*2);x+=D*u*W*.2}else{x+=D*u*W*1.1;y-=u*H*.05}es+=u*.35;if(gi==='rodar'||gi==='gira')f.img.style.rotate=`${(D*u*540).toFixed(0)}deg`}else if(gi==='martillo'||gi==='gancho'||gi==='cabeza'||gi==='latiga')f.img.style.rotate=`${(-D*a*14+D*z*12).toFixed(1)}deg`;else if(gi==='temblon'||gi==='vibra')x+=Math.sin(t*.09)*W*.006*sv(80,sale,t);else if(gi==='infla')es+=.10*sv(0,sale,t)*(1-z);else if(gi==='alza')y-=H*.05*sv(0,sale,t);else if(gi==='voltea')f.img.style.rotate=`${(D*360*sal(cl((t-60)/420))).toFixed(0)}deg`;"),
("c.para(L+50,65+55*fu,.06,v);","c.cp||c.para(L+50,65+55*fu,.06,v);"),
("es-=.05*Math.exp(-s2*16)}f.g.style.transform=","es-=.05*Math.exp(-s2*16);if(d===otros[otros.length-1]&&o.re){const k=cl(s2/.62),h=Math.sin(Math.PI*k);if(o.re==='vuela'||o.re==='eleva'){y-=H*.20*h;r+=D*14*h}else if(o.re==='gira')r+=D*360*sal(k);else if(o.re==='lejos')x+=D*W*.13*sal(cl(s2/.16))*(1-sv(.6,1,k));else if(o.re==='aplas'||o.re==='hunde')es+=.16*Math.exp(-s2*7);else if(o.re==='cae')r+=D*34*sv(0,.25,k)*(1-sv(.8,1,k));else if(o.re==='sacude')x+=Math.sin(s2*95)*W*.022*(1-k);else if(o.re==='dobla')r-=D*16*h}}f.g.style.transform="),
("const rueda=(e,m,n,q,I)=>{","const rueda=(e,m,n,q,I,k6,R)=>{"),
("run=(x,y)=>n(ef,x,y),base={D,v,toca,co,fu,pie,tam,P:M.P};","run=(x,y)=>n(ef,x,y),G6x=GUION[k6]||{},base={D,v,toca,co,fu,pie,tam,P:M.P,g:G6x.g,re:G6x.re},dT2=L=>780+Math.min(760,L[L.length-1]-L[0])+(fu>1?170:0),R2={...R,c:cl(R.c,420,900)};"),
("filma(c,q,{imp:ims(W[3])[0],fin,f:cl((I.b-40)/110),v})},v);e.timeOffset+=T;return true}","filma(c,q,{k:k6,imp:ims(W[3])[0],fin,f:cl((I.b-40)/110),v})},v);const K=[],Tr=cl(R.a*.5,330,820);K.push([T,Tr]);tramo(K,latidos(W[3]).map(x=>x+T),T+fin,R,T,Tr,Math.max(230,R.a*.62));c.compas(K,v);e.timeOffset+=T;return true}"),
("e.timeOffset=Math.max(fin,i0+1500+(fu>1?170:0));return true}","const M1=latidos(c.marcas),Tc=Math.max(60,i0-70),Tb=dT2(M1),K=[[Math.max(20,Tc-120),Math.max(50,R.a-190)],[Tc,Math.max(70,R.a-60)]],rr=tramo(K,M1.map(x=>Tc+240+x-M1[0]).filter(x=>x-Tc<1100),Tc+Tb,R2,Tc,Math.max(70,R.a-60),190);K.push([Tc+Tb+740,rr+600]);c.compas(K,v);e.timeOffset=Tc+Tb+740;return true}"),
("const T1=planoA(c,run,{...base,s:a,x:q.A.x});","const T1=planoA(c,run,{...base,s:a,x:q.A.x}),M1=latidos(c.marcas),Tb=dT2(M1),sa=c.sale6,ra=cl(R.a,280,1500),K=[[Math.max(20,sa-90),Math.max(60,ra-110)],[sa,ra],[T1,ra+170]],rr=tramo(K,M1.map(x=>T1+240+x-M1[0]).filter(x=>x-T1<1100),T1+Tb,R2,T1,ra+170,215);K.push([T1+Tb+740,rr+600]);"),
("e.timeOffset=T1+1720;return true};","e.timeOffset=T1+Tb+740;c.compas(K,v);return true};"),
])
r('vfx_fin.js',[
("const tira6=(k,I,n)=>(e,m,q)=>{const c=q.c,v=q.v;c.cierra();","const tira6=(k,I,n0)=>{const n=sella(k,n0),R=tiempos6(k,I);return(e,m,q)=>{const c=q.c,v=q.v;c.cierra();c.cp=null;"),
("if(rueda(e,m,n,q,I))return;","if(rueda(e,m,n,q,I,k,R))return;"),
("if(hay&&I.c!=='s'&&I.b>=60){const ms=45+60*f;c.para(imp+45,ms,.06,v);e.wait(ms*.9)}filma(c,q,{imp:hay?imp:400,","const fin=Math.max(700,e.timeOffset),L=[];tramo(L,hay?latidos(c.marcas):[Math.min(340,fin*.35)],fin,R);c.compas(L,v);filma(c,q,{k,imp:hay?imp:400,"),
("clase:q.campo?'campo':I.c==='s'?'estado':''})};\n","clase:q.campo?'campo':I.c==='s'?'estado':''})}};\n"),
("if(!c||c.muerto)return false;c.pl&&c.cierra();","if(!c||c.muerto)return false;c.pl&&c.cierra();c.cp=null;c.ritmo=1;"),
])
for f in ['patch15.py','corre.sh']:
    t=open(f,encoding='utf8').read()
    a="'vfx_planos.js','vfx_mapa2.js'";assert a in t;t=t.replace(a,"'vfx_sello.js','vfx_haces.js','vfx_planos.js','vfx_mapa2.js'")
    a="'vfx_mapa4.js','vfx_fin.js'";assert a in t;t=t.replace(a,"'vfx_mapa4.js','vfx_guion.js','vfx_fin.js'")
    open(f,'w',encoding='utf8').write(t)
r('patch15.py',[("ritmo6 as RT6,","ritmo6 as RT6,dura6 as DU6,"),
("R5('r.c||e.classList.add(`sinclima6`)'","R5('return r.run()}globalThis.PRUEBA6','return DU6(e,r.run())}globalThis.PRUEBA6')\nR5('r.c||e.classList.add(`sinclima6`)'")])
