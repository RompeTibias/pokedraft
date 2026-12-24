// trazador de caminos para los escenarios: triángulos, copias (instancias), cielo, sol, niebla y texturas
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <pthread.h>
#include <immintrin.h>
#define PI 3.14159265f
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V r={x,y,z};return r;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);} static inline V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float len(V a){return sqrtf(dot(a,a));} static inline V nor(V a){float l=len(a);return l>1e-20f?mul(a,1/l):v(0,1,0);}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;} static inline float sat(float x){return cl(x,0,1);}
static inline float mixf(float a,float b,float t){return a+(b-a)*t;} static inline V mixv(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
static inline float ss(float a,float b,float x){float t=sat((x-a)/(b-a));return t*t*(3-2*t);}
static inline V hex(int c){float r=(c>>16&255)/255.f,g=(c>>8&255)/255.f,b=(c&255)/255.f;return v(powf(r,2.2f),powf(g,2.2f),powf(b,2.2f));}
static inline float lum(V a){return a.x*.2126f+a.y*.7152f+a.z*.0722f;}
typedef struct{uint32_t s;}Rng;
static inline float rnd(Rng*r){r->s=r->s*747796405u+2891336453u;uint32_t w=((r->s>>((r->s>>28)+4))^r->s)*277803737u;w=(w>>22)^w;return (w>>8)*(1.f/16777216.f);}
// ruido
static inline float h3(int x,int y,int z){uint32_t h=(uint32_t)x*374761393u+(uint32_t)y*668265263u+(uint32_t)z*2147483647u;h=(h^(h>>13))*1274126177u;h^=h>>16;return (h&0xffffff)*(1.f/16777216.f);}
static float ns3(V p){int x=(int)floorf(p.x),y=(int)floorf(p.y),z=(int)floorf(p.z);float fx=p.x-x,fy=p.y-y,fz=p.z-z;fx=fx*fx*fx*(fx*(fx*6-15)+10);fy=fy*fy*fy*(fy*(fy*6-15)+10);fz=fz*fz*fz*(fz*(fz*6-15)+10);
 #define H(i,j,k) h3(x+i,y+j,z+k)
 return mixf(mixf(mixf(H(0,0,0),H(1,0,0),fx),mixf(H(0,1,0),H(1,1,0),fx),fy),mixf(mixf(H(0,0,1),H(1,0,1),fx),mixf(H(0,1,1),H(1,1,1),fx),fy),fz);
 #undef H
}
static float fbm(V p,int o){float s=0,a=.5f;for(int i=0;i<o;i++){s+=a*ns3(p);p=v(p.x*2.03f+17.1f,p.y*2.01f+3.7f,p.z*2.02f+9.2f);a*=.5f;}return s/(1-powf(.5f,o));}
static float ridge(V p,int o){float s=0,a=.5f,w=1;for(int i=0;i<o;i++){float n=1-fabsf(2*ns3(p)-1);n*=n;n*=w;w=sat(n*1.6f);s+=a*n;p=v(p.x*2.03f+7.1f,p.y*2.01f+3.7f,p.z*2.02f+5.2f);a*=.5f;}return s;}
static float voro(V p,float*id,float*edge){int x=(int)floorf(p.x),y=(int)floorf(p.y),z=(int)floorf(p.z);float d1=9,d2=9;float bi=0;for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int a=x+i,b=y+j,c=z+k;float px=a+h3(a,b,c)-p.x,py=b+h3(a+71,b,c+13)-p.y,pz=c+h3(a,b+37,c+91)-p.z;float d=px*px+py*py+pz*pz;if(d<d1){d2=d1;d1=d;bi=h3(a+5,b+9,c+3);}else if(d<d2)d2=d;}d1=sqrtf(d1);d2=sqrtf(d2);if(id)*id=bi;if(edge)*edge=d2-d1;return d1;}
// geometría
typedef struct{float a[3],e1[3],e2[3];}Tri; typedef struct{V n[3];float u[3],w[3];int m;float t;}TA;
typedef struct{float mn[3];int l;float mx[3];int n;}Nd;
typedef struct{Tri*t;TA*a;int n,cap;Nd*nd;int nn;V mn,mx;}Mesh;
typedef struct{Mesh*m;float M[12],I[12];float seed;V tint;}Inst;
static void tri(Mesh*M,V a,V b,V c,V na,V nb,V nc,int m,float t){if(M->n==M->cap){M->cap=M->cap?M->cap*2:1024;M->t=realloc(M->t,M->cap*sizeof(Tri));M->a=realloc(M->a,M->cap*sizeof(TA));}V e1=sub(b,a),e2=sub(c,a);Tri*r=&M->t[M->n];r->a[0]=a.x;r->a[1]=a.y;r->a[2]=a.z;r->e1[0]=e1.x;r->e1[1]=e1.y;r->e1[2]=e1.z;r->e2[0]=e2.x;r->e2[1]=e2.y;r->e2[2]=e2.z;TA*A=&M->a[M->n++];A->n[0]=na;A->n[1]=nb;A->n[2]=nc;A->m=m;A->t=t;memset(A->u,0,12);memset(A->w,0,12);}
static void triuv(Mesh*M,V a,V b,V c,V na,V nb,V nc,int m,float t,float u0,float w0,float u1,float w1,float u2,float w2){tri(M,a,b,c,na,nb,nc,m,t);TA*A=&M->a[M->n-1];A->u[0]=u0;A->u[1]=u1;A->u[2]=u2;A->w[0]=w0;A->w[1]=w1;A->w[2]=w2;}
static void tf(Mesh*M,V a,V b,V c,int m,float t){V n=nor(cross(sub(b,a),sub(c,a)));tri(M,a,b,c,n,n,n,m,t);}
static void quad(Mesh*M,V a,V b,V c,V d,int m,float t){V n=nor(cross(sub(b,a),sub(c,a)));triuv(M,a,b,c,n,n,n,m,t,0,0,1,0,1,1);triuv(M,a,c,d,n,n,n,m,t,0,0,1,1,0,1);}
static void box(Mesh*M,V c,V h,int m,float t){V p[8];for(int i=0;i<8;i++)p[i]=v(c.x+(i&1?h.x:-h.x),c.y+(i&2?h.y:-h.y),c.z+(i&4?h.z:-h.z));quad(M,p[4],p[5],p[7],p[6],m,t);quad(M,p[1],p[0],p[2],p[3],m,t);quad(M,p[5],p[1],p[3],p[7],m,t);quad(M,p[0],p[4],p[6],p[2],m,t);quad(M,p[6],p[7],p[3],p[2],m,t);quad(M,p[0],p[1],p[5],p[4],m,t);}
// tubo por una curva, con normales suaves
static void tube(Mesh*M,V*p,float*r,int n,int sg,int m,float t,int cap){V pr=v(1,0,0);V*R0=alloca(sizeof(V)*(sg+1)),*N0=alloca(sizeof(V)*(sg+1)),*R1=alloca(sizeof(V)*(sg+1)),*N1=alloca(sizeof(V)*(sg+1));float L=0;for(int i=0;i<n;i++){V d=nor(i==0?sub(p[1],p[0]):i==n-1?sub(p[i],p[i-1]):sub(p[i+1],p[i-1]));V u=sub(pr,mul(d,dot(pr,d)));if(len(u)<.1f)u=cross(d,v(0,0,1));u=nor(u);pr=u;V w=cross(d,u);for(int k=0;k<=sg;k++){float a=k*2*PI/sg;V q=add(mul(u,cosf(a)),mul(w,sinf(a)));N1[k]=q;R1[k]=add(p[i],mul(q,r[i]));}
  if(i){float L1=L+len(sub(p[i],p[i-1]));for(int k=0;k<sg;k++){float a=(float)k/sg,b=(float)(k+1)/sg;triuv(M,R0[k],R0[k+1],R1[k+1],N0[k],N0[k+1],N1[k+1],m,t,a,L,b,L,b,L1);triuv(M,R0[k],R1[k+1],R1[k],N0[k],N1[k+1],N1[k],m,t,a,L,b,L1,a,L1);}L=L1;}
  memcpy(R0,R1,sizeof(V)*(sg+1));memcpy(N0,N1,sizeof(V)*(sg+1));if(cap&&i==n-1)for(int k=0;k<sg;k++)tf(M,p[i],R1[k],R1[k+1],m,t);}}
// jerarquía de cajas (SAH por cubos)
typedef struct{float mn[3],mx[3],c[3];int i;}BP;
static inline float sah(const float*a,const float*b){float x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];return x*y+y*z+z*x;}
static int bvh_rec(BP*p,int s,int n,Nd*nd,int*nn,int leaf){int me=(*nn)++;float mn[3]={1e30f,1e30f,1e30f},mx[3]={-1e30f,-1e30f,-1e30f},cm[3]={1e30f,1e30f,1e30f},cx[3]={-1e30f,-1e30f,-1e30f};for(int i=s;i<s+n;i++)for(int k=0;k<3;k++){mn[k]=fminf(mn[k],p[i].mn[k]);mx[k]=fmaxf(mx[k],p[i].mx[k]);cm[k]=fminf(cm[k],p[i].c[k]);cx[k]=fmaxf(cx[k],p[i].c[k]);}
 memcpy(nd[me].mn,mn,12);memcpy(nd[me].mx,mx,12);int best=-1,bb=0;float bc=n<=leaf?n*sah(mn,mx):1e30f;
 if(n>1){for(int ax=0;ax<3;ax++){float e=cx[ax]-cm[ax];if(e<1e-9f)continue;enum{B=16};float bm[B][3],bx[B][3];int bn[B]={0};for(int b=0;b<B;b++)for(int k=0;k<3;k++){bm[b][k]=1e30f;bx[b][k]=-1e30f;}float sc=B/e*.9999f;for(int i=s;i<s+n;i++){int b=(int)((p[i].c[ax]-cm[ax])*sc);bn[b]++;for(int k=0;k<3;k++){bm[b][k]=fminf(bm[b][k],p[i].mn[k]);bx[b][k]=fmaxf(bx[b][k],p[i].mx[k]);}}
  float ra[B];int rn[B];float m2[3]={1e30f,1e30f,1e30f},x2[3]={-1e30f,-1e30f,-1e30f};int c=0;for(int b=B-1;b>0;b--){c+=bn[b];for(int k=0;k<3;k++){m2[k]=fminf(m2[k],bm[b][k]);x2[k]=fmaxf(x2[k],bx[b][k]);}ra[b]=c?sah(m2,x2):0;rn[b]=c;}
  float m1[3]={1e30f,1e30f,1e30f},x1[3]={-1e30f,-1e30f,-1e30f};c=0;for(int b=0;b<B-1;b++){c+=bn[b];for(int k=0;k<3;k++){m1[k]=fminf(m1[k],bm[b][k]);x1[k]=fmaxf(x1[k],bx[b][k]);}if(!c||!rn[b+1])continue;float cost=.7f*sah(mn,mx)+c*sah(m1,x1)+rn[b+1]*ra[b+1];if(cost<bc){bc=cost;best=ax;bb=b;}}}
  if(best<0&&n>leaf){best=3;}}
 if(best<0){nd[me].l=s;nd[me].n=n;return me;}
 int m;if(best==3)m=s+n/2;else{enum{B=16};float sc=B/(cx[best]-cm[best])*.9999f;int i=s,j=s+n-1;while(i<=j){if((int)((p[i].c[best]-cm[best])*sc)<=bb)i++;else{BP t=p[i];p[i]=p[j];p[j]=t;j--;}}m=i;}
 bvh_rec(p,s,m-s,nd,nn,leaf);int r=bvh_rec(p,m,s+n-m,nd,nn,leaf);nd[me].l=r;nd[me].n=0;return me;}
static void build(Mesh*M){if(!M->n)return;BP*p=malloc(sizeof(BP)*M->n);for(int i=0;i<M->n;i++){Tri*t=&M->t[i];for(int k=0;k<3;k++){float a=t->a[k],b=a+t->e1[k],c=a+t->e2[k];p[i].mn[k]=fminf(a,fminf(b,c));p[i].mx[k]=fmaxf(a,fmaxf(b,c));p[i].c[k]=(p[i].mn[k]+p[i].mx[k])*.5f;}p[i].i=i;}
 M->nd=malloc(sizeof(Nd)*(2*M->n+2));M->nn=0;bvh_rec(p,0,M->n,M->nd,&M->nn,4);M->nd=realloc(M->nd,sizeof(Nd)*M->nn);Tri*t=malloc(sizeof(Tri)*M->n);TA*a=malloc(sizeof(TA)*M->n);for(int i=0;i<M->n;i++){t[i]=M->t[p[i].i];a[i]=M->a[p[i].i];}free(M->t);free(M->a);M->t=t;M->a=a;M->cap=M->n;free(p);M->mn=v(M->nd[0].mn[0],M->nd[0].mn[1],M->nd[0].mn[2]);M->mx=v(M->nd[0].mx[0],M->nd[0].mx[1],M->nd[0].mx[2]);}
static Inst*IN;static int nI,cI;static Nd*TN;static int nT;static int*TO;
static inline V xp(const float*m,V p){return v(m[0]*p.x+m[1]*p.y+m[2]*p.z+m[3],m[4]*p.x+m[5]*p.y+m[6]*p.z+m[7],m[8]*p.x+m[9]*p.y+m[10]*p.z+m[11]);}
static inline V xd(const float*m,V p){return v(m[0]*p.x+m[1]*p.y+m[2]*p.z,m[4]*p.x+m[5]*p.y+m[6]*p.z,m[8]*p.x+m[9]*p.y+m[10]*p.z);}
static Inst*instM(Mesh*m,const float*M,float seed){if(nI==cI){cI=cI?cI*2:256;IN=realloc(IN,cI*sizeof(Inst));}Inst*n=&IN[nI++];n->m=m;memcpy(n->M,M,48);n->seed=seed;n->tint=v(1,1,1);
 float a=M[0],b=M[1],c=M[2],d=M[4],e=M[5],f=M[6],g=M[8],h=M[9],i=M[10];float D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);D=1/D;float*I=n->I;I[0]=(e*i-f*h)*D;I[1]=(c*h-b*i)*D;I[2]=(b*f-c*e)*D;I[4]=(f*g-d*i)*D;I[5]=(a*i-c*g)*D;I[6]=(c*d-a*f)*D;I[8]=(d*h-e*g)*D;I[9]=(b*g-a*h)*D;I[10]=(a*e-b*d)*D;V t=v(M[3],M[7],M[11]);for(int k=0;k<3;k++)I[k*4+3]=-(I[k*4]*t.x+I[k*4+1]*t.y+I[k*4+2]*t.z);return n;}
// posición, giro en vertical, escala y arriba
static Inst*inst(Mesh*m,V p,float ry,V s,V up,float seed){up=nor(up);V r=nor(cross(fabsf(up.z)<.9f?up:v(1,0,0),v(0,0,1)));V x=nor(sub(v(1,0,0),mul(up,up.x)));if(fabsf(up.x)>.95f)x=r;V z=cross(x,up);float c=cosf(ry),q=sinf(ry);V X=add(mul(x,c),mul(z,q)),Z=add(mul(x,-q),mul(z,c));float M[12]={X.x*s.x,up.x*s.y,Z.x*s.z,p.x,X.y*s.x,up.y*s.y,Z.y*s.z,p.y,X.z*s.x,up.z*s.y,Z.z*s.z,p.z};return instM(m,M,seed);}
#define UP v(0,1,0)
#define S1(k) v(k,k,k)
static void buildTop(void){BP*p=malloc(sizeof(BP)*nI);for(int i=0;i<nI;i++){Inst*n=&IN[i];for(int k=0;k<3;k++){p[i].mn[k]=1e30f;p[i].mx[k]=-1e30f;}for(int c=0;c<8;c++){V q=xp(n->M,v(c&1?n->m->mx.x:n->m->mn.x,c&2?n->m->mx.y:n->m->mn.y,c&4?n->m->mx.z:n->m->mn.z));float a[3]={q.x,q.y,q.z};for(int k=0;k<3;k++){p[i].mn[k]=fminf(p[i].mn[k],a[k]);p[i].mx[k]=fmaxf(p[i].mx[k],a[k]);}}for(int k=0;k<3;k++)p[i].c[k]=(p[i].mn[k]+p[i].mx[k])*.5f;p[i].i=i;}
 TN=malloc(sizeof(Nd)*(2*nI+2));nT=0;bvh_rec(p,0,nI,TN,&nT,1);TO=malloc(4*nI);for(int i=0;i<nI;i++)TO[i]=p[i].i;free(p);}
typedef struct{float t,u,w;int tr,in;}Hit;
static inline float bx(const Nd*n,__m128 o,__m128 id,float tm){__m128 a=_mm_mul_ps(_mm_sub_ps(_mm_loadu_ps(n->mn),o),id),b=_mm_mul_ps(_mm_sub_ps(_mm_loadu_ps(n->mx),o),id);__m128 lo=_mm_min_ps(a,b),hi=_mm_max_ps(a,b);float t0=fmaxf(fmaxf(((float*)&lo)[0],((float*)&lo)[1]),fmaxf(((float*)&lo)[2],0)),t1=fminf(fminf(((float*)&hi)[0],((float*)&hi)[1]),fminf(((float*)&hi)[2],tm));return t0<=t1*1.0000004f?t0:1e30f;}
static inline V inv(V d){return v(1/(fabsf(d.x)>1e-12f?d.x:1e-12f),1/(fabsf(d.y)>1e-12f?d.y:1e-12f),1/(fabsf(d.z)>1e-12f?d.z:1e-12f));}
static int meshHit(Mesh*M,V o,V d,Hit*h,int any){V i=inv(d);__m128 O=_mm_setr_ps(o.x,o.y,o.z,0),I=_mm_setr_ps(i.x,i.y,i.z,0);int st[96],sp=0,n=0,got=0;Nd*N=M->nd;if(bx(&N[0],O,I,h->t)>1e29f)return 0;for(;;){Nd*q=&N[n];if(q->n){for(int k=q->l;k<q->l+q->n;k++){Tri*t=&M->t[k];float px=d.y*t->e2[2]-d.z*t->e2[1],py=d.z*t->e2[0]-d.x*t->e2[2],pz=d.x*t->e2[1]-d.y*t->e2[0];float det=t->e1[0]*px+t->e1[1]*py+t->e1[2]*pz;if(fabsf(det)<1e-14f)continue;float f=1/det,sx=o.x-t->a[0],sy=o.y-t->a[1],sz=o.z-t->a[2];float u=(sx*px+sy*py+sz*pz)*f;if(u<0||u>1)continue;float qx=sy*t->e1[2]-sz*t->e1[1],qy=sz*t->e1[0]-sx*t->e1[2],qz=sx*t->e1[1]-sy*t->e1[0];float w=(d.x*qx+d.y*qy+d.z*qz)*f;if(w<0||u+w>1)continue;float T=(t->e2[0]*qx+t->e2[1]*qy+t->e2[2]*qz)*f;if(T>1e-4f&&T<h->t){h->t=T;h->u=u;h->w=w;h->tr=k;got=1;if(any)return 1;}}
   if(!sp)return got;n=st[--sp];continue;}
  int a=n+1,b=q->l;float ta=bx(&N[a],O,I,h->t),tb=bx(&N[b],O,I,h->t);if(ta>tb){int x=a;a=b;b=x;float y=ta;ta=tb;tb=y;}if(ta>1e29f){if(!sp)return got;n=st[--sp];}else{if(tb<1e29f)st[sp++]=b;n=a;}}}
static int trace(V o,V d,float tm,Hit*h,int any){h->t=tm;h->in=-1;V i=inv(d);__m128 O=_mm_setr_ps(o.x,o.y,o.z,0),I=_mm_setr_ps(i.x,i.y,i.z,0);int st[96],sp=0,n=0;if(bx(&TN[0],O,I,tm)>1e29f)return 0;for(;;){Nd*q=&TN[n];if(q->n){for(int k=q->l;k<q->l+q->n;k++){int x=TO[k];Inst*g=&IN[x];if(meshHit(g->m,xp(g->I,o),xd(g->I,d),h,any)){h->in=x;if(any)return 1;}}if(!sp)break;n=st[--sp];continue;}
  int a=n+1,b=q->l;float ta=bx(&TN[a],O,I,h->t),tb=bx(&TN[b],O,I,h->t);if(ta>tb){int x=a;a=b;b=x;float y=ta;ta=tb;tb=y;}if(ta>1e29f){if(!sp)break;n=st[--sp];}else{if(tb<1e29f)st[sp++]=b;n=a;}}return h->in>=0;}
// texturas
typedef struct{int n;float*d;float*m[8];int mn[8];int lv;}Tex;
static Tex tex(const char*f){Tex t={0};t.n=1024;t.d=malloc(1024*1024*12);FILE*g=fopen(f,"rb");if(!g||fread(t.d,12,1024*1024,g)!=1024*1024){fprintf(stderr,"falta %s\n",f);exit(1);}fclose(g);t.m[0]=t.d;t.mn[0]=1024;for(int l=1;l<7;l++){int n=t.mn[l-1]/2;t.mn[l]=n;t.m[l]=malloc(n*n*12);for(int y=0;y<n;y++)for(int x=0;x<n;x++)for(int c=0;c<3;c++){int N=n*2;float*s=t.m[l-1];t.m[l][(y*n+x)*3+c]=.25f*(s[(2*y*N+2*x)*3+c]+s[(2*y*N+2*x+1)*3+c]+s[((2*y+1)*N+2*x)*3+c]+s[((2*y+1)*N+2*x+1)*3+c]);}}t.lv=7;return t;}
static V tx(const Tex*t,float u,float w,int l){l=l<0?0:l>=t->lv?t->lv-1:l;int n=t->mn[l];u=(u-floorf(u))*n-.5f;w=(w-floorf(w))*n-.5f;int x=(int)floorf(u),y=(int)floorf(w);float fx=u-x,fy=w-y;const float*d=t->m[l];
 #define P(i,j) (d+(((y+j)&(n-1))*n+((x+i)&(n-1)))*3)
 const float*a=P(0,0),*b=P(1,0),*c=P(0,1),*e=P(1,1);float r[3];for(int k=0;k<3;k++)r[k]=mixf(mixf(a[k],b[k],fx),mixf(c[k],e[k],fx),fy);return v(r[0],r[1],r[2]);
 #undef P
}
