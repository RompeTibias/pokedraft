from cam import r
V='vfx.js'
r(V,[
("""uniform mat3 VR;uniform vec3 ojo;uniform vec4 cam;vec3 vista(vec3 p){return VR*(p-ojo);}vec4 proy(vec3 v){return vec4(cam.x*v.x,cam.y*v.y,-v.z*1.004-.4,-v.z);}""",
"""uniform mat3 VR,LV;uniform vec3 ojo,mov;uniform vec4 cam;vec3 vista(vec3 p){return VR*(p-ojo)-mov;}vec4 proy(vec3 v){vec3 q=LV*vec3(cam.x*v.x,cam.y*v.y,-v.z);return vec4(q.xy,-v.z*1.004-.4,-v.z);}"""),
("uniform vec4 foc;uniform vec3 focC;uniform vec2 corte;","uniform vec4 foc,bf;uniform vec3 focC;uniform vec2 corte;"),
("vec3 fondo(vec2 s,float l){return textureLod(F,clamp(s,vec2(.01),vec2(.99)),l).rgb;}\nvec3 cielo(vec3 r){vec3 e=fondo(",
 "vec3 fond0(vec2 s,float l){return textureLod(F,clamp(s,vec2(.01),vec2(.99)),l).rgb;}\nvec3 fondo(vec2 s,float l){return fond0((s-.5-bf.xy)/bf.z+.5,l);}\nvec3 cielo(vec3 r){vec3 e=fond0("),
("uniform vec3 TB[24];\nvoid main(){if((-vp.z-dr)*corte.y>0.)discard;","uniform vec3 TB[64];uniform vec3 mov;\nvoid main(){if((-vp.z-dr-mov.z)*corte.y>0.)discard;"),
# esferas nuevas: 8 orbe oscuro, 9 luna, 10 bola de hierro
(" else{vec3 nn=normalize(n+vec3((texture(M,q*.35+k.x*4.).rg-.5)*2.6,0.));",
 """ else if(ti==8){vec2 u=q*(.40+.25*(1.-h))+k.x*3.;float w=texture(N,u+vec2(-t*.25,t*.18)).r,m2=texture(N,u*1.6+w*.4+vec2(t*.3,0.)).r;float ri=pow(1.-h,1.7);float a=smoothstep(1.,.92,r);vec3 c=co*(.05+.10*m2)+co*smoothstep(.55,.85,m2)*.75*(.4+ri)+co*ri*1.9+vec3(1)*pow(ri,4.)*.7;s=vec4(c*a,a*(.94-.25*ri))*al;}
 else if(ti==9){float m2=texture(N,q*.33+k.x).r,cr=smoothstep(.10,.02,abs(texture(N,q*.42+k.x*2.).g-.12));float a=smoothstep(1.,.95,r);vec3 c=co*(.72+.45*h)*(.82+.32*m2)-cr*.07+vec3(1)*pow(h,3.)*.30+co*pow(1.-h,2.)*.9;s=vec4(c*a,a)*al;}
 else if(ti==10){vec3 e=cielo(reflect(-V,normalize(n+vec3((texture(M,q*.6+k.x*4.).rg-.5)*.5,0.))));float lu=smoothstep(.10,1.,dot(e,vec3(.35,.5,.15)));float a=smoothstep(1.,.95,r);vec3 c=co*(lu*1.05+.10+.45*max(0.,dot(n,L)))+vec3(1)*pow(max(0.,dot(n,normalize(L+V))),60.)*1.8+punto(vp,n)*.8;s=vec4(c*a,a)*al;}
 else{vec3 nn=normalize(n+vec3((texture(M,q*.35+k.x*4.).rg-.5)*2.6,0.));"""),
# suelo: 7 círculo de energía, 8 grietas de tierra
(" else if(tipo==5){float g=texture(N,q*.42+sm).g,",
 """ else if(tipo==7){float w=fwidth(r)*1.4+.006,g=0.;for(int i=0;i<3;i++){float R=.93-.22*float(i);g+=smoothstep(w*1.6,w*.4,abs(r-R));}float a6=an+t*.8,p6=cos(3.14159/3.)/cos(mod(a6,6.28318/3.)-3.14159/3.)*.92;g+=smoothstep(w*1.8,w*.4,abs(r-p6*.76));float b6=-an+t*.8+.5,q6=cos(3.14159/3.)/cos(mod(b6,6.28318/3.)-3.14159/3.)*.92;g+=smoothstep(w*1.8,w*.4,abs(r-q6*.76));float m=an*3.8197+t*1.4;g+=step(.80,r)*step(r,.88)*smoothstep(.32,.24,abs(fract(m)-.5))*.55*step(.35,fract(sin(floor(m)*7.3)*43.));g*=smoothstep(k*1.25,k*1.25-.2,r);a=(g+pow(1.-r,1.2)*.30)*op;cu=.12;c=mix(co,vec3(1),clamp(g-.6,0.,.7));c*=1.25;}
 else if(tipo==8){float g=texture(N,q*.40+sm).g,g2=texture(N,q*1.1+sm*2.).g;float en=smoothstep(1.,.25,r+.35*(texture(N,q*.3+sm).r-.5))*smoothstep(k*1.5,k*1.5-.25,r);float l=smoothstep(.085*en+.01,.02,g)*en+smoothstep(.05,.0,g2)*en*.5*smoothstep(.7,.2,r);vec3 b=mix(vec3(.05,.03,.02),co*1.6,smoothstep(.5,1.,l)*smoothstep(.035,.0,g)*(1.-r));a=clamp(l,0.,1.)*op;o=vec4(b*a,a*.92);if(a<.01)discard;return;}
 else if(tipo==5){float g=texture(N,q*.42+sm).g,"""),
# luces nuevas: 2 estrella de golpe, 3 vórtice, 4 aro, 6 destello horizontal
("uniform vec3 co;uniform float op;uniform int tipo;void main(){parte(d);float r=length(q),a;if(tipo==0)",
 """uniform vec3 co;uniform float op,k;uniform int tipo;void main(){parte(d);float r=length(q),a;
 if(tipo==2){float an=atan(q.y,q.x);float n=0.,m=an*2.5465+sm*7.;float id=floor(m),f=fract(m)-.5;float h=fract(sin((mod(id,16.))*12.99+sm*31.)*43758.5);float L1=mix(.45,1.,h)*mix(.55,1.,k);float w=.46*(1.-r/L1);n=smoothstep(.0,.10,w-abs(f)*(.25+r*.9))*step(r,L1);n=max(n,smoothstep(.40,.30,r));float z=smoothstep(k*.95-.12,k*.95+.05,r+.12*h);a=n*z*op;vec3 c=mix(vec3(1.),co,smoothstep(.12,.55,r))*1.5;o=vec4(c*a,a*.85);if(a<.004)discard;return;}
 if(tipo==3){float an=atan(q.y,q.x);float s=texture(N,vec2(an*.4775-t*.35+r*.9,r*1.3-t*.25+sm)).r,s2=texture(N,vec2(an*.955+t*.5-r*1.4,r*2.+t*.2)).r;float b=smoothstep(1.,.62,r+(s-.5)*.45);float bo=smoothstep(.30,.0,abs(r-.70+(s-.5)*.30));vec3 c=P[0]*.35*b+mix(P[1],P[2],s2)*bo*1.5+P[3]*pow(bo,4.)*.8+P[1]*smoothstep(.55,.8,s2)*b*.6;a=b*op;o=vec4(c*op*(b+bo*.4),a*.95);if(o.a+o.r+o.b<.006)discard;return;}
 if(tipo==4){float w=mix(.22,.05,k);float z=abs(r-mix(.10,.93,k));float n=texture(N,vec2(atan(q.y,q.x)*.6366,sm)).r;a=smoothstep(w,0.,z)*(.6+.7*n)*op;vec3 c=mix(co,vec3(1),smoothstep(w*.35,0.,z)*.7)*1.35;o=vec4(c*a,a*.22);if(a<.004)discard;return;}
 if(tipo==6){float l=exp(-abs(q.y)*14.)*pow(max(0.,1.-abs(q.x)),2.2);a=l*op;o=vec4(mix(co,vec3(1),l*.7)*a*1.5,a*.10);if(a<.004)discard;return;}
 if(tipo==0)"""),
])
