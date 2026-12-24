// Climas y campos en WebGL2. Las ecuaciones de lluvia, nieve, polvo, niebla de suelo, aurora, escarcha y rayos parten de
// github.com/CK42BB/procedural-weather-threejs (MIT), pasadas a WebGL2 sin three.js y con la cámara de estos escenarios.
const RUIDO=`
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s/.9375;}
float fb2(vec2 p){return vn(p)*.62+vn(p*2.3+7.)*.38;}`;
const CAM=`uniform vec2 R;uniform vec4 C;uniform float t;`;
const VS_LLENO=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}`;
// --- el escenario, con el clima metido en la propia imagen
const FS_FONDO=`#version 300 es
precision highp float;precision highp int;out vec4 o;uniform sampler2D I,Mk;uniform vec4 M;uniform float hayM;${CAM}
uniform vec4 W1,W2,T1,T2;uniform vec3 Vn;uniform float rayo,turno,quieto;uniform vec2 sol;uniform float piso;
${RUIDO}
#define LLUV W1.x
#define NIEV W1.y
#define AREN W1.z
#define SOL W1.w
#define DILU W2.x
#define GRAN W2.y
#define ABRA W2.z
#define VIEN W2.w
#define ELEC T1.x
#define HIER T1.y
#define NIEB T1.z
#define PSIQ T1.w
#define RARO T2.x
#define MAGI T2.y
#define MARA T2.z
#define GRAV T2.w
vec2 uvI(vec2 p){return (p-M.xy)/M.zw;}
vec3 lee(vec2 u){return texture(I,clamp(u,.001,.999)).rgb;}
// rejilla con grosor constante en pantalla
float reja(vec2 q,float g){vec2 d=min(fwidth(q),vec2(.10))+1e-4,a=abs(fract(q-.5)-.5)/d;return 1.-smoothstep(0.,g,min(a.x,a.y))*1.;}
float hexa(vec2 p){p.x*=1.1547;p.y+=mod(floor(p.x),2.)*.5;p=abs(mod(p,1.)-.5);return abs(max(p.x*1.5+p.y,p.y*2.)-1.);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 u=uvI(p);float hy=C.y;
 bool suelo=p.y>hy+2.;float Z=suelo?C.z*C.w/(p.y-hy):400.;vec2 g=vec2((p.x-C.x)*Z/C.z,Z);
 vec4 mk=hayM>.5?texture(Mk,clamp(u,.0,1.)):vec4(u.y>piso?log(min(Z,40.))/6.:mix(1.,.62,smoothstep(0.,piso,u.y)),smoothstep(piso-.01,piso+.03,u.y),0,1);float dz=exp(mk.r*6.);
 float cerca=suelo?smoothstep(40.,9.,Z)*(hayM>.5?smoothstep(.12,.5,mk.g):smoothstep(-.02,.06,u.y-piso+.02)):0.;float fino=smoothstep(24.,9.,Z);float alto=1.-p.y/R.y;
 // --- deformaciones
 float raro=max(RARO,max(MAGI,MARA));
 vec2 du=vec2(0);float cal=max(SOL*.55,ABRA*1.2);if(cal>0.){float k=smoothstep(0.,.12,abs(p.y-hy)/R.y<.16?.12-abs(p.y-hy)/R.y*.75:0.);du+=vec2(fb2(vec2(p.x*.02,p.y*.05+t*2.6))-.5,fb2(vec2(p.x*.03+9.,p.y*.06+t*3.1))-.5)*k*.012*cal;}
 if(PSIQ>0.)du+=PSIQ*.0035*vec2(sin(u.y*34.+t*1.7),cos(u.x*30.-t*1.3));
 if(RARO>0.){vec2 q=u-vec2(.5,.45);float r=length(q),a=RARO*(.16*sin(t*.55)*smoothstep(.75,.0,r)+.012*sin(r*26.-t*2.4));du+=mat2(cos(a),sin(a),-sin(a),cos(a))*q-q+RARO*.004*vec2(sin(u.y*18.+t),sin(u.x*16.-t*1.2));}
 if(mk.b>.02&&quieto<.5){float w=fb2(vec2(u.x*5.-t*(.35+VIEN*.8+DILU*.5),u.y*3.));du+=vec2((w-.5)*.0042+sin(t*2.1+u.x*70.+u.y*40.)*.0006,0.)*mk.b*(1.+2.*max(max(VIEN,DILU),AREN));}
 float mojo=max(LLUV,DILU);float sS=hayM>.5?smoothstep(.15,.6,mk.g)*step(hy,p.y):suelo?smoothstep(-.03,.07,u.y-piso):0.;
 vec3 c=lee(u+du);if(raro>0.){float k=.0035*raro;c.r=lee(u+du*1.35+vec2(k,0)).r;c.b=lee(u+du*.65-vec2(k,0)).b;}
 vec3 base=c;
 // --- lluvia: luz de tormenta, suelo mojado que refleja y charcos
 if(mojo>0.){float gr=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(gr),c,.55)*vec3(.62,.72,.86),mojo*(.78+.1*DILU));
  if(suelo){float n=fbm(g*vec2(.42,.42));float ch=smoothstep(.5-.14*DILU,.62,n)*smoothstep(.2,.7,mk.g);vec2 rz=vec2(0);for(int i=0;i<3;i++){float fi=float(i);vec2 q=g*1.7+fi*vec2(3.7,1.9),id=floor(q);float hh=h2(id+fi*17.);float fa=fract(t*1.25+hh*7.);vec2 ce=id+.5+(vec2(h2(id+3.3+fi),h2(id+8.1+fi))-.5)*.6;float d=length((q-ce)*vec2(1.,.8));float an=sin((d-fa*.55)*48.)*smoothstep(.09,.0,abs(d-fa*.55))*(1.-fa);rz+=(q-ce)/(d+.01)*an;}
   vec2 ru=vec2(u.x,2.*uvI(vec2(0,hy)).y-u.y)+vec2(rz.x*.006,rz.y*.02)*min(1.,9./Z)+vec2(fb2(g*vec2(2.,5.)+t*.6)-.5,0.)*.006;
   vec3 rf=lee(ru)*vec3(.66,.78,.95);float fr=mix(.16,.62,smoothstep(3.,30.,Z));c*=mix(1.,.72,mojo*sS);c=mix(c,rf*(.72+.3*DILU),sS*mojo*(ch*(.35+fr*.6)+.12*fr));c+=sS*mojo*ch*dot(abs(rz),vec2(.5))*.22*min(1.,10./Z);}
  // nubes de tormenta
  float ny=smoothstep(.0,1.,(hy-p.y)/hy);vec2 q=vec2((p.x-C.x)/C.z,1.)/(.16+ (hy-p.y)/C.z*1.5);if(p.y<hy){float n=fbm(q*1.1+vec2(t*.05,t*.02)),n2=fbm(q*2.3+n+vec2(-t*.07,3.));float cu=smoothstep(.28,.75,n*.65+n2*.45);vec3 nc=mix(vec3(.13,.16,.22),vec3(.42,.47,.55),n2*n2*1.3);nc+=rayo*vec3(.75,.8,1.)*smoothstep(.35,.8,n2)*1.1;c=mix(c,nc,mojo*cu*smoothstep(.02,.35,ny)*(hayM>.5?smoothstep(.55,.9,mk.r):.75)*(.8+.2*DILU));}
  // cortinas de agua a lo lejos
  float cor=fb2(vec2(p.x*.012+p.y*.003*(1.+DILU),p.y*.0016-t*2.2)*vec2(1.,1.));c=mix(c,vec3(.5,.58,.68)*(1.+rayo),mojo*(.12+.3*DILU)*(.4+.6*cor)*smoothstep(.12,.75,mk.r));c+=rayo*base*vec3(.6,.7,1.)*.55;}
 // --- nieve: cuaja más cada turno
 float ni=max(NIEV,GRAN*.75);if(ni>0.){float gr=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(gr),c,.6)*vec3(.86,.95,1.1)+.05,ni*.65);float n=suelo?fbm(g*vec2(.55,.5)+4.)*.7+fbm(g*2.6)*.3:fbm(u*vec2(26.,22.));float cu=clamp(turno*.15-.06,0.,.74);float k=smoothstep(1.-cu,1.-cu+.16,n+.22*mk.g)*smoothstep(.25,.8,mk.g);float re=suelo?fb2(g*vec2(1.1,2.2)):n;vec3 sn=mix(vec3(.56,.68,.86),vec3(.90,.94,.99),clamp(gr*.95+.75*(re-.35),0.,1.));sn+=step(.9965,h2(floor(p*.7)))*.3*k;c=mix(c,sn,k*NIEV);
  float bl=fb2(vec2(p.x*.004-t*(.35+GRAN),p.y*.011+t*.1));c=mix(c,vec3(.80,.87,.96),ni*(.08+.42*bl)*smoothstep(.1,.8,mk.r));}
 // --- arena
 if(AREN>0.){vec2 q=vec2(p.x*.0026/(R.y*.0014)-t*.95,p.y*.006/(R.y*.0014));float n=fbm(q+vec2(0.,fb2(q*.7+t*.2)));float n2=fb2(q*vec2(1.6,3.)-vec2(t*1.3,0.));float gr=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(gr),c,.45)*vec3(1.12,.86,.55),AREN*.85);float de=clamp(.16+smoothstep(.0,.85,mk.r)*.72+(n-.5)*.75,0.,.93);vec3 ac=mix(vec3(.62,.40,.19),vec3(.93,.74,.46),n*.75+n2*.35);c=mix(c,ac,AREN*de);if(suelo){float s=smoothstep(.55,.95,fb2(vec2(g.x*.55-t*7.,g.y*1.6+sin(g.x*.8)*.3)));c=mix(c,vec3(.95,.78,.52),sS*AREN*s*.5*min(1.,14./Z));}}
 // --- sol
 float so=max(SOL,ABRA);if(so>0.){vec2 s=(p-sol*R)/R.y;float r=length(s),a=atan(s.y,s.x);float ra=fb2(vec2(a*9.,t*.12))*.6+fb2(vec2(a*23.+4.,-t*.17))*.4;c=mix(c,c*mix(vec3(1.14,1.05,.84),vec3(1.24,.92,.62),ABRA)+vec3(.05,.03,0.)*(1.+ABRA),so*.9);c+=so*(exp(-r*4.2)*vec3(1.,.82,.5)*.75+exp(-r*16.)*vec3(1.,.95,.8)*1.5);c+=so*smoothstep(.45,.95,ra)*exp(-r*1.15)*vec3(1.,.84,.5)*(.36+.18*ABRA);c+=so*vec3(1.,.75,.4)*.11*exp(-abs(p.y-hy)/R.y*13.);}
 // --- turbulencias
 if(VIEN>0.)c=mix(c,c*vec3(.86,1.02,1.06)+.03,VIEN*.6);
 // --- campos
 float on=.5+.5*sin(t*2.);
 if(ELEC>0.&&suelo){vec2 q=g*.62;float n=fbm(q+vec2(t*.13,-t*.09)),m=fbm(q*1.9+n*1.7-vec2(t*.21,0.));float l=pow(1.-abs(2.*n-1.),18.)+.7*pow(1.-abs(2.*m-1.),22.);float pu=.55+.45*sin(length(g-vec2(0.,9.))*1.6-t*5.);c=mix(c,min(c,vec3(.62))*vec3(.46,.40,.20)+vec3(.15,.11,.0),ELEC*cerca*.86);c+=ELEC*cerca*mix(.45,1.,fino)*(l*(.7+pu)*vec3(1.,.86,.22)+pow(l,3.)*vec3(.9,.95,1.)+.12*pu*vec3(1.,.8,.1));}
 if(ELEC>0.&&!suelo)c=mix(c,c*vec3(1.02,.98,.78),ELEC*.6);
 if(HIER>0.&&suelo){float n=fbm(g*.8);vec3 gc=mix(vec3(.09,.27,.05),vec3(.32,.56,.12),n);gc*=.7+.5*dot(c,vec3(.33));c=mix(c,gc,HIER*cerca*.86*smoothstep(0.,.35,HIER*1.4-.4*n));c+=HIER*cerca*vec3(.2,.6,.15)*pow(max(0.,sin(length(g-vec2(0.,9.))*.7-t*1.4)),10.)*.3;}
 if(NIEB>0.){vec2 q=g*vec2(.28,.2),q2=vec2((p.x-C.x)/R.y*3.,(p.y-hy)/R.y*9.);float n=mix(fbm(q2+vec2(t*.12,t*.02)),fbm(q+vec2(t*.10,t*.03)),fino),m=mix(fbm(q2*1.7-vec2(t*.09,0.)+n),fbm(q*2.1-vec2(t*.07,0.)+n),fino);float he=suelo?mix(.62,1.,smoothstep(3.,20.,Z)):smoothstep(hy*.18,hy,p.y);vec3 nc=mix(vec3(.93,.62,.83),vec3(1.,.90,.98),m);c=mix(c,nc,NIEB*clamp(he*(.22+.75*n*m*2.),0.,.86));c+=NIEB*vec3(.10,.02,.07);}
 if(PSIQ>0.){float gr=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(gr),c,.35)*vec3(.95,.58,1.15),PSIQ*.62);if(suelo){float d=length((g-vec2(0.,9.))*vec2(1.,1.25));float a=atan(g.y-9.,g.x);float w=sin(d*3.1-t*2.7+sin(a*3.+t)*.8);float l=smoothstep(.86,1.,w)+fino*.5*smoothstep(.93,1.,sin(d*7.3+t*1.9+n1(a)));c=mix(c,vec3(.36,.10,.55),PSIQ*cerca*.45);c+=PSIQ*cerca*l*mix(.22,1.,fino)*vec3(.95,.42,1.)*.75+PSIQ*cerca*.10*vec3(.8,.3,1.)*fbm(g+t*.3);}}
 // --- habitaciones: una caja en el espacio, con sus paredes dibujadas
 if(raro>0.){vec3 d=normalize(vec3((p.x-C.x)/C.z,(hy-p.y)/C.z,1.));float gi=RARO*.10*sin(t*.5);d.xy=mat2(cos(gi),sin(gi),-sin(gi),cos(gi))*d.xy;vec3 oo=vec3(0.,C.w,0.);vec3 lo=vec3(-6.5,0.,-2.),hi=vec3(6.5,6.6,17.);vec3 tt=max((lo-oo)/d,(hi-oo)/d);float k=min(tt.x,min(tt.y,tt.z));vec3 q=oo+d*k;q+=RARO*.22*sin(q.yzx*1.3+t*vec3(1.1,1.4,.9));vec2 w=k==tt.x?q.zy:k==tt.y?q.xz:q.xy;float su=k==tt.y&&d.y<0.?.75:1.;
  float l;vec3 co;if(MARA>=RARO&&MARA>=MAGI){vec2 v=w*.62;float hx=hexa(v),aw=fwidth(v.x)*2.2;l=1.-smoothstep(aw*.6,aw*2.2,hx);co=mix(vec3(.25,.75,1.),vec3(.7,1.,1.),on);}else if(MAGI>=RARO){vec2 v=mat2(.707,.707,-.707,.707)*w*.8;l=reja(v,1.5);co=mix(vec3(1.,.45,.75),vec3(1.,.85,.4),.5+.5*sin(w.x+t));l+=smoothstep(.985,1.,h2(floor(v)+floor(t*.8)))*.7;}else{l=reja(w*.78,1.6);co=mix(vec3(.98,.36,.86),vec3(.52,.42,1.),.5+.5*sin(w.x*.5+w.y*.7+t*1.3));float ce=h2(floor(w*.78)+floor(t*.5+h2(floor(w*.78))*3.));l+=smoothstep(.86,1.,ce)*.38;}
  float re=smoothstep(26.,4.,k)*.6+.4;float gl=0.;if(RARO>0.){vec2 a=abs(fract(w*.78-.5)-.5);gl=exp(-min(a.x,a.y)*9.);}vec3 os=mix(c,vec3(dot(c,vec3(.33))),.45)*mix(vec3(.50,.34,.78),co,.18);c=mix(c,os,raro*.80);c+=raro*su*re*(l*co*1.25+pow(l,2.)*.45+gl*co*.34);c+=raro*.07*co;}
 if(GRAV>0.){float v=fb2(vec2(p.x*.05,p.y*.004+t*3.));c=mix(c,c*vec3(.62,.52,.86),GRAV);c+=GRAV*vec3(.55,.35,1.)*smoothstep(.70,1.,v)*.55;if(suelo){float d=length((g-vec2(0.,9.))*vec2(1.,1.25));c+=GRAV*cerca*mix(.2,1.,fino)*vec3(.6,.35,1.)*smoothstep(.86,1.,sin(d*2.6+t*4.))*.8;}}
 o=vec4(c,1);}`.replace('n1(a)','a*2.');
// --- por delante de los Pokémon: niebla baja, escarcha, gotas en el cristal, destellos
const FS_VELO=`#version 300 es
precision highp float;precision highp int;out vec4 o;${CAM}uniform vec4 W1,W2,T1,T2;uniform float rayo,turno;uniform vec2 sol;
${RUIDO}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 u=p/R;vec4 s=vec4(0);float hy=C.y;vec2 ce=u*2.-1.;float bo=max(abs(ce.x),abs(ce.y));
 float ni=max(W1.y,W2.y*.7);if(ni>0.){float li=mix(1.18,.62,clamp(ni*(.35+turno*.11),0.,1.));vec2 q=p/R.y;float n=fbm(q*9.);float f=smoothstep(li,li+.34,bo+(n-.5)*.42);float cr=pow(1.-abs(2.*fbm(q*22.+n*2.)-1.),5.);float a=f*(.42+.5*cr)*ni;s=vec4(vec3(.86,.94,1.)*a,a*.92);}
 float ar=W1.z;if(ar>0.){vec2 q=vec2(u.x*2.*R.x/R.y-t*1.5,u.y*4.);float n=fbm(q+fb2(q*.6));float a=ar*clamp((n-.46)*1.15,0.,.46);s=s*(1.-a)+vec4(vec3(.90,.68,.38)*a,a);}
 float nb=T1.z;if(nb>0.){float h=smoothstep(.52,1.,u.y);float n=fbm(vec2(u.x*3.*R.x/R.y-t*.10,u.y*5.+t*.02));float a=nb*h*clamp(n*1.25-.28,0.,.62);s=s*(1.-a)+vec4(vec3(1.,.83,.95)*a,a);}
 float di=W2.x;if(di>0.){vec2 q=p/R.y*9.;for(int k=0;k<2;k++){vec2 id=floor(q);float h=h2(id+float(k)*31.);if(h>.90){float ci=floor(t*.22+h*9.),fa=fract(t*.22+h*9.);vec2 c=id+.5+(vec2(h2(id+ci),h2(id+ci+5.))-.5)*.55;c.y+=smoothstep(.55,1.,fa)*.35;vec2 d=(q-c)*vec2(1.,.82);float r=.10+.13*h2(id+ci+9.),l=length(d)/r;float a=smoothstep(1.,.82,l)*(1.-smoothstep(.8,1.,fa))*di;float bz=smoothstep(.55,1.,l);float br=smoothstep(.42,.0,length(d/r-vec2(-.35,-.42)));vec3 cg=mix(vec3(.62,.72,.84),vec3(.08,.11,.17),bz*step(d.y,0.))+br;float al=a*(.16+.45*bz+.8*br);s=s*(1.-al)+vec4(cg*al,al);}q=q*1.7+4.;}}
 float so=max(W1.w,W2.z);if(so>0.){vec2 S=sol*R,m=R*.5;vec2 v=m-S;vec3 l=vec3(0);for(int i=0;i<6;i++){float k=.35+float(i)*.31;vec2 c=S+v*k*1.25;float r=R.y*(.022+.045*h1(float(i)*3.7));vec2 d=abs(p-c)/r;float hx=max(d.x*.866+d.y*.5,d.y);float a=smoothstep(1.,.93,hx)*(.35+.65*smoothstep(.3,1.,hx));l+=a*mix(vec3(1.,.7,.3),vec3(.5,.9,.7),h1(float(i)))*.13;}float r=length((p-S)/R.y);float an=atan(p.y-S.y,p.x-S.x);l+=vec3(1.,.86,.6)*exp(-r*2.6)*.30*(.75+.25*vn(vec2(an*8.,t*.2)));s.rgb+=l*so;s.a=max(s.a,0.);}
 float e=T1.x;if(e>0.)s.rgb+=e*vec3(1.,.85,.2)*.05*smoothstep(.6,1.,bo);float ps=T1.w;if(ps>0.)s.rgb+=ps*vec3(.7,.3,1.)*.10*smoothstep(.55,1.1,bo);
 float rr=max(T2.x,max(T2.y,T2.z));if(rr>0.){float a=rr*.34*smoothstep(.62,1.25,length(ce));s=s*(1.-a)+vec4(vec3(.16,.05,.28)*a,a);}
 float mo=max(W1.x,W2.x);if(mo>0.){float a=mo*.22*smoothstep(.6,1.35,length(ce));s=s*(1.-a)+vec4(vec3(.03,.05,.10)*a,a);s.rgb+=rayo*vec3(.7,.78,1.)*.16;}
 o=s;}`;
// --- partículas: todo se calcula en la tarjeta gráfica con el número de cada una
const VS_PART=`#version 300 es
precision highp float;precision highp int;${CAM}uniform int modo;uniform vec2 capa;uniform vec4 par;uniform float viento,N,fuerza;out vec2 q;out vec4 k;flat out float sd;
float h1(float n){return fract(sin(n)*43758.5453);}
vec4 h4(float n){return fract(sin(vec4(n,n+17.3,n+41.7,n+93.1)*vec4(1.,1.31,.77,1.13)*12.9898)*43758.5453);}
vec2 pr(vec3 p){return vec2(C.x+C.z*p.x/p.z,C.y+C.z*(C.w-p.y)/p.z);}
void sale(vec2 s){gl_Position=vec4(s.x/R.x*2.-1.,1.-s.y/R.y*2.,0,1);}
void main(){float id=float(gl_InstanceID);vec4 h=h4(id*1.618+.37);sd=h.w;vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;q=c;k=vec4(1);
 float z=capa.x+(capa.y-capa.x)*pow(h.x,.72);float ex=(R.x*.5/C.z+.12)*z;float yt=C.w+C.y/C.z*z+.8;
 if(id>=N*fuerza){gl_Position=vec4(2,2,0,1);return;}
 if(modo==0){ // lluvia
  float v=par.x*(.82+.36*h.w);float y=mod(h.z*yt-v*t,yt);float w=viento;float x=mod((h.y*2.-1.)*ex+w*(yt-y)/v+ex,2.*ex)-ex;float L=v*par.y;vec3 a=vec3(x,y,z),b=vec3(x-w/v*L,y+L,z);vec2 A=pr(a),B=pr(b),d=normalize(B-A+1e-4),n=vec2(-d.y,d.x);float g=max(.75,C.z*.0042/z);sale(mix(A,B,c.y*.5+.5)+n*c.x*g);k=vec4(vec3(.78,.86,.98),clamp(par.z*(.55+.6*h.w)*min(1.,4.2/sqrt(z)*.6),0.,.75)*smoothstep(capa.y,capa.y*.6,z));}
 else if(modo==1){ // nieve
  float v=par.x*(.6+.8*h.w);float ti=t+h.w*8.;float y=mod(h.z*yt-v*t,yt);float fl=sin(ti*(1.5+h.w*2.)+h.y*6.)*.28+cos(ti*(1.+h.w)*.9+h.x*9.)*.18;float x=mod((h.y*2.-1.)*ex+viento*(t*.55+(yt-y)*.3)+fl+ex,2.*ex)-ex;vec2 s=pr(vec3(x,y,z));float r=max(1.1,C.z*par.y*(.55+.9*h.x*h.w+.3)/z);sale(s+c*r);k=vec4(1.,1.,1.,par.z*mix(1.,.42,smoothstep(12.,34.,r)));}
 else if(modo==2){ // granizo: cae, rebota y se queda un momento
  float T=1.15+.5*h.w,f=t/T+h.z*7.,ci=floor(f),u=fract(f);vec4 g=h4(id*2.7+ci*5.13);z=capa.x+(capa.y-capa.x)*pow(g.x,.8);ex=(R.x*.5/C.z+.1)*z;yt=C.w+C.y/C.z*z+.8;float x=(g.y*2.-1.)*ex,y;if(u<.5){y=yt*(1.-u*2.);x-=viento*.12*(1.-u*2.);}else if(u<.72){float b=(u-.5)/.22;y=(.16+.34*g.w)*4.*b*(1.-b);x+=(g.z-.5)*b*.7;}else if(u<.84){float b=(u-.72)/.12;y=.07*4.*b*(1.-b);x+=(g.z-.5)*(.7+b*.25);}else{y=0.;x+=(g.z-.5)*.95;}
  vec2 s=pr(vec3(x,y,z));float r=max(1.3,C.z*par.y*(.6+.8*g.w)/z);vec2 e=u<.5?vec2(1.,1.9):vec2(1.);sale(s+c*r*e+vec2(0,-r));k=vec4(.88,.95,1.,smoothstep(1.,.92,u)*.95);}
 else if(modo==3){ // arena: hilos que van con el viento
  float v=par.x*(.6+.8*h.w);float y=(h.z*h.z*1.15)*yt+sin(t*2.+h.y*20.)*.12;float x=mod((h.y*2.-1.)*ex+v*t+ex,2.*ex)-ex;y+=sin(x*.7+t*1.3+h.w*6.)*.22;vec2 A=pr(vec3(x,y,z)),B=pr(vec3(x-v*par.y,y-cos(x*.7+t*1.3+h.w*6.)*.02,z));vec2 d=normalize(B-A+1e-4),n=vec2(-d.y,d.x);float g=max(.7,C.z*.006/z);sale(mix(A,B,c.y*.5+.5)+n*c.x*g);k=vec4(mix(vec3(.80,.56,.28),vec3(1.,.86,.60),h.x),par.z*(.4+.6*h.w));}
 else if(modo==4){ // salpicaduras en el suelo
  float T=.42+.25*h.w,f=t/T+h.z*9.,ci=floor(f),u=fract(f);vec4 g=h4(id*3.1+ci*7.77);z=3.4+(capa.y-3.4)*g.x*g.x;ex=(R.x*.5/C.z+.05)*z;vec2 s=pr(vec3((g.y*2.-1.)*ex,0.,z));float r=C.z*par.y*(.6+.7*g.w)/z;q=vec2(c.x,c.y*2.2-1.2);sale(s+vec2(c.x*r,(c.y*2.2-1.2)*r*.62));k=vec4(u,g.w,min(1.,r/5.),1.-u);}
 else if(modo==5){ // motas que flotan: polen, pavesas, chispas, estrellas
  float v=par.x*(.5+h.w);float y=mod(h.z*yt*par.w+v*t,yt*par.w);if(par.x<0.)y=yt*par.w-mod(h.z*yt*par.w-v*t,yt*par.w);float x=mod((h.y*2.-1.)*ex+viento*t*(.6+.5*h.x)+sin(t*(.6+h.w)+h.x*9.)*.35+ex,2.*ex)-ex;vec2 s=pr(vec3(x,y,z));float r=max(1.6,C.z*par.y*(.5+h.w)/z);sale(s+c*r);float pa=.5+.5*sin(t*(1.6+3.*h.w)+h.y*30.);k=vec4(0,0,0,par.z*mix(.35,1.,pa*pa)*smoothstep(1.,.75,y/(yt*par.w)));}
 else if(modo==6){ // hojas que giran
  float v=par.x*(.6+.7*h.w);float y=mod(h.z*yt-v*t,yt);float x=mod((h.y*2.-1.)*ex+viento*t*(.8+.4*h.x)+sin(t*1.4+h.x*9.)*.6+ex,2.*ex)-ex;y+=sin(t*1.9+h.w*7.)*.18;vec2 s=pr(vec3(x,y,z));float r=C.z*par.y*(.7+.6*h.w)/z,a=t*(1.+2.*h.x)*(h.w>.5?1.:-1.)+h.y*6.,b=cos(t*(1.7+2.*h.w)+h.z*6.);vec2 e=vec2(c.x,c.y*(.25+.6*abs(b))*.62);sale(s+mat2(cos(a),sin(a),-sin(a),cos(a))*e*r);k=vec4(b,h.w,h.x,1.);}
 else if(modo==7){ // rachas de viento
  float v=par.x*(.7+.6*h.w);float y=yt*(.06+.94*h.z);float L=par.y*(.5+h.w);float x=mod((h.y*2.-1.)*ex*1.3+v*t*sign(viento)+ex*1.6,3.2*ex)-1.6*ex;float s=c.y*.5+.5;float yy=y+sin((x+s*L)*.8+h.x*9.)*.24;vec2 A=pr(vec3(x+s*L,yy,z));float g=max(1.2,C.z*.012/z);sale(A+vec2(0,c.x*g));q=vec2(c.x,s*2.-1.);k=vec4(.92,1.,1.,par.z*(.35+.65*h.x));}
}`;
const FS_PART=`#version 300 es
precision highp float;precision highp int;out vec4 o;in vec2 q;in vec4 k;flat in float sd;uniform int modo;uniform vec3 tinte,tinte2;uniform float luz;uniform float suma;
void main(){vec3 c=k.rgb;float a=0.;
 if(modo==0){a=k.a*(1.-abs(q.x))*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.6,q.y);c*=1.+luz;}
 else if(modo==1){float d=length(q);a=k.a*smoothstep(1.,.25,d);c=mix(vec3(.80,.88,1.),vec3(1.),smoothstep(.9,.0,d));}
 else if(modo==2){vec2 p=abs(q*vec2(1.,1.));float d=max(p.x*.866+p.y*.5,p.y);a=k.a*smoothstep(1.,.86,d);float b=dot(normalize(vec3(q,.8)),normalize(vec3(-.5,-.7,.6)));c=mix(vec3(.55,.70,.90),vec3(1.),b*.7+.35)+smoothstep(.35,.0,length(q+vec2(.3,.35)))*.5;}
 else if(modo==3){a=k.a*(1.-abs(q.x))*(1.-abs(q.y));}
 else if(modo==4){float u=k.x;vec2 e=vec2(q.x,q.y*1.0);float s=0.;vec2 g=vec2(q.x,(q.y+.0)/.45);float d=length(g);s=smoothstep(.16,.0,abs(d-u*.95))*(1.-u)*step(-.55,q.y);for(int i=0;i<4;i++){float f=float(i)-1.5;vec2 pp=vec2(f*.36*(.4+u)+(k.y-.5)*.2,-(2.6*u*(1.-u)*(.8+.35*sin(f*3.+k.y*9.)))*1.35);s+=smoothstep(.15,.03,length(q-pp))*(1.-u);}c=vec3(.86,.93,1.);a=clamp(s,0.,1.)*.75*k.z;}
 else if(modo==5){float d=length(q);float n=smoothstep(1.,.0,d);a=k.a*(n*n*.55+smoothstep(.35,.1,d));c=mix(tinte,tinte2,sd);}
 else if(modo==6){float d=q.x*q.x+pow(abs(q.y),1.4)*(1.+abs(q.x));a=smoothstep(1.,.85,d);c=mix(tinte,tinte2,sd)*(.62+.5*abs(k.x));c*=1.-.25*smoothstep(.10,.0,abs(q.y));}
 else if(modo==7){a=k.a*(1.-q.x*q.x)*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.5,q.y);}
 o=vec4(c*a,a*(1.-suma));}`;
// --- hierba de verdad: briznas curvas que crecen y se mecen con las rachas
const VS_HIER=`#version 300 es
precision highp float;precision highp int;${CAM}uniform vec2 capa;uniform float N,crece,racha,hayM;uniform vec4 M;uniform sampler2D Mk;out vec3 co;out float al;
${RUIDO}
void main(){float id=float(gl_InstanceID);float f=id/N;float a=h1(id*1.37+.2),b=h1(id*2.11+7.),d=h1(id*.77+3.),e=h1(id*3.3+1.);
 float z=exp(mix(log(capa.y),log(capa.x),f))+(a-.5)*.25*capa.y*.05;float ex=(R.x*.5/C.z+.1)*z;float x=(b*2.-1.)*ex;vec2 g=vec2(x,z);
 float cl=vn(g*1.3)*.6+vn(g*3.7)*.4;float H=(.11+.17*d*d+.10*cl)*crece*smoothstep(0.,.6,crece*1.6-e*.6);
 int v=gl_VertexID;float s=min(float(v>>1)/4.,1.);float la=v==8?0.:(v&1)==0?-1.:1.;
 float ra=vn(vec2(g.x*.35-t*racha*.9,g.y*.35+t*.2))*1.5+.25*sin(t*3.+id);float yaw=a*6.283;vec2 le=vec2(cos(yaw),sin(yaw))*(.35+.5*e)+vec2(1.,.1)*ra*(.35+.25*racha);
 vec3 p=vec3(x,0.,z)+vec3(le.x,0.,le.y)*H*s*s*.62;p.y=H*s*(1.-.22*dot(le,le)*s*s);float w=(.0062+.005*d)*(1.-s*s*.85)*(1.+z*.035);
 vec2 P=vec2(C.x+C.z*p.x/p.z,C.y+C.z*(C.w-p.y)/p.z);P.x+=la*max(.55,w*C.z/z)*(.55+.45*abs(sin(yaw)));
 vec3 c0=mix(vec3(.06,.20,.04),vec3(.10,.30,.06),d),c1=mix(vec3(.38,.62,.12),vec3(.68,.82,.22),cl*.8+e*.3);if(e>.94)c1=vec3(.85,.80,.42);co=mix(c0,c1,s*.95+.05)*(.80+.35*ra*s);co=mix(co,vec3(.52,.68,.45),smoothstep(12.,44.,z)*.55);al=smoothstep(capa.y,capa.y*.7,z);
 gl_Position=vec4(P.x/R.x*2.-1.,1.-P.y/R.y*2.,0,1);
 // solo nace donde de verdad hay suelo: ni en el agua ni en las paredes
 if(hayM>.5){vec2 b=(vec2(C.x+C.z*x/z,C.y+C.z*C.w/z)-M.xy)/M.zw;if(b.y<1.&&(textureLod(Mk,clamp(b,.001,.999),1.).g<.42||textureLod(Mk,clamp(b-vec2(0.,.006),.001,.999),1.).g<.42))gl_Position=vec4(2,2,0,1);}}`;
const FS_HIER=`#version 300 es
precision mediump float;in vec3 co;in float al;out vec4 o;void main(){o=vec4(co*al,al);}`;
// --- rayos: línea quebrada con brillo
const VS_RAYO=`#version 300 es
precision highp float;precision highp int;uniform vec2 R;in vec4 a;out vec2 q;void main(){q=a.zw;gl_Position=vec4(a.x/R.x*2.-1.,1.-a.y/R.y*2.,0,1);}`;
const FS_RAYO=`#version 300 es
precision highp float;precision highp int;in vec2 q;out vec4 o;uniform vec3 tinte;uniform float luz;void main(){float d=abs(q.x);float n=smoothstep(.16,.05,d),g=pow(max(0.,1.-d),3.);vec3 c=vec3(1.)*n+tinte*g*.8;o=vec4(c*luz*q.y,0.);}`;
// --- aurora (Velo Aurora)
const FS_AUR=`#version 300 es
precision highp float;precision highp int;out vec4 o;${CAM}uniform vec2 lados;${RUIDO}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 s=vec3(0);for(int l=0;l<2;l++){float w=l==0?lados.x:lados.y;if(w<=0.)continue;vec2 c=l==0?vec2(R.x*.27,R.y*.84):vec2(R.x*.74,R.y*.58);float es=R.y*(l==0?.70:.50);vec2 q=(p-c)/es;for(int i=0;i<3;i++){float f=float(i);float x=q.x+.10*sin(q.y*3.+t*.9+f*2.)+(f-1.)*.05;float ba=.05*sin(x*7.+t*1.1+f*1.7)+.05*f;float y=-(q.y-ba);float co=exp(-x*x*9.)*smoothstep(-.10,.16,y)*smoothstep(1.05,.10,y);float ra=.45+.55*vn(vec2(x*26.+sin(t*.5+f)*2.,t*.4+f*5.));vec3 cc=mix(vec3(.15,.85,.55),mix(vec3(.35,.7,1.),vec3(.95,.45,1.),smoothstep(.45,.95,y)),smoothstep(.12,.55,y));s+=cc*co*ra*w*.42;}}o=vec4(s,0.);}`;
function prog(g,v,f){const s=(t,x)=>{const h=g.createShader(t);g.shaderSource(h,x);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(h)+x.split('\n').length);return h};const p=g.createProgram();g.attachShader(p,s(g.VERTEX_SHADER,v));g.attachShader(p,s(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())throw Error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i);u[a.name]=[g.getUniformLocation(p,a.name),a.type]}
 return{p,pon(o){for(const k in o){const l=u[k];if(!l)continue;const x=o[k];switch(l[1]){case g.FLOAT:g.uniform1f(l[0],x);break;case g.FLOAT_VEC2:g.uniform2fv(l[0],x);break;case g.FLOAT_VEC3:g.uniform3fv(l[0],x);break;case g.FLOAT_VEC4:g.uniform4fv(l[0],x);break;default:g.uniform1i(l[0],x)}}}}}
const IMG=1680/941;
// qué hay en cada escenario cuando no hace nada especial: sol[x,y] y vida propia
export const VIDA={bosque:{hz:.384,sol:[.22,.02],polen:1,hojas:1},playa:{hz:.373,sol:[.86,.05],brillo:1},volcan:{hz:.376,sol:[.5,.1],pavesas:1},nieve:{hz:.380,sol:[.72,.08],copos:1},canon:{hz:.376,sol:[.14,.03],polvo:1},cueva:{hz:.384,sol:[.5,0],luces:[[.55,.85,1],[1,.55,.95]]},neon:{hz:.384,sol:[.5,.02],luces:[[1,.35,.8],[.3,.95,1]]},cielo:{hz:.404,sol:[.80,.04],brillo:1},estadio:{hz:.361,sol:[.18,.02],brillo:1}};
export function crea(caja,{atras,delante,img,img4,mapa,escena='bosque',calma=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
 const cs=[document.createElement('canvas'),document.createElement('canvas')];cs[0].className='clima6 atras6';cs[1].className='clima6 delante6';
 const gs=cs.map((c,i)=>c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'}));if(!gs[0]||!gs[1])return null;
 const vida=VIDA[escena]||{sol:[.7,.05]},hz=vida.hz||.40,piso=vida.piso||hz+.01;let P;try{P=gs.map((g,i)=>({f:prog(g,VS_LLENO,i?FS_VELO:FS_FONDO),p:prog(g,VS_PART,FS_PART),...i?{}:{r:prog(g,VS_RAYO,FS_RAYO),a:prog(g,VS_LLENO,FS_AUR)},h:prog(g,VS_HIER,FS_HIER)}))}catch(e){console.warn('Clima',e);return null}
 (atras||caja).append(cs[0]);(delante||caja).append(cs[1]);
 const g0=gs[0],tex=[null,null];const carga=(url,u)=>new Promise(r=>{if(!url)return r(false);const im=new Image;im.onload=()=>{if(muerto||g0.isContextLost())return r(false);const x=g0.createTexture();g0.activeTexture(g0.TEXTURE0+u);g0.bindTexture(g0.TEXTURE_2D,x);let s=im;const mx=Math.min(g0.getParameter(g0.MAX_TEXTURE_SIZE),4096);if(im.width>mx){s=document.createElement('canvas');s.width=mx;s.height=Math.round(im.height*mx/im.width);s.getContext('2d').drawImage(im,0,0,s.width,s.height)}g0.texImage2D(g0.TEXTURE_2D,0,g0.RGBA,g0.RGBA,g0.UNSIGNED_BYTE,s);g0.generateMipmap(g0.TEXTURE_2D);g0.texParameteri(g0.TEXTURE_2D,g0.TEXTURE_MIN_FILTER,g0.LINEAR_MIPMAP_LINEAR);for(const w of[g0.TEXTURE_WRAP_S,g0.TEXTURE_WRAP_T])g0.texParameteri(g0.TEXTURE_2D,w,g0.CLAMP_TO_EDGE);tex[u]=x;r(true)};im.onerror=()=>r(false);im.src=url});
 let muerto=false,raf=0,pausa=false;const K=['lluvia','nieve','arena','sol','diluvio','granizo','abrasador','viento','electrico','hierba','niebla','psiquico','raro','magico','maravilla','gravedad','auroraMia','auroraRival','afinMio','afinRival'];const act=Object.fromEntries(K.map(k=>[k,0])),meta={...act};let turno=1,turnoV=1,T=Math.random()*50,ult=0,rayo=0,prox=4,cal=1,lento=0;let rayos=[];
 const buf=g0.createBuffer(),vao=g0.createVertexArray();g0.bindVertexArray(vao);g0.bindBuffer(g0.ARRAY_BUFFER,buf);g0.enableVertexAttribArray(0);g0.vertexAttribPointer(0,4,g0.FLOAT,false,0,0);g0.bindVertexArray(null);for(const g of gs){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA)}
 let R=[1,1],C=[0,0,1,1.75],M=[0,0,1,1];
 const mide=()=>{const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h)return false;const d=Math.min(devicePixelRatio||1,2.5,2600/w)*cal;const W=Math.max(2,Math.round(w*d)),H=Math.max(2,Math.round(h*d));if(W!==R[0]||H!==R[1]){R=[W,H];cs.forEach((c,i)=>{c.width=W;c.height=H;gs[i].viewport(0,0,W,H)})}
  // la misma colocación que el fondo: cubre la caja, con un margen arriba y abajo y alineado al 70 %
  const u=Math.min(w/100,1.905*h/100),m=4*u,ch=h+2*m;let iw=w,ih=w/IMG;if(ih<ch){ih=ch;iw=ch*IMG}const x=(w-iw)/2,y=-m+(ch-ih)*.7;M=[x*d,y*d,iw*d,ih*d];C=[(x+iw/2)*d,(y+ih*hz)*d,iw*d*.864,1.75];return true};
 // quiebra una línea por la mitad una y otra vez
 const quiebra=(a,b,des,n)=>{let l=[a,b];for(let i=0;i<n;i++){const m=[l[0]];for(let j=1;j<l.length;j++){const p=l[j-1],q=l[j],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,k=(Math.random()-.5)*des;m.push([(p[0]+q[0])/2-dy/L*k,(p[1]+q[1])/2+dx/L*k],q)}l=m;des*=.54}return l};
 const cinta=(l,w,v,f0=1,f1=1)=>{for(let i=1;i<l.length;i++){const p=l[i-1],q=l[i],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*w,ny=dx/L*w,a=f0+(f1-f0)*(i-1)/(l.length-1),b=f0+(f1-f0)*i/(l.length-1);v.push(p[0]-nx,p[1]-ny,-1,a,p[0]+nx,p[1]+ny,1,a,q[0]-nx,q[1]-ny,-1,b,q[0]-nx,q[1]-ny,-1,b,p[0]+nx,p[1]+ny,1,a,q[0]+nx,q[1]+ny,1,b)}};
 const cae=()=>{const x=R[0]*(.12+.76*Math.random()),y1=C[1]*(.92+.1*Math.random()),x1=x+(Math.random()-.5)*R[0]*.22;const v=[],l=quiebra([x,-R[1]*.05],[x1,y1],R[1]*.26,6),w=R[1]*.016;cinta(l,w,v);for(let k=0;k<4;k++){const i=8+Math.floor(Math.random()*(l.length-20)),p=l[i];cinta(quiebra(p,[p[0]+(Math.random()-.5)*R[0]*.24,p[1]+R[1]*(.08+.16*Math.random())],R[1]*.09,4),w*.55,v,.8,.05)}rayos.push({v:new Float32Array(v),n:0,d:.55,c:[.55,.65,1],f:1});rayo=1};
 const arco=()=>{const z=5+Math.random()*13,f=C[2]/z,X=(Math.random()*2-1)*(R[0]/2/C[2])*z*.95,L=.5+Math.random()*1.3;const a=[C[0]+X*f,C[1]+C[3]*f],b=[a[0]+(Math.random()-.5)*2*L*f,a[1]-(Math.random()<.55?0:L*.8*f)];const m=[(a[0]+b[0])/2,Math.min(a[1],b[1])-L*.45*f];const v=[],w=Math.max(3,.05*f);cinta(quiebra(a,m,L*.4*f,3),w,v,.4,1);cinta(quiebra(m,b,L*.4*f,3),w,v,1,.4);rayos.push({v:new Float32Array(v),n:0,d:.16+.12*Math.random(),c:[1,.82,.15],f:0})};
 const part=(i,o,n)=>{const g=gs[i],p=P[i].p;p.pon({viento:0,fuerza:1,suma:0,luz:rayo*.9,tinte:[1,1,1],tinte2:[1,1,1],...o,N:n});g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n)};
 const hierba=(i,capa,n,k,ra)=>{const g=gs[i],p=P[i].h;g.useProgram(p.p);p.pon({R,C,t:T,capa,N:n,crece:k,racha:ra,M,Mk:1,hayM:i===0&&tex[1]?1:0});g.drawArraysInstanced(g.TRIANGLE_STRIP,0,9,n)};
 const pinta=dt=>{const a=act;const k=dt*1.25;for(const x of K)a[x]+=Math.max(-k,Math.min(k,meta[x]-a[x]));turnoV+=(turno-turnoV)*Math.min(1,dt*1.4);T+=dt;if(!mide())return;
  const mo=Math.max(a.lluvia,a.diluvio),W1=[a.lluvia,a.nieve,a.arena,a.sol],W2=[a.diluvio,a.granizo,a.abrasador,a.viento],T1=[a.electrico,a.hierba,a.niebla,a.psiquico],T2=[a.raro,a.magico,a.maravilla,a.gravedad];
  rayo=Math.max(0,rayo-dt*2.1);if(!calma){prox-=dt;if(prox<0){if(mo>.6){cae();prox=a.diluvio>.5?5+Math.random()*4:9+Math.random()*8}else prox=3}if(a.electrico>.5&&Math.random()<dt*7)arco()}
  const com={R,C,t:T,W1,W2,T1,T2,rayo:rayo*rayo,turno:turnoV,sol:vida.sol,piso,quieto:calma?1:0,Vn:[0,0,0]};const vn=a.diluvio>.3?-3.2:-1.2;
  {const g=g0;g.bindVertexArray(null);if(tex[0]){g.useProgram(P[0].f.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tex[0]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tex[1]||tex[0]);P[0].f.pon({...com,I:0,Mk:1,M,hayM:tex[1]?1:0});g.disable(g.BLEND);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.BLEND)}else{g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT)}
   if(a.hierba>0)hierba(0,[4.6,40],R[0]<900?5200:9000,a.hierba,1+a.viento+mo*.5);
   if(a.auroraMia>0||a.auroraRival>0){g.useProgram(P[0].a.p);P[0].a.pon({R,C,t:T,lados:[a.auroraMia,a.auroraRival]});g.drawArrays(g.TRIANGLES,0,3)}
   g.useProgram(P[0].p.p);P[0].p.pon({R,C,t:T});const f=R[0]<900?.6:1,n=x=>Math.round(x*f);
   if(mo>0){part(0,{modo:4,capa:[4,24],par:[0,.13,1,0],fuerza:mo},n(a.diluvio>.3?620:360));part(0,{modo:0,capa:[7,34],par:[a.diluvio>.3?15:12.5,.030,.42,0],viento:vn,fuerza:mo},n(a.diluvio>.3?2600:1500))}
   if(a.nieve>0)part(0,{modo:1,capa:[6,34],par:[1.15,.020,.95,0],viento:.9,fuerza:a.nieve},n(1300));
   if(a.granizo>0)part(0,{modo:2,capa:[5.5,26],par:[0,.024,1,0],viento:-1.5,fuerza:a.granizo},n(420));
   if(a.arena>0)part(0,{modo:3,capa:[5,30],par:[11,.055,.62,0],fuerza:a.arena},n(1500));
   if(a.viento>0||a.afinMio>0||a.afinRival>0){const w=Math.max(a.viento,a.afinMio,a.afinRival);part(0,{modo:7,capa:[5,22],par:[15,3.6,.78,0],viento:a.afinRival>Math.max(a.viento,a.afinMio)?-1:1,fuerza:w},n(130));part(0,{modo:6,capa:[5,20],par:[.5,.05,1,0],viento:(a.afinRival>a.afinMio?-1:1)*8,fuerza:w,tinte:[.35,.62,.2],tinte2:[.75,.8,.3]},n(40))}
   if(a.hierba>0)part(0,{modo:5,capa:[4.5,20],par:[.35,.035,.8,.55],viento:.25,fuerza:a.hierba,suma:1,tinte:[.6,1,.35],tinte2:[1,.95,.5]},n(70));
   if(a.niebla>0)part(0,{modo:5,capa:[4.5,20],par:[.22,.045,.85,.6],viento:.15,fuerza:a.niebla,suma:1,tinte:[1,.6,.9],tinte2:[1,1,1]},n(90));
   if(a.psiquico>0)part(0,{modo:5,capa:[4.5,20],par:[.6,.05,.95,.75],viento:0,fuerza:a.psiquico,suma:1,tinte:[.85,.35,1],tinte2:[1,.65,.95]},n(120));
   if(a.electrico>0)part(0,{modo:5,capa:[4.5,20],par:[2.1,.028,1,.45],viento:0,fuerza:a.electrico,suma:1,tinte:[1,.85,.2],tinte2:[1,1,.8]},n(130));
   if(a.sol>0||a.abrasador>0)part(0,{modo:5,capa:[4.5,20],par:[a.abrasador>.3?1.1:.25,.03,.7,1],viento:.2,fuerza:Math.max(a.sol,a.abrasador),suma:1,tinte:a.abrasador>.3?[1,.45,.1]:[1,.9,.6],tinte2:[1,.8,.4]},n(a.abrasador>.3?170:70));
   const libre=1-Math.min(1,mo+a.arena+a.nieve+a.granizo);if(libre>0){if(vida.polen)part(0,{modo:5,capa:[4.5,24],par:[.10,.022,.7,.8],viento:.22,fuerza:libre,suma:1,tinte:[1,.95,.6],tinte2:[.8,1,.6]},n(60));if(vida.hojas)part(0,{modo:6,capa:[6,24],par:[.42,.045,1,0],viento:.5,fuerza:libre,tinte:[.45,.62,.14],tinte2:[.78,.66,.22]},n(12));if(vida.pavesas)part(0,{modo:5,capa:[4.5,30],par:[.9,.024,1,1],viento:.5,fuerza:libre,suma:1,tinte:[1,.35,.08],tinte2:[1,.75,.3]},n(150));if(vida.copos)part(0,{modo:1,capa:[6,34],par:[.5,.012,.8,0],viento:.25,fuerza:libre},n(220));if(vida.polvo)part(0,{modo:5,capa:[5,30],par:[.12,.02,.5,.7],viento:.9,fuerza:libre,suma:1,tinte:[1,.8,.5],tinte2:[1,.9,.7]},n(70));if(vida.luces)part(0,{modo:5,capa:[5,24],par:[.12,.028,.9,1],viento:.06,fuerza:1,suma:1,tinte:vida.luces[0],tinte2:vida.luces[1]},n(70));if(vida.brillo)part(0,{modo:5,capa:[6,26],par:[.08,.014,.6,.9],viento:.15,fuerza:libre,suma:1,tinte:[1,1,.9],tinte2:[1,.95,.75]},n(40))}
   if(rayos.length){g.useProgram(P[0].r.p);g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,buf);for(const r of rayos){r.n+=dt;const x=r.n/r.d;if(x>=1)continue;const l=r.f?(1-x)*(.6+.4*Math.sin(r.n*70)):Math.sin(Math.PI*Math.min(1,x*1.1));P[0].r.pon({R,tinte:r.c,luz:Math.max(0,l)});g.bufferData(g.ARRAY_BUFFER,r.v,g.STREAM_DRAW);g.drawArrays(g.TRIANGLES,0,r.v.length/4)}rayos=rayos.filter(r=>r.n<r.d);g.bindVertexArray(null)}}
  {const g=gs[1];g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);const hay=K.some(x=>a[x]>0);if(hay){g.useProgram(P[1].f.p);P[1].f.pon(com);g.drawArrays(g.TRIANGLES,0,3);const f=R[0]<900?.6:1,n=x=>Math.round(x*f);
    if(a.hierba>0)hierba(1,[2.9,4.3],n(700),a.hierba,1+a.viento+mo*.5);
    g.useProgram(P[1].p.p);P[1].p.pon({R,C,t:T});if(mo>0)part(1,{modo:0,capa:[1.6,7],par:[a.diluvio>.3?14:11.5,.026,.36,0],viento:vn,fuerza:mo},n(a.diluvio>.3?420:210));if(a.nieve>0)part(1,{modo:1,capa:[1,6],par:[.95,.017,.9,0],viento:.75,fuerza:a.nieve},n(120));if(a.granizo>0)part(1,{modo:2,capa:[2.8,5.5],par:[0,.019,1,0],viento:-1.5,fuerza:a.granizo},n(40));if(a.arena>0)part(1,{modo:3,capa:[1.5,5],par:[9,.04,.5,0],fuerza:a.arena},n(240));if(a.psiquico>0)part(1,{modo:5,capa:[2,4.5],par:[.4,.03,.5,.8],fuerza:a.psiquico,suma:1,tinte:[.85,.35,1],tinte2:[1,.65,.95]},n(14))}}};
 const paso=x=>{raf=0;if(muerto)return;raf=requestAnimationFrame(paso);if(pausa||document.hidden||document.body.classList.contains('con-remate')){ult=0;return}if(calma){if(x-ult>500){ult=x;pinta(0)}return}const quieto=!K.some(k=>act[k]>0||meta[k]>0);const dt=ult?(x-ult)/1e3:.016;if(quieto&&dt<.031)return;ult=x;
  // si el móvil no llega, se baja un poco la resolución en vez de ir a tirones
  if(!quieto){lento=dt>.030?lento+1:Math.max(0,lento-.5);if(lento>24&&cal>.55){cal*=.82;lento=0}}pinta(Math.min(dt,.06))};
 const grande=img4&&caja.clientWidth*Math.min(devicePixelRatio||1,2.5)>1500;const listo=Promise.all([carga(grande?img4:img,0),carga(mapa,1)]).then(()=>{if(calma)pinta(.016)});for(const c of cs)c.addEventListener('webglcontextlost',e=>{e.preventDefault();muerto=true;cs.forEach(c=>c.remove())});
 raf=requestAnimationFrame(paso);
 return{listo,cs,pon(o,n){const antes=JSON.stringify(meta);for(const k of K)meta[k]=o[k]?1:0;if(n)turno=n;if(antes!==JSON.stringify(meta)&&calma){Object.assign(act,meta);pinta(.001)}},pausa(v){pausa=v},ya(dt=0){Object.assign(act,meta);turnoV=turno;pinta(dt||.001)},rayo:()=>cae(),paso:pinta,fin(){muerto=true;cancelAnimationFrame(raf);for(const g of gs)g.getExtension('WEBGL_lose_context')?.loseContext();cs.forEach(c=>c.remove())}}}
