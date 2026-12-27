from cam import r
import re
V='vfx.js'
t=open('/home/claude/w/'+V,encoding='utf8').read()
a=t.index('// piezas sólidas con luz');b=t.index('// losetas de cristal con grosor')
sol='''// piezas sólidas con luz: 0 metal, 1 roca, 2 hielo, 3 gema que brilla, 4 hoja o madera, 5 diente o hueso
sol:[VC+`in vec3 p,n,c;in vec4 a;out vec3 vp,vn,vc;out vec4 k;void main(){vp=vista(p);vn=VR*n;vc=c;k=a;gl_Position=proy(vp);}`,FC+`in vec3 vp,vn,vc;in vec4 k;uniform float op;void main(){parte(-vp.z);vec3 n=normalize(vn),V=normalize(-vp);float m=k.z;if(m>1.5&&dot(n,V)<0.)n=-n;vec2 g=vec2(k.x,k.y/max(.04,1.-k.x));vec4 ra=texture(M,vec2(g.x*.55+k.w,g.y*.28+k.w*3.));vec3 n0=n;n=normalize(n+vec3(ra.rg-.5,0.)*(m<.5?.35:m<1.5?1.1:m<2.5?.8:m<3.5?.3:.6));float d=max(0.,dot(n,L)),nv=max(0.,dot(n,V));vec3 h=normalize(L+V),R=reflect(-V,n);vec3 c;float a=1.;
 if(m<.5){vec3 e=cielo(R);float fr=.55+.45*pow(1.-nv,4.);float lu=dot(e,vec3(.35,.5,.15));e=mix(e,vec3(lu),.75);e=smoothstep(vec3(.12),vec3(1.0),e);c=vc*(e*fr*1.10+.07+.46*d);c+=vec3(1.)*pow(max(0.,dot(n,h)),46.)*1.5;c+=vec3(.9,.95,1.)*smoothstep(.90,1.,abs(g.y))*(.10+.45*d);c*=.86+.26*ra.b;}
 else if(m<1.5){c=vc*(.24+.95*d)*(.62+.72*ra.b)+cielo(n)*vc*.16;c+=vec3(1.,.95,.88)*smoothstep(.88,1.,abs(g.y))*.10*d;}
 else if(m<2.5){vec2 s=gl_FragCoord.xy*px;vec3 re=fondo(s-n.xy*vec2(.13,.15),1.5);float fr=pow(1.-nv,2.4);c=re*mix(vec3(1.),vc,.55)*1.15;c=mix(c,vc*(.45+.85*d)+vec3(.10,.16,.22),.52);c=mix(c,vec3(.93,.98,1.),smoothstep(.60,.95,ra.b)*.42+.20*(1.-k.x));c+=mix(vc,vec3(1.),.6)*(fr*.75+smoothstep(.84,1.,abs(g.y))*.55);c+=vec3(1.)*(pow(max(0.,dot(n,h)),60.)*2.4+pow(max(0.,dot(n0,h)),14.)*.45);a=.90;}
 else if(m<3.5){float fr=pow(1.-nv,2.);c=vc*(.42+.50*d+.35*ra.b)+vc*fr*1.3+mix(vc,vec3(1.),.7)*(smoothstep(.86,1.,abs(g.y))*.8+pow(max(0.,dot(n,h)),30.)*1.6)+vec3(1.)*pow(nv,8.)*.28;a=.92;}
 else if(m<4.5){float ve=smoothstep(.10,.02,abs(g.y))*.35+smoothstep(.46,.5,abs(fract(g.x*5.+abs(g.y)*1.2)-.5))*.12;c=vc*(.42+.72*d+.25*pow(max(0.,-dot(n,L)),1.))*(.82+.35*ra.b)+vc*vec3(.9,1.1,.6)*ve+vec3(1.)*pow(max(0.,dot(n,h)),22.)*.35;}
 else{float fr=pow(1.-nv,2.2);c=vc*(.45+.62*d)*(.88+.2*ra.b)+cielo(R)*.12+vec3(1.)*pow(max(0.,dot(n,h)),40.)*.9+vc*fr*.55;}
 c+=punto(vp,n)*.8;float ba=abs(fract(k.x*.8+vn.x*.12-sm)-.5);c+=vec3(1)*smoothstep(.06,.0,ba)*step(0.,sm)*.9*(m<.5?1.:.35);a*=op;o=vec4(c*a,a);}`],
// energía: núcleo claro, borde brillante y vetas que corren. Vale para haces, anillos, viento y zarpazos
haz:[MV,FC+`in vec3 vp,vn;in vec4 k;uniform vec2 vel,til;uniform float dis,op,nuc,bor,vet,den;void main(){parte(-vp.z);vec3 V=normalize(-vp);float nv=abs(dot(normalize(vn),V));vec2 uv=k.xy*til+sm;float n=texture(N,uv-vel*t).r*.62+texture(N,uv*2.3+.3-vel*t*1.5).r*.38;float g=smoothstep(.15,.0,texture(N,uv*.9-vel*t*.85).g);float co=pow(nv,2.2);
 float al=mix(1.,smoothstep(.38,.72,n)*1.25,vet)*(co*nuc+pow(1.-nv,1.8)*bor)+g*vet*.35*nv+k.z;al*=k.w*smoothstep(dis*1.25-.22,dis*1.25+.02,n+.02);if(al<.006)discard;al=min(al,1.15);
 vec3 c=mix(P[1],P[2],clamp(co*.7+(n-.4)*1.1,0.,1.));c=mix(c,P[3],clamp(pow(nv,4.)*nuc*.75+g*vet*.35+k.z*.5,0.,1.));c*=1.22;al*=op;o=vec4(c*al,min(1.,al*den));}`],
// partículas calculadas en la tarjeta: miles de una vez, sin gastar procesador
emi:[VC+`precision highp int;uniform vec3 p0,p1,e,dir;uniform vec4 ven,mo,fi,ta,gi,at;uniform float sd,est,gira;uniform int forma;out vec2 q;out vec4 k;out float d;out float ab;flat out int id6;const float TA=6.2831853;
uint mx(uint v){v=v*747796405u+2891336453u;uint w=((v>>((v>>28u)+4u))^v)*277803737u;return(w>>22u)^w;}vec4 hs(uint i){uint a=mx(i),b=mx(a),c=mx(b),d2=mx(c);return vec4(a,b,c,d2)/4294967295.;}
vec3 en(float s,float vi,vec4 A,vec4 B,vec4 C){float z=A.x*2.-1.,f=A.y*TA,r=sqrt(max(0.,1.-z*z));vec3 u=vec3(cos(f)*r,z,sin(f)*r);vec3 o=mix(p0,p1,B.x)+u*e*pow(B.y,.4);vec3 v=dot(dir,dir)>.01?normalize(dir+vec3(cos(C.x*TA)*C.y,(C.z*2.-1.),sin(C.x*TA)*C.y)*mo.z):u;float D=fi.y>.01?(1.-exp(-fi.y*s))/fi.y:s;vec3 p=o+v*mix(mo.x,mo.y,C.w)*D+vec3(0.,mo.w*mix(.5,1.,B.z)*D-.5*fi.x*s*s,0.);
 if(gi.y>0.){float a=B.w*TA+gi.x*s*(.75+.5*A.z),R=gi.y*mix(.6,1.1,A.w)*max(0.,1.+gi.z*s/vi);p+=vec3(cos(a)*R,0.,sin(a)*R);}p+=fi.z*min(1.,s*2.5)*vec3(sin(s*3.7+A.z*40.),sin(s*2.9+B.z*40.)*.7,cos(s*3.3+C.z*40.));p=mix(p,at.xyz,at.w*pow(s/vi,1.7));if(fi.w>.5&&p.y<.004)p.y=.004;return p;}
void main(){uint i=uint(gl_InstanceID)*4u+uint(sd*65536.);vec4 A=hs(i),B=hs(i+1u),C=hs(i+2u),E=hs(i+3u);float vi=mix(ven.z,ven.w,E.x),s=ven.x-E.y*ven.y;id6=forma;q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;k=vec4(0);d=0.;ab=1.;gl_Position=vec4(9.,9.,9.,1.);if(s<=0.||s>=vi)return;float ed=s/vi;vec3 p=en(s,vi,A,B,C),v=vista(p),w=vista(en(max(0.,s-.018),vi,A,B,C));float r=mix(ta.x,ta.y,E.z*E.z)*mix(ta.z,ta.w,1.-(1.-ed)*(1.-ed));vec2 x=vec2(1,0),h=vec2(r);vec3 dv=v-w;float l=length(dv.xy);
 if(est>0.){if(l>1e-6)x=dv.xy/l;h.x=r+est*l*2.2;h.x=min(h.x,r*26.);}else{float a=E.w*TA+gira*s*(C.x-.5)*2.;x=vec2(cos(a),sin(a));ab=cos(s*gira*(.6+C.y)*.9+C.z*TA);}
 vec2 z=q*h;if(est<=0.&&(forma==3||forma==4||forma==8||forma==9||forma==16))z.y*=max(.16,abs(ab));v.xy+=vec2(x.x*z.x-x.y*z.y,x.y*z.x+x.x*z.y);d=-v.z;k=vec4(ed,A.w,B.w,h.x/r);gl_Position=proy(v);}`,FC+`in vec2 q;in vec4 k;in float d,ab;flat in int id6;uniform float op,luzk,fin;uniform vec2 en2;
float cora(vec2 p){p=vec2(abs(p.x),p.y*1.05+.28);float a=length(p-vec2(.38,.62))-.42;float b=max(p.x+p.y*.0-.0,0.);vec2 z=p-vec2(0.,.0);float e=(z.x*.78-z.y*.62)-.18;return p.y>.62?a:max(min(a,1.),0.)<.0?a:min(a,max(e,-(z.y+.42)));}
void main(){parte(d);float r=length(q),a=0.,ad=.2;vec3 cc=mix(mix(P[3],P[2],smoothstep(0.,.22,k.x)),P[1],smoothstep(.25,.95,k.x+(k.y-.5)*.5)),c=cc,so=mix(P[1],P[2],k.y)*(.62+.5*abs(ab)+.18*k.z);float ap=smoothstep(0.,en2.x,k.x)*(1.-smoothstep(fin,1.,k.x));
 if(id6==0){float w=1.-abs(q.y),l=smoothstep(1.,.1,abs(q.x));a=pow(max(0.,w),2.6)*l;c=mix(cc,P[3],pow(max(0.,w),7.)*l);c*=1.5*luzk;ad=.16;}
 else if(id6==1){float f=.55+.45*sin(t*(18.+k.y*20.)+k.z*40.);a=exp(-r*r*5.)*1.2*f;c=mix(cc,P[3],exp(-r*r*16.));c*=1.45*luzk;ad=.22;}
 else if(id6==2){a=pow(max(0.,1.-r),2.2);c=mix(cc,P[3],pow(max(0.,1.-r),5.))*1.2*luzk;ad=.30;}
 else if(id6==3){vec2 p=q;p.x+=p.y*(k.y-.5)*.7;float e=1.-abs(p.x)*.95-abs(p.y)*(1.1+k.z);if(e<0.)discard;a=smoothstep(0.,.12,e);float f=step(0.,p.y+(k.z-.5)*.6*p.x);c=mix(so*.75,so*1.15+.12,f)+P[3]*(smoothstep(.10,.0,abs(p.y+(k.z-.5)*.6*p.x))*.45+pow(abs(ab),18.)*1.2);c*=luzk;ad=.92;}
 else if(id6==4){float w=.42*sin(3.14159*clamp((q.x+1.)*.5,0.,1.))*(1.12-.35*q.x);float e=w-abs(q.y);if(e<0.)discard;a=smoothstep(0.,.05,e);float ve=smoothstep(.07,.0,abs(q.y))+.5*smoothstep(.42,.5,abs(fract((q.x+abs(q.y)*1.1)*3.)-.5));c=so*(.80+.35*step(0.,q.y*ab))+P[3]*.16*ve;ad=1.;c*=luzk;}
 else if(id6==5){float an=atan(q.y,q.x),s6=abs(sin(an*3.));float br=smoothstep(.10,.0,s6*r)*smoothstep(1.,.75,r);float ra=smoothstep(.10,.0,abs(abs(fract(an*.95493)-.5)*r*1.5-(r-.42)*.55))*step(.42,r)*step(r,.85);a=clamp(br+ra*.8+exp(-r*r*9.)*.9,0.,1.);c=mix(P[2],P[3],.6)*1.1*luzk;ad=.62;}
 else if(id6==6){float f=.45+.55*abs(sin(t*9.*(.6+k.y)+k.z*30.));float x=exp(-abs(q.x)*4.-abs(q.y)*26.)+exp(-abs(q.y)*4.-abs(q.x)*26.);a=(x*1.2+exp(-r*r*22.))*f*smoothstep(1.,.7,max(abs(q.x),abs(q.y)));c=mix(cc,P[3],.55)*1.6*luzk;ad=.14;}
 else if(id6==7){vec2 u=q*.24+vec2(k.y*5.,k.z*3.+k.x*.10);float m=texture(N,u).r*.6+texture(N,u*2.4).r*.4;float dn=1.05-r*.85-(1.-m)*(.6+.5*k.x);a=smoothstep(.0,.5,dn)*.75;vec3 nn=normalize(vec3(q+(texture(M,u*1.5).rg-.5)*1.6,.7));c=mix(P[1],P[2],k.y*.6+.2)*(.50+.62*(.5+.5*dot(nn,L)));ad=1.;c*=luzk;}
 else if(id6==8){float w=.30*pow(max(0.,1.-pow(abs(q.x),2.4)),.6)*(.85+.25*q.x);float e=w-abs(q.y)-.05*step(.30,fract(q.x*5.+abs(q.y)*4.))*step(.12,abs(q.y));if(e<0.&&(abs(q.y)>.02||q.x>0.))discard;a=max(smoothstep(0.,.05,e),.8*step(abs(q.y),.02));c=mix(P[2],P[3],k.y)*(.72+.35*step(0.,q.y*ab))-.12*smoothstep(.04,.0,abs(q.y));ad=1.;c*=luzk;}
 else if(id6==9){float w=.62*pow(max(0.,sin(3.14159*pow(clamp((q.x+1.)*.5,0.,1.),.7))),.7);float e=w-abs(q.y);if(q.x>.72&&abs(q.y)<(q.x-.72)*.8)discard;if(e<0.)discard;a=smoothstep(0.,.08,e);c=mix(P[2],P[1],smoothstep(.6,-1.,q.x))*(.80+.34*abs(ab))+P[3]*.15;ad=1.;c*=luzk;}
 else if(id6==10){float z=abs(r-.8);a=smoothstep(.16,.0,z)+.10*step(r,.8)+exp(-dot(q-vec2(-.35,.4),q-vec2(-.35,.4))*30.);c=mix(P[2],P[3],.4)*1.15*luzk;ad=.35;}
 else if(id6==11){vec2 p=vec2(abs(q.x)*1.12,q.y*1.12+.12);float b=p.y-.62*sqrt(max(0.,p.x))*1.05;float h=p.x*p.x+b*b;if(h>.62)discard;a=smoothstep(.62,.52,h);c=mix(P[1],P[2],smoothstep(-.8,.8,q.y))+P[3]*(smoothstep(.10,.0,length(q-vec2(-.36,.38))-.10))*.7;ad=.95;c*=luzk;}
 else if(id6==12){vec2 p=abs(q);float e=min(max(p.x-.86,p.y-.27),max(p.y-.86,p.x-.27));a=smoothstep(.06,-.04,e);float ha=exp(-max(0.,e)*5.)*.35*step(.0,e);c=mix(P[2],P[3],.45)*1.2*luzk;ad=.5;a=max(a,ha);}
 else if(id6==13){float cu=smoothstep(.34,.28,length(q*vec2(.9,1.5)));float al=abs(sin(t*34.+k.y*20.));vec2 w=vec2(q.x+.05,abs(q.y)*(1.2+1.2*al)-.42);float wi=smoothstep(.46,.36,length(w*vec2(1.5,1.)));vec3 bc=P[0]*.6+P[1]*.25*step(.5,fract(q.x*5.));c=mix(mix(P[2],P[3],.5),bc,cu);c+=P[3]*exp(-length(q-vec2(.26,.0))*14.)*1.4;a=max(cu,wi*.55);ad=.9;c*=luzk;}
 else if(id6==14){float w=1.-abs(q.y);a=pow(max(0.,w),1.5)*smoothstep(1.,.0,abs(q.x));c=mix(P[2],P[3],.6)*1.1*luzk;ad=.35;}
 else if(id6==15){float n=smoothstep(.02,-.04,length((q-vec2(-.28,-.55))*vec2(1.,1.35))-.30);n=max(n,step(abs(q.x+.02),.06)*step(-.55,q.y)*step(q.y,.78));n=max(n,step(abs(q.x-.20),.24)*step(abs(q.y-.66+q.x*.45),.13));a=n;c=mix(P[1],P[2],.5+.5*q.y)*1.25*luzk;ad=.85;}
 else if(id6==16){float e=smoothstep(1.,.93,r);if(r>1.)discard;c=mix(P[1],P[2],.45+.5*q.y)*(.75+.4*abs(ab))+P[3]*(smoothstep(.10,.0,abs(r-.80))*.45+pow(abs(ab),14.)*.9);a=e;ad=1.;c*=luzk;}
 else if(id6==17){float w=.80+.20*sin(atan(q.y,q.x)*3.+k.y*9.)+.08*sin(atan(q.y,q.x)*7.+k.z*9.);if(r>w)discard;vec3 nn=normalize(vec3(q/w,sqrt(max(.02,1.-r*r/(w*w))))+vec3((texture(M,q*.3+k.y*3.).rg-.5)*1.8,0.));a=smoothstep(w,w-.10,r);c=mix(P[1],P[2],k.y)*(.30+.90*max(0.,dot(nn,L)));ad=1.;c*=luzk;}
 else{float h=sqrt(max(0.,1.-r*r));if(r>1.)discard;vec3 nn=vec3(q,h);a=smoothstep(1.,.85,r);c=mix(P[1],P[2],.35+.4*h)*(.6+.5*dot(nn,L))+P[2]*pow(1.-h,2.)*.6+vec3(1)*pow(max(0.,dot(nn,normalize(L+vec3(0,0,1)))),40.)*1.6;ad=.95;c*=luzk;}
 a*=ap*op;if(a<.004)discard;o=vec4(c*a,a*ad);}`],
'''
t=t[:a]+sol+t[b:]
# las imágenes salientes: brillo, desenfoque y mezcla final
t=t.replace("// dos texturas que se repiten sin costuras","""const VL=`#version 300 es
precision highp float;out vec2 u;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,FL=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D A,B;uniform vec2 p;uniform float k,z;
`;
const POST={bri:[VL,FL+`void main(){vec4 a=(textureLod(A,u+p*vec2(-.5,-.5),0.)+textureLod(A,u+p*vec2(.5,-.5),0.)+textureLod(A,u+p*vec2(-.5,.5),0.)+textureLod(A,u+p*vec2(.5,.5),0.))*.25;vec3 c=a.rgb;float m=max(c.r,max(c.g,c.b));float s=clamp((m-.50)/.75,0.,1.);s=s*s*(3.-2.*s);float di=clamp((m-a.a*.55)*1.4,0.,1.);o=vec4(min(c,vec3(3.))*s*(.35+.65*di),1.);}`],
baj:[VL,FL+`void main(){vec3 c=textureLod(A,u,0.).rgb*4.;c+=textureLod(A,u+p*vec2(-1,-1),0.).rgb+textureLod(A,u+p*vec2(1,-1),0.).rgb+textureLod(A,u+p*vec2(-1,1),0.).rgb+textureLod(A,u+p*vec2(1,1),0.).rgb;o=vec4(c/8.,1.);}`],
sub:[VL,FL+`void main(){vec3 c=(textureLod(A,u+p*vec2(-1,0),0.).rgb+textureLod(A,u+p*vec2(1,0),0.).rgb+textureLod(A,u+p*vec2(0,-1),0.).rgb+textureLod(A,u+p*vec2(0,1),0.).rgb)*2.+textureLod(A,u+p*vec2(-1,-1),0.).rgb+textureLod(A,u+p*vec2(1,-1),0.).rgb+textureLod(A,u+p*vec2(-1,1),0.).rgb+textureLod(A,u+p*vec2(1,1),0.).rgb+textureLod(A,u,0.).rgb*4.;o=vec4(c/16.*k,1.);}`],
com:[VL,FL+`void main(){vec4 a=textureLod(A,u,0.);vec3 b=k>0.?textureLod(B,u,0.).rgb*k:vec3(0.);vec3 c=a.rgb+b;float m=max(c.r,max(c.g,c.b));if(m>1.){float w=1.-1./m;c=mix(c/m,vec3(1.),w*.55);}float al=clamp(a.a+max(b.r,max(b.g,b.b))*.28,0.,1.);o=vec4(c,al);}`]};
// dos texturas que se repiten sin costuras""",1)
open('/home/claude/w/'+V,'w',encoding='utf8').write(t)
r(V,[
("antialias:true,depth:true,powerPreference","antialias:false,depth:false,powerPreference"),
("for(const k in PROG)this.pr[k]=this.prog(...PROG[k]);","for(const k in PROG)this.pr[k]=this.prog(...PROG[k]);for(const k in POST)this.pr[k]=this.prog(...POST[k]);this.hf=!!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'));this.hitos=[];this.marcas=[];this.ritmo=1;this.cm=null;this.mov=[0,0,0];this.LV=[1,0,0,0,1,0,0,0,1];this.bf=[0,0,1,0];"),
("const LISTAS=['fuego','azul','fatuo','rosa','lava','oro'];" if False else "LISTAS=['fuego','azul','fatuo','rosa','lava','oro'];","LISTAS=['fuego','azul','fatuo','rosa','lava','oro','oscuro','dragon','hada','psi','toxico','frio','polvo','hierba','espectro','aire'];"),
])
