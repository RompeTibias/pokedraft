#include "esc.c"
// estadio: césped de verdad cortado a franjas, gradas llenas y focos
#define CZ -11.4f
static float linea(float x,float z){float d=1e9f,r=sqrtf(x*x+(z-CZ)*(z-CZ));d=fminf(d,fabsf(r-1.75f));d=fminf(d,fabsf(r-.62f));if(fabsf(x)<9.6f&&r>1.75f)d=fminf(d,fabsf(z-CZ));if(fabsf(x)<9.64f){d=fminf(d,fabsf(z+19.6f));d=fminf(d,fabsf(z+3.2f));}if(z>-19.64f&&z<-3.1f)d=fminf(d,fabsf(fabsf(x)-9.6f));return d;}
static V cesped(float x,float z,float k){float f=x/2.4f+100;int b=(int)floorf(f)&1;V a=b?hex(0x3f8f22):hex(0x59ad2b);a=mul(a,.80f+.40f*NOISE2(x,z,1.2f,4));float l=linea(x,z);if(l<.062f)a=mixv(v(.86f,.88f,.84f),a,ss(.045f,.062f,l+.02f*(k-.5f)));return a;}
static float hz0(float x,float z){(void)x;(void)z;return 0;}
static float q1(float x,float z){(void)x;(void)z;return .9f;}
static void mT(int m,V p,V n,float u,float w,float t,Inst*in,float D,Mat*o){
 if(m==M_PITCH){o->al=mul(cesped(p.x,p.z,.5f),D>26?.92f:.55f);o->ro=.8f;return;}
 if(m==M_GRASS){o->al=mul(cesped(p.x,p.z,t),.42f+.80f*w);int b=(int)floorf(p.x/2.4f+100)&1;(void)b;o->tr=.4f;o->ro=.5f;return;}
 if(m==M_CLOTH){o->al=mul(v(1,1,1),.85f+.2f*fbm(mul(p,24),2));o->ro=.9f;return;}
 if(m==M_SKIN){float s=in->seed;V k=s<.3f?hex(0xf0c8a0):s<.55f?hex(0xd9a273):s<.8f?hex(0xa86f45):hex(0x6b4329);V h=s*7-floorf(s*7)<.4f?hex(0x1c1512):s*7-floorf(s*7)<.7f?hex(0x4d2f1a):hex(0xc79a4b);o->al=t>.5f?h:k;V q=in->tint;o->al=v(o->al.x/fmaxf(q.x,.02f),o->al.y/fmaxf(q.y,.02f),o->al.z/fmaxf(q.z,.02f));o->ro=.8f;return;}
 if(m==M_PLAIN){o->al=mul(hex(0x4a5470),.75f+.35f*fbm(mul(p,1.7f),4));o->ro=.7f;return;}
 if(m==M_TILE){int k=(int)(u*1.0f);float x=w;(void)x;int c=(int)t;V C[4]={v(2.4f,.28f,.16f),v(.22f,.55f,2.6f),v(2.7f,1.75f,.22f),v(1.9f,2.0f,2.1f)};V a=C[c&3];float f=.5f+.5f*sinf(p.y*14+p.x*.9f+p.z*.9f);(void)k;float st=fabsf(fmodf(fabsf(u*4),1)-.5f);o->em=mul(a,.55f+.35f*f*(st>.12f));o->al=v(0,0,0);o->f0=.04f;o->ro=.2f;return;}
 comun(m,p,n,u,w,t,in,D,o);if(m==M_METAL){o->al=mul(hex(0x9aa3b4),.8f+.3f*fbm(mul(p,2),3));}}
static V sT(V d){float h=sat(d.y);V c=mixv(v(.34f,.30f,.52f),v(.035f,.065f,.22f),ss(0,.35f,h));float n=fbm(v(d.x/(h+.12f)*1.2f,3,d.z/(h+.12f)*1.2f),5);c=mixv(c,v(.42f,.26f,.40f),ss(.5f,.8f,n)*(1-ss(.1f,.6f,h))*.6f);if(d.y<0)c=v(.05f,.07f,.05f);return c;}
static Mesh*persona(int pose){Mesh*M=mk();V p[6]={v(0,0,0),v(0,.18f,0),v(0,.36f,0),v(0,.52f,0),v(0,.60f,0),v(0,.66f,0)};float r[6]={.17f,.175f,.185f,.205f,.12f,.055f};tube(M,p,r,6,16,M_CLOTH,0,0);int nu=18,nv=12;for(int j=0;j<nv;j++)for(int i=0;i<nu;i++){V q[4],n[4];for(int k=0;k<4;k++){float a=(i+(k==1||k==2))*2*PI/nu,b=(float)(j+(k>1))/nv*PI;n[k]=v(sinf(b)*cosf(a),cosf(b),sinf(b)*sinf(a));q[k]=add(v(0,.79f,0),v(n[k].x*.105f,n[k].y*.13f,n[k].z*.115f));}float pe=(j<4||(j<8&&i>9))?1:0;tri(M,q[0],q[2],q[1],n[0],n[2],n[1],M_SKIN,pe);tri(M,q[0],q[3],q[2],n[0],n[3],n[2],M_SKIN,pe);}
 for(int s=-1;s<2;s+=2){V a[4];if(pose==0){a[0]=v(s*.19f,.52f,0);a[1]=v(s*.25f,.36f,.05f);a[2]=v(s*.20f,.22f,.17f);a[3]=v(s*.13f,.20f,.26f);}else if(pose==1){a[0]=v(s*.19f,.53f,0);a[1]=v(s*.30f,.68f,.05f);a[2]=v(s*.32f,.88f,.06f);a[3]=v(s*.30f,1.05f,.06f);}else{a[0]=v(s*.19f,.53f,0);a[1]=v(s*.28f,.45f,.10f);a[2]=v(s*.16f,.52f,.24f);a[3]=v(s*.05f,.58f,.28f);}float q[4]={.065f,.055f,.045f,.038f};tube(M,a,q,3,9,M_CLOTH,0,0);V b[2]={a[2],a[3]};float q2[2]={.043f,.040f};tube(M,b,q2,2,9,M_SKIN,0,1);}build(M);return M;}
int main(int c,char**a){W=atoi(a[1]);HH=atoi(a[2]);SPP=atoi(a[3]);S.cam=v(0,1.85f,0);S.pitch=.090f;S.hf=1.05f;S.nb=5;S.sun=nor(v(-.45f,.78f,.44f));S.sunE=v(7.6f,7.5f,7.0f);S.ang=.05f;S.fog=v(.20f,.24f,.40f);S.fd=.0030f;S.fh=.01f;S.sky=sT;S.mat=mT;S.expo=1.05f;S.estr=1;PAL[0]=v(26,26,24);
 {Mesh*M=mk();quad(M,v(-60,0,8),v(60,0,8),v(60,0,-60),v(-60,0,-60),M_PITCH,0);build(M);instM(M,ID,0);}
 Mesh*P[4],*L[3];for(int i=0;i<4;i++)P[i]=baldosa(9000,1,.022f,.036f,.0026f,.55f,M_GRASS,2);for(int i=0;i<3;i++)L[i]=baldosa(9000,2,.028f,.040f,.0055f,.5f,M_GRASS,1);siembra(P,4,1,2.6f,14,.70f,hz0,q1,1);siembra(L,3,2,14,26,.72f,hz0,q1,1);
 // gradas en curva
 float cx=0,cz=-3;int rows=0;Mesh*G0=mk();float RX=26,RZ=21.5f;Mesh*Pe[3]={persona(0),persona(1),persona(2)};V CO[9]={hex(0xd8443a),hex(0x3f6fd8),hex(0xf0c648),hex(0xf2f2ee),hex(0x4fb3bd),hex(0xec8a48),hex(0x454b63),hex(0xe9e4d8),hex(0x7a8fb8)};
 int seg=200;float y=1.25f,r=0;for(int ti=0;ti<2;ti++){int N=ti?17:12;if(ti){y+=2.1f;r+=.6f;}for(int k=0;k<N;k++,rows++){float ry=.44f+(ti?.10f:0),rd=.80f;for(int i=0;i<seg;i++){float t0=-PI*(-.16f+1.32f*i/seg),t1=-PI*(-.16f+1.32f*(i+1)/seg);
    #define PT(t,rr,yy) v(cx+(RX+(rr))*cosf(t),yy,cz+(RZ+(rr))*sinf(t))
    quad(G0,PT(t0,r,y),PT(t1,r,y),PT(t1,r+rd,y),PT(t0,r+rd,y),M_PLAIN,0);quad(G0,PT(t0,r,y-ry-(k==0?1.6f:0)),PT(t1,r,y-ry-(k==0?1.6f:0)),PT(t1,r,y),PT(t0,r,y),M_PLAIN,0);}
   float Lr=(RX+RZ)*.5f+r;int np=(int)(PI*1.32f*Lr/.60f);for(int i=0;i<np;i++){float t=-PI*(-.16f+1.32f*(i+RR(.3f,.7f))/np);float es=fmodf(-t*9.5f/PI+20,1);if(es<.055f)continue;if(R01<.045f)continue;int po=R01<.32f?1:R01<.4f?2:0;V p=PT(t,r+.42f,y-.02f);if(p.z>4)continue;Inst*n=inst(Pe[po],p,-t+PI/2+PI+RR(-.3f,.3f),v(1.05f,RR(.95f,1.12f),1.05f),UP,R01);float zn=sinf(t*3+.6f);int ci=(int)(R01*8.99f);if(R01<.30f)ci=zn>0?0:1;n->tint=CO[ci];}
   y+=ry;r+=rd;}
  if(ti==0){for(int i=0;i<seg;i++){float t0=-PI*(-.16f+1.32f*i/seg),t1=-PI*(-.16f+1.32f*(i+1)/seg);quad(G0,PT(t0,r+.6f,y-1.f),PT(t1,r+.6f,y-1.f),PT(t1,r+.6f,y+1.9f),PT(t0,r+.6f,y+1.9f),M_PLAIN,0);float yy=y+1.05f;quad(G0,PT(t0,r+.52f,yy),PT(t1,r+.52f,yy),PT(t1,r+.52f,yy+.62f),PT(t0,r+.52f,yy+.62f),M_TILE,(i/10)%4);}}}
 // vallas de luz junto al césped
 for(int i=0;i<seg;i++){float t0=-PI*(-.16f+1.32f*i/seg),t1=-PI*(-.16f+1.32f*(i+1)/seg);int k=(i/6)%4;V q0=PT(t0,-1.6f,0),q1_=PT(t1,-1.6f,0);quad(G0,q0,q1_,add(q1_,v(0,.95f,0)),add(q0,v(0,.95f,0)),M_TILE,k);TA*A=&G0->a[G0->n-1];for(int z=0;z<2;z++){A=&G0->a[G0->n-1-z];}quad(G0,add(q0,v(0,.95f,0)),add(q1_,v(0,.95f,0)),add(PT(t1,-1.45f,0),v(0,.97f,0)),add(PT(t0,-1.45f,0),v(0,.97f,0)),M_METAL,0);}
 // cubierta y focos
 for(int i=0;i<seg;i++){float t0=-PI*(-.16f+1.32f*i/seg),t1=-PI*(-.16f+1.32f*(i+1)/seg);quad(G0,PT(t0,r-9,y+4.2f),PT(t1,r-9,y+4.2f),PT(t1,r+2,y+5.6f),PT(t0,r+2,y+5.6f),M_METAL,0);quad(G0,PT(t0,r+1,y-3),PT(t1,r+1,y-3),PT(t1,r+1,y+5.5f),PT(t0,r+1,y+5.5f),M_PLAIN,0);if(i%4==0){V p[2]={PT(t0,r-9,y+3.6f),PT(t0,r+1.5f,y+4.9f)};float q[2]={.10f,.14f};tube(G0,p,q,2,8,M_METAL,0,0);}
  if(i%8<3){V b=PT(t0,r-9.1f,y+3.25f),d=PT(t1,r-9.1f,y+3.25f);quad(G0,b,d,add(d,v(0,.75f,0)),add(b,v(0,.75f,0)),M_EMIT,0);}}
 build(G0);instM(G0,ID,0);
 buildTop();mkEnv();render(a[4]);return 0;}
