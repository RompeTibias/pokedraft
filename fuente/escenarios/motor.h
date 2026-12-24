#include <time.h>
// materiales comunes, cielo e integrador
enum{M_GTERR=1,M_GRASS,M_BARK,M_LEAF,M_ROCK,M_SAND,M_SEA,M_PTRUNK,M_PLEAF,M_SNOW,M_PINE,M_BASALT,M_STRATA,M_TRAIL,M_CACTUS,M_CRYS,M_CAVE,M_WETF,M_BLDG,M_EMIT,M_MARB,M_GOLD,M_CLOTH,M_PITCH,M_PLAIN,M_WATERF,M_MUSH,M_ICE,M_MOUNT,M_METAL,M_SKIN,M_PETAL,M_SMOKE,M_DARKG,M_TILE};
// ..., cielo e integrador
typedef struct{V al,em,n;float ro,f0,me,tr;}Mat;
typedef void(*MatF)(int m,V p,V n,float u,float w,float t,Inst*in,float D,Mat*o);
static struct{V sun,sunE;float ang;V fog;float fd,fh,shaft;V cam;float pitch,hf;int nb;V(*sky)(V);MatF mat;float expo;int estr;}S;
static float*ENV;static int EW=4096,EH=2048;
static void*envT(void*a){long k=(long)a;for(int y=k;y<EH;y+=2)for(int x=0;x<EW;x++){float th=(y+.5f)/EH*PI,ph=(x+.5f)/EW*2*PI;V c=S.sky(v(sinf(th)*cosf(ph),cosf(th),sinf(th)*sinf(ph)));float*e=ENV+(y*EW+x)*3;e[0]=c.x;e[1]=c.y;e[2]=c.z;}return 0;}
static void mkEnv(void){ENV=malloc(EW*EH*12);pthread_t t[2];for(long i=0;i<2;i++)pthread_create(t+i,0,envT,(void*)i);for(int i=0;i<2;i++)pthread_join(t[i],0);}
static V env(V d){float th=acosf(cl(d.y,-1,1))/PI*EH-.5f,ph=atan2f(d.z,d.x)/(2*PI);if(ph<0)ph+=1;ph=ph*EW-.5f;int x=(int)floorf(ph),y=(int)floorf(th);float fx=ph-x,fy=th-y;y=y<0?0:y>EH-2?EH-2:y;fy=cl(fy,0,1);int x0=(x+EW)%EW,x1=(x+1)%EW;float*a=ENV+(y*EW+x0)*3,*b=ENV+(y*EW+x1)*3,*c=ENV+((y+1)*EW+x0)*3,*e=ENV+((y+1)*EW+x1)*3;float r[3];for(int k=0;k<3;k++)r[k]=mixf(mixf(a[k],b[k],fx),mixf(c[k],e[k],fx),fy);return v(r[0],r[1],r[2]);}
// el cielo que se ve de frente se calcula aparte, a la resolución de la imagen
static int W,HH,SPP;static float*SK;static int SW,SH;static __thread float PX,PY;
static V rayo(float x,float y){float tx_=tanf(S.hf*.5f),ty=tx_*HH/W,cp=cosf(S.pitch),sp=sinf(S.pitch);float X=(x/W*2-1)*tx_,Y=(1-y/HH*2)*ty;return nor(v(X,Y*cp-sp,-(cp+Y*sp)));}
static volatile int skr;static void*skT(void*a){(void)a;for(;;){int y=__sync_fetch_and_add(&skr,1);if(y>=SH)return 0;for(int x=0;x<SW;x++){V d=rayo(x*2.f,y*2.f);V c=d.y<-.10f&&S.fh>0?env(d):S.sky(d);float*o=SK+(y*SW+x)*3;o[0]=c.x;o[1]=c.y;o[2]=c.z;}}}
static void mkSky(void){SW=W/2+2;SH=HH/2+2;SK=malloc(SW*SH*12);skr=0;pthread_t t[2];for(int i=0;i<2;i++)pthread_create(t+i,0,skT,0);for(int i=0;i<2;i++)pthread_join(t[i],0);}
static V cielo0(void){float x=cl(PX*.5f,0,SW-1.01f),y=cl(PY*.5f,0,SH-1.01f);int i=(int)x,j=(int)y;float fx=x-i,fy=y-j;float*a=SK+(j*SW+i)*3,*b=a+3,*c=a+SW*3,*e=c+3;float r[3];for(int k=0;k<3;k++)r[k]=mixf(mixf(a[k],b[k],fx),mixf(c[k],e[k],fx),fy);return v(r[0],r[1],r[2]);}
// luces de área: triángulos que brillan
typedef struct{V a,e1,e2,n,em;float ar,cdf;}Lt;static Lt*LT;static int nL;static float Ltot;
static void light(V a,V b,V c,V em){LT=realloc(LT,sizeof(Lt)*(nL+1));Lt*l=&LT[nL++];l->a=a;l->e1=sub(b,a);l->e2=sub(c,a);V n=cross(l->e1,l->e2);l->ar=len(n)*.5f;l->n=nor(n);l->em=em;Ltot+=l->ar*lum(em);l->cdf=Ltot;}
static void basis(V n,V*a,V*b){float s=n.z>=0?1:-1,q=-1/(s+n.z),c=n.x*n.y*q;*a=v(1+s*n.x*n.x*q,s*c,-s*n.x);*b=v(c,s+n.y*n.y*q,-n.y);}
static V hemi(V n,Rng*r){float u=rnd(r),p=2*PI*rnd(r),q=sqrtf(u);V a,b;basis(n,&a,&b);return nor(add(add(mul(a,q*cosf(p)),mul(b,q*sinf(p))),mul(n,sqrtf(fmaxf(0,1-u)))));}
static V ball(Rng*r){for(;;){V p=v(rnd(r)*2-1,rnd(r)*2-1,rnd(r)*2-1);if(dot(p,p)<1)return p;}}
static V bump(V n,V p,float(*f)(V),float am,float e){float c=f(p);V g=v(f(v(p.x+e,p.y,p.z))-c,f(v(p.x,p.y+e,p.z))-c,f(v(p.x,p.y,p.z+e))-c);g=mul(g,am/e);g=sub(g,mul(n,dot(g,n)));return nor(sub(n,g));}
static inline float fogI(V o,V d,float t){ // niebla que se aclara con la altura
 float k=S.fh;if(k<=0)return S.fd*t;float dy=d.y;float a=S.fd*expf(-k*o.y);if(fabsf(dy*k*t)<1e-4f)return a*t;return a*(1-expf(-k*dy*t))/(k*dy);}
static V sunL(V p,V n,V vd,Mat*m,Rng*r,V T){if(S.sunE.x+S.sunE.y+S.sunE.z<=0)return v(0,0,0);V s=nor(add(S.sun,mul(ball(r),S.ang)));float c=dot(n,s);float w=c>0?c*(1-m->tr*.5f):-c*m->tr;if(w<=1e-4f)return v(0,0,0);Hit h;if(trace(add(p,mul(n,c>0?1e-3f:-1e-3f)),s,1e6f,&h,1))return v(0,0,0);V L=mul(had(m->al,S.sunE),w/PI*(1-m->me));if(c>0&&m->f0>0&&m->ro<.75f){V hv=nor(sub(s,vd));float a=fmaxf(m->ro*m->ro,.004f),a2=a*a,nh=sat(dot(n,hv)),q=nh*nh*(a2-1)+1,D=a2/(PI*q*q),vh=sat(dot(s,hv)),F=m->f0+(1-m->f0)*powf(1-vh,5);float nv=fmaxf(.05f,-dot(n,vd));float sp=fminf(D*F/(4*nv),60);L=add(L,mul(had(S.sunE,m->me>0?m->al:v(1,1,1)),sp));}return had(L,T);}
static V areaL(V p,V n,Mat*m,Rng*r,V T){if(!nL||m->me>=1)return v(0,0,0);float x=rnd(r)*Ltot;int a=0,b=nL-1;while(a<b){int c=(a+b)/2;if(LT[c].cdf<x)a=c+1;else b=c;}Lt*l=&LT[a];float u=rnd(r),w=rnd(r);if(u+w>1){u=1-u;w=1-w;}V q=add(l->a,add(mul(l->e1,u),mul(l->e2,w)));V d=sub(q,p);float D2=dot(d,d),D=sqrtf(D2);d=mul(d,1/D);float c=dot(n,d);float g=c>0?c*(1-m->tr*.5f):-c*m->tr;if(g<=1e-4f)return v(0,0,0);float cl2=fabsf(dot(l->n,d));if(cl2<1e-3f)return v(0,0,0);Hit h;if(trace(add(p,mul(n,c>0?1e-3f:-1e-3f)),d,D-2e-3f*fmaxf(1,D*.2f),&h,1))return v(0,0,0);float pdf=lum(l->em)/Ltot;V L=mul(had(m->al,l->em),g*cl2/(PI*D2*pdf)*(1-m->me));float k=lum(L);if(k>12)L=mul(L,12/k);return had(L,T);}
static inline int malo(float x){union{float f;uint32_t u;}q={x};return (q.u&0x7f800000u)==0x7f800000u||(q.u>>31&&(q.u&0x7fffffffu)>0x3f000000u);}
static __thread float VIENTO,ARRIBA;
static V path(V o,V d,Rng*r,V*Aal,V*An,float*Az){VIENTO=0;ARRIBA=0;V L=v(0,0,0),T=v(1,1,1);int spec=1,glossy=0;*Aal=v(1,1,1);*An=v(0,0,0);*Az=1e4f;
 for(int b=0;b<S.nb;b++){Hit h;int hit=trace(o,d,1e6f,&h,0);float tt=hit?h.t:S.fh>0?1500:90;
  if(S.fd>0){float tr=expf(-fogI(o,d,fmaxf(0,tt)));V fc=S.fog;float sd=fmaxf(0,dot(d,S.sun));fc=add(fc,mul(S.sunE,.022f*powf(sd,8)));if(b==0&&S.shaft>0){V s=v(0,0,0);int N=2;float tm=fminf(tt,S.estr?70:60);for(int i=0;i<N;i++){float q=tm*(i+rnd(r))/N;V p=add(o,mul(d,q));Hit g;float pt=expf(-fogI(o,d,q));if(!trace(p,nor(add(S.sun,mul(ball(r),S.ang))),1e5f,&g,1))s=add(s,mul(S.sunE,pt*S.shaft*expf(-S.fh*fmaxf(0,p.y))*tm/N*(.25f+.75f*powf(.5f+.5f*dot(d,S.sun),4))));}L=add(L,had(T,s));}
   L=add(L,mul(had(T,fc),1-tr));T=mul(T,tr);}
  if(!hit){V e=b?env(d):cielo0();if(b>0&&!spec){float k=lum(e);if(k>6)e=mul(e,6/k);}L=add(L,had(T,e));break;}
  Inst*in=&IN[h.in];Mesh*M=in->m;TA*A=&M->a[h.tr];Tri*t=&M->t[h.tr];float u=h.u,w=h.w,q=1-u-w;V p=add(o,mul(d,h.t));V ng=cross(v(t->e1[0],t->e1[1],t->e1[2]),v(t->e2[0],t->e2[1],t->e2[2]));V n=add(add(mul(A->n[0],q),mul(A->n[1],u)),mul(A->n[2],w));const float*I=in->I;
  ng=nor(v(I[0]*ng.x+I[4]*ng.y+I[8]*ng.z,I[1]*ng.x+I[5]*ng.y+I[9]*ng.z,I[2]*ng.x+I[6]*ng.y+I[10]*ng.z));n=nor(v(I[0]*n.x+I[4]*n.y+I[8]*n.z,I[1]*n.x+I[5]*n.y+I[9]*n.z,I[2]*n.x+I[6]*n.y+I[10]*n.z));if(dot(ng,d)>0){ng=mul(ng,-1);}if(dot(n,ng)<0)n=mul(n,-1);
  if(malo(n.x+2)||malo(n.y+2)||malo(n.z+2))n=ng;Mat m;memset(&m,0,sizeof m);m.n=n;m.ro=.9f;m.f0=.04f;m.al=v(.5f,.5f,.5f);S.mat(A->m,p,n,sat(A->u[0]*q+A->u[1]*u+A->u[2]*w),fmaxf(0,A->w[0]*q+A->w[1]*u+A->w[2]*w),A->t,in,h.t*(b?4:1),&m);m.al=had(m.al,in->tint);n=m.n;if(dot(n,d)>-.02f)n=nor(add(n,mul(d,-(dot(n,d)+.02f))));
  if(b==0){*Aal=v(fmaxf(m.al.x,.03f),fmaxf(m.al.y,.03f),fmaxf(m.al.z,.03f));if(m.me>.5f||(m.ro<.3f&&m.f0>.03f&&0))*Aal=v(1,1,1);{float tr0=S.fd>0?expf(-fogI(o,d,h.t)*1.5f):1;*Aal=mixv(v(1,1,1),*Aal,tr0);}*An=n;*Az=h.t;ARRIBA=A->m==M_SEA||A->m==M_WATERF||A->m==M_EMIT||A->m==M_TILE||A->m==M_CRYS?0:fmaxf(0,A->m==M_GRASS||A->m==M_LEAF||A->m==M_PINE?.55f+.45f*n.y:n.y);VIENTO=A->m==M_GRASS?.35f+.65f*(A->w[0]*q+A->w[1]*u+A->w[2]*w):A->m==M_LEAF||A->m==M_PLEAF||A->m==M_PETAL?1:A->m==M_PINE?.5f:0;}
  if(m.em.x+m.em.y+m.em.z>0&&(spec||!nL||m.tr<0)){V e=m.em;if(b>0){float k=lum(e);if(k>4)e=mul(e,4/k);}L=add(L,had(T,e));}
  if(m.tr<0)m.tr=0;
  V c=add(sunL(p,n,d,&m,r,T),areaL(p,n,&m,r,T));if(b>0){float k=lum(c);if(k>5)c=mul(c,5/k);}L=add(L,c);
  float cs=sat(-dot(n,d)),F=m.f0+(1-m.f0)*powf(1-cs,5)*(1-m.ro)*(1-m.ro*.5f);if(m.me>0)F=1;float pS=m.ro>.8f&&m.me<=0?0:cl(F,.12f,1);if(m.me>0)pS=1;if(m.f0<=0)pS=0;
  if(rnd(r)<pS){T=mul(T,F/pS);if(m.me>0)T=had(T,m.al);V R=sub(d,mul(n,2*dot(d,n)));float a=m.ro*m.ro;d=nor(add(R,mul(ball(r),a)));if(dot(d,ng)<=0)d=nor(add(d,mul(ng,.02f-dot(d,ng))));spec=1;glossy=1;o=add(p,mul(ng,1e-3f));}
  else{T=mul(had(T,m.al),(1-(pS>0?F:0))/(1-pS));V N=n;if(m.tr>0&&rnd(r)<m.tr*.5f)N=mul(n,-1);d=hemi(N,r);o=add(p,mul(ng,dot(d,ng)>0?1e-3f:-1e-3f));spec=0;}
  if(b>1){float k=cl(fmaxf(T.x,fmaxf(T.y,T.z)),.05f,.97f);if(rnd(r)>k)break;T=mul(T,1/k);}}
 (void)glossy;if(malo(L.x)||malo(L.y)||malo(L.z))L=v(0,0,0);return L;}
static float*OUT,*AAL,*AN,*AZ,*AW,*AS_;static volatile int row;
static void*rT(void*a){(void)a;for(;;){int y=__sync_fetch_and_add(&row,1);if(y>=HH)return 0;float tx_=tanf(S.hf*.5f),ty=tx_*HH/W,cp=cosf(S.pitch),sp=sinf(S.pitch);for(int x=0;x<W;x++){Rng r;V c=v(0,0,0),al=v(0,0,0),nn=v(0,0,0);float zz=0;for(int s=0;s<SPP;s++){uint32_t hh=(uint32_t)x*0x9E3779B1u^(uint32_t)y*0x85EBCA77u^(uint32_t)s*0xC2B2AE3Du;hh^=hh>>16;hh*=0x7feb352du;hh^=hh>>15;hh*=0x846ca68bu;hh^=hh>>16;r.s=hh;rnd(&r);float jx,jy;{float a=rnd(&r)*2-1,b=rnd(&r)*2-1;jx=.5f+.62f*a*(1-.35f*fabsf(a));jy=.5f+.62f*b*(1-.35f*fabsf(b));}PX=x+jx;PY=y+jy;float X=((x+jx)/W*2-1)*tx_,Y=(1-(y+jy)/HH*2)*ty;V d=nor(v(X,Y*cp-sp,-(cp+Y*sp)));V A,N;float Z;V l=path(S.cam,d,&r,&A,&N,&Z);float k=lum(l);if(k>25)l=mul(l,25/k);
   // se promedia comprimido para que los puntos muy brillantes no dejen dientes de sierra
   float q=1/(1+lum(l)*.35f);c=add(c,mul(l,q));al.x+=0;zz+=fminf(Z,1e4f);AAL[(y*W+x)*3]+=A.x;AAL[(y*W+x)*3+1]+=A.y;AAL[(y*W+x)*3+2]+=A.z;nn=add(nn,N);AW[y*W+x]+=VIENTO;AS_[y*W+x]+=ARRIBA;}
  c=mul(c,1.f/SPP);{float k=lum(c);c=mul(c,1/fmaxf(.02f,1-k*.35f));}float*o=OUT+(y*W+x)*3;o[0]=c.x;o[1]=c.y;o[2]=c.z;for(int k=0;k<3;k++)AAL[(y*W+x)*3+k]/=SPP;AN[(y*W+x)*3]=nn.x/SPP;AN[(y*W+x)*3+1]=nn.y/SPP;AN[(y*W+x)*3+2]=nn.z/SPP;AZ[y*W+x]=zz/SPP;}}}
// quita el grano que queda sin tocar los detalles: filtra la luz, no el color de las cosas
static float*DT,*GU;static int DS;
static void guia(void){for(int y=0;y<HH;y++)for(int x=0;x<W;x++){float a=0,w=0;for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){int X=x+k,Y=y+j;if(X<0||Y<0||X>=W||Y>=HH)continue;float*c=OUT+(Y*W+X)*3,q=(j&&k)?.5f:1;a+=q*lum(v(c[0],c[1],c[2]));w+=q;}GU[y*W+x]=a/w;}}
static void*dT(void*a){long id=(long)a;static const float K[3]={.375f,.25f,.0625f};for(int y=id;y<HH;y+=2)for(int x=0;x<W;x++){int i=y*W+x;float*n=AN+i*3,z=AZ[i],nl=sqrtf(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);float*c=OUT+i*3;float lc=GU[i];float s[3]={0,0,0},ws=0;if(z>5e3f||nl<.1f){memcpy(DT+i*3,c,12);continue;}float sl=(.35f*lc+.03f)/(1+DS*.25f);for(int j=-2;j<=2;j++)for(int k=-2;k<=2;k++){int X=x+k*DS,Y=y+j*DS;if(X<0||Y<0||X>=W||Y>=HH)continue;int q=Y*W+X;float*m=AN+q*3,*e=OUT+q*3;float dn=n[0]*m[0]+n[1]*m[1]+n[2]*m[2];dn=sat(dn/(nl*nl+1e-4f));dn=dn*dn;dn*=dn;dn*=dn;dn*=dn;dn*=dn;float dz=fabsf(AZ[q]-z)/(.02f*z*DS*.5f+.01f);float dl=fabsf(GU[q]-lc)/(sl*3);float w=K[abs(j)]*K[abs(k)]*dn*expf(-dz-dl*dl);s[0]+=e[0]*w;s[1]+=e[1]*w;s[2]+=e[2]*w;ws+=w;}for(int k=0;k<3;k++)DT[i*3+k]=s[k]/ws;}return 0;}

static void mapa(const char*f){char b[300];snprintf(b,300,"%s.m",f);FILE*g=fopen(b,"wb");for(int i=0;i<W*HH;i++){float q[3]={AZ[i],AS_[i]/SPP,AW[i]/SPP};fwrite(q,12,1,g);}fclose(g);}
static double ahora(void){struct timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec+t.tv_nsec*1e-9;}
static void render(const char*f){double t0=ahora();mkSky();OUT=calloc(W*HH,12);AAL=calloc(W*HH,12);AN=calloc(W*HH,12);AZ=calloc(W*HH,4);AW=calloc(W*HH,4);AS_=calloc(W*HH,4);DT=calloc(W*HH,12);GU=calloc(W*HH,4);row=0;pthread_t t[2];for(int i=0;i<2;i++)pthread_create(t+i,0,rT,0);for(int i=0;i<2;i++)pthread_join(t[i],0);
fprintf(stderr,"trazado %.0f s\n",ahora()-t0);mapa(f);
 for(int i=0;i<W*HH*3;i++)OUT[i]/=AAL[i];int IT=getenv("DEN")?atoi(getenv("DEN")):3;for(int k=0;k<IT;k++){DS=1<<k;guia();for(long i=0;i<2;i++)pthread_create(t+i,0,dT,(void*)i);for(int i=0;i<2;i++)pthread_join(t[i],0);float*q=OUT;OUT=DT;DT=q;}for(int i=0;i<W*HH*3;i++)OUT[i]*=AAL[i]*S.expo;
 FILE*g=fopen(f,"wb");fwrite(OUT,12,W*HH,g);fclose(g);}
