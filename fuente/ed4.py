from cam import r
V='vfx.js'
r(V,[
("uniform float sd,est,gira;uniform int forma;","uniform float sd,est,gira;uniform vec2 via;uniform int forma;"),
("vec3 o=mix(p0,p1,B.x)+u*e*pow(B.y,.4);","vec3 o=mix(p0,p1,B.x)+u*e*pow(B.y,.4);if(via.x>0.)o.y+=sin(3.14159*B.x)*via.y;"),
("s=ven.x-E.y*ven.y;id6=forma;","s=ven.x-E.y*ven.y;if(via.x>0.)B.x=pow(E.y,via.x);id6=forma;"),
("P:o.P||PAL.normal,sm:0},n=","P:o.P||PAL.normal,sm:0,via:o.via||[0,0]},n="),
("u.ven=[s,ve/1000,vi[0]/1000,vi[1]/1000];if(o.sigue){const q=o.sigue(k,s);u.p0=q;u.p1=q}this.pide(8,'emi',o.sigue?{...u}:u,","u.ven=[s,ve/1000,vi[0]/1000,vi[1]/1000];this.pide(8,'emi',u,"),
# tallos y raíces
("// energía: núcleo claro, borde brillante","tal:[MV,FC+`in vec3 vp,vn;in vec4 k;uniform vec2 til;void main(){parte(-vp.z);vec3 n=normalize(vn),V=normalize(-vp);vec4 a=texture(M,k.xy*til+sm);n=normalize(n+vec3(a.rg-.5,0.)*.9);float d=max(0.,dot(n,L)),ri=pow(1.-max(0.,dot(n,V)),3.);vec3 c=mix(P[0],P[1],a.b)*(.34+.85*d)+P[2]*ri*.35+vec3(1)*pow(max(0.,dot(n,normalize(L+V))),24.)*.30+cielo(n)*.05;c+=punto(vp,n)*.5;o=vec4(c,1.);}`],\n// energía: núcleo claro, borde brillante"),
("this.pide(k==='liq'?3:6,k,un,","this.pide(k==='liq'?3:k==='tal'?2:6,k,un,"),
("{cz,ix:[a,b],z:k==='liq'})}","{cz,ix:[a,b],z:k==='liq'||k==='tal'})}"),
("if(e.t>=0)e.f(cl(e.t/e.dur),e.t/1000,e);this.esferas();","if(e.t>=0)e.f(cl(e.t/e.dur),e.t/1000,e);if(this.sol3){for(const k in this.sol3){const[a,b]=k.split('|');this.solidos(this.sol3[k],-1,+b,+a)}this.sol3=null}this.esferas();"),
])
T='vfx_tipos.js'
t=open(T,encoding='utf8').read()
a="p:a,sigue:k=>vl(a,b,cl(k*(ida+500)/ida)**2),"
assert t.count(a)==1;t=t.replace(a,"p:a,p1:b,via:[2,0],")
a="p:A.p,sigue:(k,s)=>en2(carga+Math.min(vi,s*1000)),"
assert t.count(a)==1;t=t.replace(a,"p:[A.p[0],A.p[1]+(carga?cy:0),A.p[2]],p1:B.P,via:[1.15,arco*L],")
import re
i=t.index("p:or,sigue:");j=t.index("n:id===7?9:26",i);t=t[:i]+"p:or,p1:des,via:[de==='cielo'?1.6:1.2,arco*b.r*4],"+t[j:]
open(T,'w',encoding='utf8').write(t)
M='vfx_movs.js'
r(M,[
("const recul=(e,n,d,f=1,veces=1)=>{if(!n.sp?.w||tapado(capa(e.stage),key(n)))return;","const recul=(e,n,d,f=1,veces=1)=>{const c=capa(e.stage);if(!n.sp?.w||tapado(c,key(n)))return;n.pic&&c?.destello(n.pic,d,()=>{const m=c.ultM;return m?m.t==='luz'||m.t==='fuego'?m.P[1]:m.P[2]:[1,1,1]},e.speed);"),
("const temblor=(e,d,f=1)=>{const s=e.stage;if(!s.animate)return;","const temblor=(e,d,f=1)=>{const s=e.stage,c=capa(s);if(c&&!c.sinCam)return c.sacude(d,Math.min(9,3.4*f)*Math.min(1.4,c.W/420),420,e.speed);if(!s.animate)return;"),
(" const D=U3(dir);if(m.t==='agua'){corona("," c.marca(d,P,r,m);const D=U3(dir),pq=Math.min(1.8,n/24);if(m.t==='luz')return golpeL(c,P,r,m,o);chis(c,vm(P,D,r*.15),r,m,m.t==='agua'?m.emi?[1]:[18,2]:m.t==='fuego'?[1,0]:[0,6],{d,v,n:pq,dir:D,abre:1.6,ven:60});if(m.t!=='agua'||m.emi)c.mas({d,v,dur:380,f:k=>{c.luz(vm(P,D,r*.4),r*4.4,m.P[2],.9*(1-k)**2*luz,6,TODO,{ry:r*1.1});if(o.onda!==false)c.luz(vm(P,D,r*.4),r*2.6,m.P[2],.8*(1-k),4,TODO,{k:sal(k)})}});if(m.t==='agua'){corona("),
("const tajo=(c,b,o)=>{","const tajo=(c,b,o)=>{if(o.m?.t==='luz')return tajoL(c,b,o);"),
("const chorro=(c,A,B,o={})=>{","const chorro=(c,A,B,o={})=>{if(o.m?.t==='luz')return chorroL(c,A,B,o);{const m=o.m||AG,L=lon(S3(B.p,A.p)),R=mz(A.r,B.r,.5)*(o.g||1),D=o.dur||760,f=m.t==='agua'?m.emi?1:18:m.t==='fuego'?1:0;c.emi({d:(o.d||0)+((o.carga??1)?260:20),v:o.v,forma:f,P:m.P,p:A.p,p1:vl(A.p,B.p,.4),e:R*.8,n:150*Math.min(1.6,o.g||1),dir:U3(S3(B.p,A.p)),abre:.14,vel:[L*1.2,L*2.8],dr:.5,g:f===18?R*5:f===1?-R*2:0,ven:D*.72,vida:[240,560],r:FORMA[f].r.map(x=>x*R*1.5),turb:R*.4})}"),
("const columna=(c,b,o={})=>{","const columna=(c,b,o={})=>{if(o.m?.t==='luz')return columnaL(c,b,o);{const m=o.m||AG,R=o.r||b.r*.86,f=m.t==='agua'?m.emi?1:18:m.t==='fuego'?1:0,D=o.dur||1000;c.emi({d:(o.d||0)+30,v:o.v,forma:f,P:m.P,p:vs(o.F||b.F,[0,.02,0]),e:R*.5,n:190,dir:[0,1,0],abre:.35,vel:m.t==='rayo'?[R*4,R*13]:[R*3,R*9],g:m.t==='agua'?R*11:0,dr:m.t==='agua'?.3:1.2,ven:m.t==='rayo'?300:D*.6,vida:[420,1000],r:FORMA[f].r.map(x=>x*R),turb:R*.2,suelo:1,cz:o.cz??b.d})}"),
("const remolino=(c,b,o={})=>{","const remolino=(c,b,o={})=>{if(o.m?.t==='luz')return remolinoL(c,b,o);{const m=o.m||AG,R=o.r||b.r,f=m.t==='agua'?18:m.t==='fuego'?1:0,D=o.dur||1500,H=o.H||b.h*1.05+b.r*.9;for(let i=0;i<3;i++)c.emi({d:(o.d||0)+80,v:o.v,forma:f,P:m.P,p:vs(b.F,[0,.02,0]),p1:vs(b.F,[0,H*(.4+.3*i),0]),n:90,gi:{w:-10,r:R*(.6+.45*i),e:.5},vel:[0,0],sube:R*1.6,ven:D*.72,vida:[340,760],r:FORMA[f].r.map(x=>x*R),est:f?0:1,cz:i%2?b.d:TODO})}"),
("const ola=(c,A,B,o={})=>{","const ola=(c,A,B,o={})=>{if(o.m?.t==='luz')return olaL(c,A,B,o);"),
("const estela=(c,A,B,o={})=>{","const estela=(c,A,B,o={})=>{if(o.m?.t==='luz')return estelaL(c,A,B,o);{const m=o.m||AG,f=m.t==='agua'?18:m.t==='fuego'?1:0;c.emi({d:o.d||0,v:o.v,forma:f,P:m.P,p:A.P,p1:B.P,via:[2,0],n:110,e:B.r*.4,vel:[B.r*.3,B.r*2],g:f===18?B.r*4:0,ven:o.ida||250,vida:[260,620],r:FORMA[f].r.map(x=>x*B.r),turb:B.r*.1})}"),
("const bola=(c,A,B,o={})=>{","const bola=(c,A,B,o={})=>{if(o.m?.t==='luz')return bolaL(c,A,B,o);{const m=o.m||FU,R=o.r||B.r*.42,L=lon(S3(B.P,A.p)),f=m.t==='agua'?18:m.t==='fuego'?1:0,ca=o.carga||0,p=[A.p[0],A.p[1]+(ca?o.cy||0:0),A.p[2]];c.emi({d:(o.d||0)+ca,v:o.v,forma:f,P:m.P,p,p1:B.P,via:[1.15,(o.arco??.12)*L],n:70,e:R*.6,vel:[R*.5,R*3],ven:o.vi||360,vida:[260,620],r:FORMA[f].r.map(x=>x*R*2),turb:R*.3,g:f===18?R*6:0});if(ca)c.emi({d:o.d||0,v:o.v,forma:f,P:m.P,p,e:R*5,n:130,at:p,ven:ca*.8,vida:[260,420],r:[R*.04,R*.12],en:.2,fin:.85})}"),
("const aura=(c,b,m,o={})=>{","const aura=(c,b,m,o={})=>{if(m.t==='luz')return auraL(c,b,m,o);{const f=m.t==='agua'?18:m.t==='fuego'?1:0;c.emi({d:o.d||0,v:o.v,forma:f,P:m.P,p:vs(b.F,[0,.02,0]),n:o.fuerte?120:70,gi:{w:3,r:b.r*1.15,e:-.2},vel:[0,0],sube:b.h*2,dr:.4,ven:(o.dur||700)*.7,vida:[360,820],r:FORMA[f].r.map(x=>x*b.r*.9),cz:b.d})}"),
("vida:ax(420,760),r:b.r*ax(.35,.62),tipo:3,co:[m.l,ax(0,9),0],cre:[.5,1.2]})}else c.mas({d:pre,v,dur:620,","vida:ax(420,760),r:b.r*ax(.35,.62),tipo:3,co:[m.l,ax(0,9),0],cre:[.5,1.2]})}else if(m.t!=='rayo'){explota(c,b.P,b.r*(o.r||1.9)*.8,{d:pre+30,v,m,F:b.F,cz:b.d});for(let i=0;i<3;i++)c.mas({d:pre+i*90,v,dur:560,f:k=>{const P=[],R=b.r*(1+4.2*sal(k));for(let j=0;j<=44;j++){const a=j/44*TAU;P.push([b.F[0]+Math.cos(a)*R,b.r*(.5+.3*i),b.F[2]+Math.sin(a)*R])}m.t==='luz'?c.malla('haz',tubo(P,()=>b.r*.10*(1-k*.6),6),haz(m,{sm:i,nuc:1.4,op:1-k}),TODO):c.malla('liq',tubo(P,()=>b.r*.12*(1-k*.6),6),liq(m,{cerr:1,dis:k}),TODO)}})}else c.mas({d:pre,v,dur:620,"),
])
