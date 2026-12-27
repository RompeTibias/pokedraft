from cam import r
import re
V='vfx.js'
t=open(V,encoding='utf8').read()
i=t.index('float cora(vec2 p){');j=t.index('\n',i);t=t[:i]+t[j+1:]
open(V,'w',encoding='utf8').write(t)
r(V,[
(" azul:pal('#0b1f9c',"," oscuro:pal('#12060f','#6b0f3c','#e0356f','#ffd9e4'),dragon:pal('#24106e','#4a4cf0','#6fd8ff','#f1fbff'),hada:pal('#a3286f','#ff6fb5','#ffc4e4','#ffffff'),psi:pal('#5a0f7a','#e23fb0','#ff9be0','#fff0fb'),toxico:pal('#2c0d4a','#8a2fc2','#d98bff','#fbeaff'),frio:pal('#1c5fae','#5cc4f2','#c6f3ff','#ffffff'),polvo:pal('#5b4630','#a98a62','#dcc6a0','#fff6e2'),hierba:pal('#1c5c1a','#4fbf34','#c3f27a','#fbffe2'),espectro:pal('#1c1046','#6a3fd0','#b99cff','#f3ecff'),aire:pal('#5f8fb0','#b6dcee','#eafaff','#ffffff'),\n tierra:pal('#3b2412','#96602c','#dba765','#fff0cf'),acero:pal('#2f3c50','#8ea3bf','#dfe9f6','#ffffff'),bicho:pal('#35510b','#8fbf1c','#e2f56a','#fdffe0'),lucha:pal('#7a1c0a','#e8541f','#ffc06a','#fff6e4'),normal:pal('#6a5a44','#d9c39a','#fff1cf','#ffffff'),luna:pal('#3b3f8f','#c7b5ff','#fff3cf','#ffffff'),vida:pal('#0f7a4a','#3fe08c','#c4ffd9','#ffffff'),acido:pal('#3f5a08','#9fd01c','#e9ff7a','#ffffe6'),miel:pal('#8a4b05','#f0a51a','#ffe07a','#fff9df'),nieve:pal('#8fb4d6','#d3ecfb','#f6fdff','#ffffff'),sangre:pal('#3d0410','#c4163a','#ff7d8f','#ffecef'),acua:pal('#0b5f73','#23c7c7','#aef9ee','#ffffff'),\n azul:pal('#0b1f9c',"),
# cámara en directo y resolución
("mide(){const w=this.st.clientWidth,h=this.st.clientHeight;","mide(){const w=(this.pl||this.st).clientWidth,h=(this.pl||this.st).clientHeight;"),
("const d=Math.min(devicePixelRatio||1,2,1400/w)*this.cal;","const d=Math.min(devicePixelRatio||1,2,1500/w)*this.cal;"),
# cola: tandas en la tarjeta
(" mas(o){this.el.push("," // partículas en la tarjeta. forma: 0 chispa 1 ascua 2 mota 3 esquirla 4 hoja 5 copo 6 destello 7 polvo 8 pluma 9 pétalo 10 aro 11 corazón 12 cruz 13 bicho 14 raya 15 nota 16 moneda 17 piedra 18 gota\n emi(o){const v=o.v||1,vi=o.vida||[400,900],ve=o.ven??120,to=ve+vi[1];const u={p0:o.p,p1:o.p1||o.p,e:Array.isArray(o.e)?o.e:[o.e||0,o.e||0,o.e||0],dir:o.dir||[0,0,0],mo:[...(o.vel||[0,0]),o.abre??.6,o.sube||0],fi:[o.g||0,o.dr??1.2,o.turb||0,o.suelo?1:0],ta:[...(o.r||[.01,.03]),...(o.cre||[1,1])],gi:o.gi?[o.gi.w||0,o.gi.r||0,o.gi.e||0,0]:[0,0,0,0],at:o.at?[...o.at,o.fat??1]:[0,0,0,0],sd:az(),est:o.est??((o.forma||0)===0||o.forma===14?1:0),gira:o.gira??6,forma:o.forma||0,op:o.op??1,luzk:o.luz??1,fin:o.fin??.6,en2:[o.en??.06,0],P:o.P||PAL.normal,sm:0},n=Math.max(1,Math.round((o.n||100)*this.nivel));this.mas({d:o.d||0,v,dur:to,f:(k,s)=>{u.ven=[s,ve/1000,vi[0]/1000,vi[1]/1000];if(o.sigue){const q=o.sigue(k,s);u.p0=q;u.p1=q}this.pide(8,'emi',o.sigue?{...u}:u,null,4,null,{cz:o.cz,z:false,ad:n})}})}\n get nivel(){return this.cal>.9?1:this.cal>.6?.7:.45}\n mas(o){this.el.push("),
("this.pide(1,'sol',{sm:br},","this.pide(1,'sol',{sm:br,op:sop},"),
("solidos(L,br=-1,cz){","solidos(L,br=-1,cz,sop=1){"),
("P:PAL.fuego,vel:[1.2,0],til:[1,1],dis:0,op:1,cal:0,sm:0,...o};this.pide(k==='liq'?3:6,","P:PAL.fuego,vel:[1.2,0],til:[1,1],dis:0,op:1,cal:0,sm:0,...(k==='haz'?{nuc:1,bor:.5,vet:.6,den:.4}:null),...o};this.pide(k==='liq'?3:6,"),
("co,op,tipo},null,4,null,{cz,z:false})}\n // rayo","co,op,tipo,k:o.k||0,sm:o.sm||0,...(o.P?{P:o.P}:null)},null,4,null,{cz,z:false})}\n // rayo"),
# reloj con cámara lenta, y avisos en su momento
("pinta(dt){if(!this.R&&!this.mide())return;const g=this.g,f=dt;","pinta(dt){if(!this.R&&!this.mide())return;const g=this.g;for(const h of this.hitos)h.t-=dt*h.v;for(const h of this.hitos.filter(h=>h.t<=0)){this.hitos.splice(this.hitos.indexOf(h),1);h.f()}if(this.muerto)return;dt*=this.ritmo;const f=dt;"),
("this.el=this.el.filter(e=>e.t<e.dur);","this.el=this.el.filter(e=>e.t<e.dur||(e.fin?.(),false));"),
("this.trampas();this.pmuros();this.pescudos();","this.camara(dt);if(!this.pl){this.trampas();this.pmuros();this.pescudos()}"),
("this.foc=[w[0],w[1]*c-w[2]*s,w[1]*s+w[2]*c,this.fi];","this.foc=[w[0]-this.mov[0],w[1]*c-w[2]*s-this.mov[1],w[1]*s+w[2]*c-this.mov[2],this.fi];"),
("transito(){return[","transito(){return this.cm||this.hitos.length||["),
])
t=open(V,encoding='utf8').read()
a=t.index("  g.viewport(0,0,this.cv.width,this.cv.height);g.enable(g.BLEND)");b=t.index(" dibuja(q,U){")
t=t[:a]+"""  const px=[1/this.cv.width,1/this.cv.height],L=this.lienzos(),mz=this.mov[2];g.enable(g.BLEND);g.depthFunc(g.LEQUAL);
  for(const pase of[0,1]){const Q=pase?this.q:this.q.filter(q=>q.cz<1e8);if(!pase&&!Q.length){if(this.suc){this.ga.clearRect(0,0,this.at.width,this.at.height);this.suc=0}continue}
   g.bindFramebuffer(g.FRAMEBUFFER,L.ms||L.re);g.viewport(0,0,L.w,L.h);g.enable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(true);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,this.tF);
   const base={VR:this.VR,LV:this.LV,mov:this.mov,bf:this.bf,ojo:[0,1,0],cam:this.cam,N:0,M:1,F:2,px,t:this.T,sm:0,L:this.L,foc:this.foc,focC:this.fc,TB:this.TB,P:PAL.agua};for(const q of Q)this.dibuja(q,{...base,...q.un,corte:[q.cz<1e8?q.cz+mz:q.cz,pase?1:-1]});
   if(L.ms){g.bindFramebuffer(g.READ_FRAMEBUFFER,L.ms);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,L.re);g.blitFramebuffer(0,0,L.w,L.h,0,0,L.w,L.h,g.COLOR_BUFFER_BIT,g.NEAREST);g.invalidateFramebuffer(g.READ_FRAMEBUFFER,[g.COLOR_ATTACHMENT0,g.DEPTH_ATTACHMENT])}
   this.revela(L,Q.length>0);if(!pase){this.ga.clearRect(0,0,this.at.width,this.at.height);this.ga.drawImage(this.cv,0,0);this.suc=1}}}
 // lienzos intermedios: uno con bordes suaves y color de más rango, y una escalera de copias pequeñas para el brillo
 lienzos(){const g=this.g,w=this.cv.width,h=this.cv.height,bajo=this.cal<.62,cl3=w+'x'+h+bajo;if(this.LZ?.k===cl3)return this.LZ;const v=this.LZ;if(v){for(const x of v.tx)g.deleteTexture(x);for(const x of v.fb)g.deleteFramebuffer(x);for(const x of v.rb)g.deleteRenderbuffer(x)}
  const L={k:cl3,w,h,tx:[],fb:[],rb:[],ba:[]},hf=this.hf&&!bajo,F=hf?g.RGBA16F:g.RGBA8,T=hf?g.HALF_FLOAT:g.UNSIGNED_BYTE;const tx=(w,h)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,F,w,h,0,g.RGBA,T,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);L.tx.push(t);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);L.fb.push(f);return{t,f,w,h}};
  const R=tx(w,h);L.re=R.f;L.co=R.t;const S=bajo?0:Math.min(4,g.getInternalformatParameter(g.RENDERBUFFER,F,g.SAMPLES)?.[0]||0),rb=(f,at,s)=>{const r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);s?g.renderbufferStorageMultisample(g.RENDERBUFFER,s,f,w,h):g.renderbufferStorage(g.RENDERBUFFER,f,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,at,g.RENDERBUFFER,r);L.rb.push(r)};
  if(S>1){L.ms=g.createFramebuffer();L.fb.push(L.ms);g.bindFramebuffer(g.FRAMEBUFFER,L.ms);rb(F,g.COLOR_ATTACHMENT0,S);rb(g.DEPTH_COMPONENT16,g.DEPTH_ATTACHMENT,S);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)L.ms=null}if(!L.ms){g.bindFramebuffer(g.FRAMEBUFFER,L.re);rb(g.DEPTH_COMPONENT16,g.DEPTH_ATTACHMENT,0)}
  g.bindFramebuffer(g.FRAMEBUFFER,L.re);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE&&this.hf){this.hf=false;this.LZ=L;L.k='';return this.lienzos()}
  for(let i=1,a=w>>1,b=h>>1;i<=(bajo?4:6)&&Math.min(a,b)>7;i++,a>>=1,b>>=1)L.ba.push(tx(a,b));return this.LZ=L}
 revela(L,hay){const g=this.g,pas=(n,t,w,h,un,b)=>{const p=this.pr[n];g.useProgram(p.P);g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,t);if(b){g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,b)}g.viewport(0,0,w,h);const u=p.u;u.A&&g.uniform1i(u.A[0],3);u.B&&g.uniform1i(u.B[0],4);u.p&&g.uniform2f(u.p[0],un[0],un[1]);u.k&&g.uniform1f(u.k[0],un[2]??1);g.drawArrays(g.TRIANGLES,0,3)};for(let i=0;i<8;i++)g.disableVertexAttribArray(i);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);const B=L.ba;
  if(hay&&B.length>1){let t=L.co,w=L.w,h=L.h;B.forEach((b,i)=>{g.bindFramebuffer(g.FRAMEBUFFER,b.f);pas(i?'baj':'bri',t,b.w,b.h,[1/w,1/h]);t=b.t;w=b.w;h=b.h});g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);for(let i=B.length-1;i>0;i--){const a=B[i],b=B[i-1];g.bindFramebuffer(g.FRAMEBUFFER,b.f);pas('sub',a.t,b.w,b.h,[1/a.w,1/a.h,[1,.95,.9,.85,.8][i-1]??.8])}g.disable(g.BLEND)}
  g.bindFramebuffer(g.FRAMEBUFFER,null);pas('com',L.co,L.w,L.h,[0,0,hay&&B.length>1?.26:0],B[0]?.t)}
"""+t[b:]
t=t.replace("else if(q.inst){g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,q.inst);for(let i=0;i<8;i++)g.vertexAttribDivisor(i,0)}","else if(q.inst){g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,q.inst);for(let i=0;i<8;i++)g.vertexAttribDivisor(i,0)}else if(q.ad)g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,q.ad);")
t=t.replace("q.ad);else g.drawArrays(q.L","q.ad);else g.drawArrays(q.L")
open(V,'w',encoding='utf8').write(t)
