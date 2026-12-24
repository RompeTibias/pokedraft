#include "nucleo.h"
#include "motor.h"
#include "gen.h"
static Tex TD,TN_,TR,TRN,TRM;
static float hrock(V p){return ridge(mul(p,1.7f),5)*.5f+fbm(mul(p,9),4)*.28f+fbm(mul(p,38),3)*.08f;}
static float hbark(V p){V q=v(p.x*9,p.y*1.6f,p.z*9);float w=fbm(mul(p,2.2f),3);q.x+=w*3;q.z+=w*2;return .7f*ridge(q,4)+.18f*fbm(v(p.x*40,p.y*16,p.z*40),3);}
static float hsand(V p){float w=fbm(v(p.x*.5f,0,p.z*.5f),3);return .5f+.5f*sinf((p.x*.35f+p.z*1.2f+w*5)*9)*(.35f+.65f*fbm(v(p.x*.8f+4,2,p.z*.8f),2))+.25f*fbm(v(p.x*30,p.y*30,p.z*30),3);}
static V rockc(V p,V n){float a=fbm(mul(p,1.3f),5),b=fbm(mul(p,14),4);V c=mixv(hex(0x6d6a63),hex(0x9c958a),a);c=mixv(c,hex(0x4a4742),sat(b*1.8f-.75f));c=mul(c,.72f+.5f*fbm(mul(p,60),2));(void)n;return c;}
static void comun(int m,V p,V n,float u,float w,float t,Inst*in,float D,Mat*o){float s=in->seed;(void)u;float e=fmaxf(.002f,D*.0006f);
 switch(m){
 case M_GRASS:{V a=mixv(hex(0x1f4a10),hex(0x255c14),t),b=mixv(hex(0x6f9a14),hex(0xa9c61a),ns3(v(p.x*.35f,0,p.z*.35f))*.8f+t*.35f);if(t>.93f)b=mixv(b,hex(0xc9b768),.7f);float k=ns3(v(p.x*1.1f,7,p.z*1.1f));b=mixv(b,hex(0x4b7d0e),sat(k*1.6f-.5f));o->al=mixv(a,b,powf(w,.8f));o->al=mul(o->al,.45f+.75f*w);o->tr=.55f;o->ro=.55f;o->f0=.035f;break;}
 case M_BARK:{o->n=bump(n,p,hbark,.055f,e);float h=hbark(p);o->al=mixv(hex(0x241a12),hex(0x7a6048),sat(h*1.25f));o->al=mixv(o->al,hex(0x94886f),.22f*sat(fbm(mul(p,.9f),5)*2-.7f));float ms=sat(fbm(mul(p,1.1f),6)*2.2f-.62f-.20f*p.y+.35f*n.x);if(S.fd>0&&S.estr==0)o->al=mixv(o->al,mixv(hex(0x3d5a14),hex(0x7f9a2a),fbm(mul(p,45),2)),ms*.85f);o->ro=.95f;break;}
 case M_LEAF:{V a=mixv(hex(0x3d7a16),hex(0x8dbb26),t);if(t>.9f)a=mixv(a,hex(0xb7b43a),.6f);a=mul(a,.85f+.3f*s);float vv=fabsf(u-.5f);a=mul(a,1-.25f*lens(vv,0,.05f));o->al=a;o->tr=.75f;o->ro=.45f;o->f0=.04f;break;}
 case M_ROCK:{o->n=bump(n,p,hrock,.09f,e);o->al=rockc(p,n);if(S.estr==0){float ms=sat((o->n.y-.35f)*2.4f)*sat(fbm(mul(p,1.9f),4)*3-1.05f);o->al=mixv(o->al,mixv(hex(0x34520f),hex(0x86a02c),fbm(mul(p,50),2)),ms);}o->ro=.85f;break;}
 case M_MUSH:if(t>.9f){float id,ed;V q=v((p.x-in->M[3])/in->M[0]*1.f,0,0);(void)q;V lp=xp(in->I,p);float d=voro(v(lp.x*7+s*9,lp.y*7,lp.z*7),&id,&ed);float sp=1-ss(.24f,.3f,d+.12f*(id-.5f));o->al=mixv(mixv(hex(0xa31710),hex(0xd8321c),fbm(mul(lp,6),3)),hex(0xf1e6cf),sp);o->ro=.32f;o->f0=.045f;}else{o->al=mixv(hex(0xd9c9a4),hex(0xf0e6cc),fbm(mul(p,30),3));o->tr=.2f;}break;
 case M_PETAL:o->al=t>.5f?hex(0xf2c31c):mixv(PAL[8+(int)(s*3.99f)],v(1,1,1),.1f);o->tr=.5f;break;
 case M_SAND:{o->n=bump(n,p,hsand,.03f*ss(60,10,D),e*1.5f);float a=fbm(v(p.x*.7f,1,p.z*.7f),4),g=ns3(mul(p,240));o->al=mixv(hex(0xd8b684),hex(0xf0d9ae),a);float g2=h3((int)floorf(p.x*330),(int)floorf(p.y*330),(int)floorf(p.z*330)),g3=ns3(mul(p,75));float kk=ss(26,7,D);o->al=mul(o->al,1+kk*(.44f*(g2-.5f)+.34f*(g3-.5f))+.22f*(ns3(mul(p,18))-.5f));if(g2>.985f&&D<12)o->al=mul(o->al,.38f);if(g2<.012f&&D<12)o->al=mul(o->al,1.35f);break;}
 case M_PTRUNK:{float r=.5f+.5f*sinf(w*42);o->n=bump(n,p,hbark,.02f,e);o->al=mixv(hex(0x54402c),hex(0xa58a68),r*.6f+.4f*fbm(mul(p,20),3));o->ro=.9f;break;}
 case M_PLEAF:o->al=t>.8f?hex(0x9a9a3c):mixv(hex(0x2c6a16),hex(0x86ab28),t*1.2f);o->tr=.55f;o->ro=.35f;o->f0=.05f;break;
 case M_PINE:o->al=mixv(hex(0x12331c),hex(0x2f5a30),t);o->tr=.25f;o->ro=.6f;break;
 case M_METAL:o->al=mul(hex(0x8d949c),.8f+.3f*fbm(mul(p,4),3));o->me=1;o->ro=.42f;break;
 case M_GOLD:o->al=v(1,.72f,.28f);o->me=1;o->ro=.2f+.18f*fbm(mul(p,7),3);break;
 case M_EMIT:o->em=PAL[(int)t];o->al=v(0,0,0);o->f0=0;break;
 }}
#define NOISE2(x,z,f,o) fbm(v((x)*(f),0,(z)*(f)),o)

// nubes con volumen, vistas desde la cámara
static float densN(V p,float y0,float y1,float cov,float esc){float h=(p.y-y0)/(y1-y0);if(h<0||h>1)return 0;float s=fbm(mul(p,esc),4),d=s*.72f+.28f*fbm(mul(p,esc*5.3f),3);d-=1-cov;d-=.28f*h*h+.05f*(1-ss(0,.12f,h));return sat(d*5);}
static V nubes(V d,V base,float y0,float y1,float cov,float esc,V luz,V som,float ext){if(fabsf(d.y)<.004f)return base;float a=y0/d.y,b=y1/d.y;if(b<a){float t=a;a=b;b=t;}if(b<0)return base;a=fmaxf(a,0);b=fminf(b,a+(y1-y0)*7);int N=44;float dt=(b-a)/N,T=1;V L=v(0,0,0);float jit=h3((int)(d.x*9e3f),(int)(d.y*9e3f),(int)(d.z*9e3f));for(int i=0;i<N&&T>.02f;i++){V p=mul(d,a+(i+jit)*dt);float q=densN(p,y0,y1,cov,esc);if(q<=0)continue;float sh=0;for(int k=1;k<=4;k++)sh+=densN(add(p,mul(S.sun,(y1-y0)*.10f*k*k*.6f)),y0,y1,cov,esc)*k;float li=expf(-sh*.26f),pw=1-expf(-q*4);float hg=.6f+1.6f*powf(sat(dot(d,S.sun)),12);V c=add(mul(som,.55f+.45f*(p.y-y0)/(y1-y0)),mul(luz,li*pw*hg));float al=1-expf(-q*dt*ext);L=add(L,mul(c,al*T));T*=1-al;}float far=expf(-a*.00012f);return mixv(base,add(L,mul(base,T)),far);}
static float hstra(V p){float w=fbm(mul(p,.35f),3)*1.4f;float y=p.y+w;float a=ns3(v(3,y*2.2f,7)),b=ns3(v(9,y*7.5f,1));return .6f*a+.3f*b+.35f*fbm(v(p.x*3,p.y*9,p.z*3),4)+.12f*fbm(mul(p,24),3);}
static V stra(V p){float w=fbm(v(p.x*.11f,p.y*.25f,p.z*.11f),4)*2.6f;float y=p.y*.9f+w;float a=ns3(v(1,y*1.15f,5)),b=ns3(v(7,y*4.3f,2)),c=fbm(v(p.x*.9f,p.y*3,p.z*.9f),4);V q=mixv(hex(0x9c3d1c),hex(0xdd7a3a),a);q=mixv(q,hex(0xf0b478),ss(.62f,.80f,b)*.8f);q=mixv(q,hex(0x6f2614),ss(.70f,.86f,ns3(v(3,y*2.4f,9)))*.7f);return mul(q,.72f+.5f*c);}
static float hrip(V p){return fbm(v(p.x*1.4f,p.y,p.z*3.2f),4)*.6f+fbm(v(p.x*7,1,p.z*11),3)*.25f;}
