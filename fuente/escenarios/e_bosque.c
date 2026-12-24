#include "esc.c"
// bosque: claro con hierba de verdad, árboles, setas y rayos de sol
static float hB(float x,float z){float d=sqrtf(x*x*1.3f+(z+13)*(z+13)*.8f);float k=ss(9,24,d);return (NOISE2(x+50,z,.12f,4)-.5f)*(.35f+2.6f*k)+(NOISE2(x,z+9,.9f,3)-.5f)*.09f+k*.5f+ss(35,110,-z)*4;}
static float qB(float x,float z){return .55f+.6f*NOISE2(x,z,.33f,3);}
static float qA(float x,float z){float e=ss(4.5f,10,fabsf(x)+fmaxf(0,-z-14)*.35f);return R01<.10f+.7f*e?.4f+.6f*e:0;}
static void mB(int m,V p,V n,float u,float w,float t,Inst*in,float D,Mat*o){if(m==M_GTERR){int l=(int)(log2f(fmaxf(D,1)*.35f));V c=tx(&TD,p.x*.16f,p.z*.16f,l),nm=tx(&TN_,p.x*.16f,p.z*.16f,l);o->al=v(c.x*c.x,c.y*c.y,c.z*c.z);o->al=mixv(o->al,hex(0x3a2c18),.45f*sat(NOISE2(p.x,p.z,.8f,4)*2-.6f));o->al=mul(o->al,1.1f);o->n=nor(add(n,v((nm.x-.5f)*1.6f,0,(nm.y-.5f)*1.6f)));return;}comun(m,p,n,u,w,t,in,D,o);}
static V sB(V d){float h=sat(d.y);V c=mixv(v(.80f,.93f,.72f),v(.25f,.48f,.82f),powf(h,.55f));float s=sat(dot(d,S.sun));c=add(c,mul(v(1.2f,1.0f,.6f),.6f*powf(s,6)+3*powf(s,80)));V q=v(d.x/(d.y+.15f),0,d.z/(d.y+.15f));float k=sat(fbm(v(q.x*1.6f,3,q.z*1.6f),6)*2.6f-1.15f)*ss(.0f,.2f,d.y);c=mixv(c,v(1.25f,1.22f,1.1f),k*.7f);if(d.y<0)c=mul(v(.2f,.28f,.1f),1+d.y);return c;}
int main(int c,char**a){W=atoi(a[1]);HH=atoi(a[2]);SPP=atoi(a[3]);S.cam=v(0,1.75f,0);S.cam.y+=hB(0,0);S.pitch=.075f;S.hf=1.05f;S.nb=5;S.sun=nor(v(-.42f,.90f,-.22f));S.sunE=v(13.5f,11.6f,8.0f);S.ang=.012f;S.fog=v(.30f,.46f,.24f);S.fd=.0052f;S.fh=.07f;S.shaft=.0055f;S.sky=sB;S.mat=mB;S.expo=1.4f;PAL[8]=hex(0x7f6be0);PAL[9]=hex(0xf4f1ff);PAL[10]=hex(0xf07aa8);PAL[11]=hex(0xffe45a);
 TD=tex("terr_d.f32");TN_=tex("terr_n.f32");instM(terr(hB,1.2f,260,900,900,1.25f,M_GTERR),ID,0);
 Mesh*P[5],*L[3],*F0[3],*A2[3];for(int i=0;i<5;i++)P[i]=baldosa(3600,1,.045f,.12f,.0030f,.75f,M_GRASS,3);for(int i=0;i<3;i++){L[i]=baldosa(5200,2,.07f,.15f,.0062f,.7f,M_GRASS,2);F0[i]=baldosa(6500,5,.10f,.24f,.016f,.7f,M_GRASS,1);A2[i]=baldosa(420,1,.14f,.36f,.0046f,.9f,M_GRASS,4);}
 siembra(P,5,1,2.2f,15,.72f,hB,qB,1);siembra(L,3,2,15,34,.72f,hB,qB,1);siembra(F0,3,5,34,120,.72f,hB,qB,1.2f);siembra(A2,3,1,2.6f,30,.72f,hB,qA,1);
 Mesh*T[3];for(int i=0;i<3;i++)T[i]=arbol(RR(.42f,.56f),RR(10,12.5f),.115f,95);
 float X[][3]={{-8.5f,-11,1.25f},{7.9f,-10.8f,1.3f},{-11.5f,-17,1.1f},{11.8f,-18.5f,1.15f},{-8.8f,-25,1},{7.8f,-26.5f,1.05f},{-14,-28,1.1f},{15.5f,-30,1.1f},{-4.1f,-38,.95f},{4.3f,-39,1},{-9.5f,-38,1.05f},{11.5f,-42,1.05f}};
 for(int i=0;i<12;i++)inst(T[i%3],v(X[i][0],hB(X[i][0],X[i][1])-.1f,X[i][1]),RR(0,6.28f),S1(X[i][2]),v(RR(-.05f,.05f),1,RR(-.05f,.05f)),R01);
 for(int i=0;i<150;i++){float z=-RR(44,170),x=RR(-1,1)*(8+fabsf(z)*.85f);if(fabsf(x+z*.02f)<3.2f&&z>-95)continue;inst(T[i%3],v(x,hB(x,z)-.2f,z),RR(0,6.28f),S1(RR(.8f,1.35f)),UP,R01);}
 for(int i=0;i<26;i++){float z=RR(0,26),x=RR(-1,1)*26;if(z<14&&fabsf(x)<7)continue;inst(T[i%3],v(x,0,z),RR(0,6.28f),S1(1.1f),UP,R01);}
 Mesh*B[2]={mata(5200,1,.055f,M_LEAF),mata(4200,1,.07f,M_LEAF)};Mesh*F[2]={helecho(13,.8f),helecho(10,.65f)};
 for(int i=0;i<120;i++){float z=-RR(9,60),sd=R01<.5f?-1:1,x=sd*(RR(6.2f,9)+fabsf(z)*RR(.1f,.6f));if(z<-34)x=RR(-1,1)*fabsf(z)*.8f;inst(B[i&1],v(x,hB(x,z)-.12f,z),RR(0,6.28f),v(RR(.55f,1.3f),RR(.5f,1.1f),RR(.55f,1.3f)),UP,R01);}
 for(int i=0;i<150;i++){float z=-RR(6,40),sd=R01<.5f?-1:1,x=sd*(RR(4.7f,7)+fabsf(z)*RR(.05f,.5f));inst(F[i&1],v(x,hB(x,z)-.03f,z),RR(0,6.28f),S1(RR(.6f,1.3f)),UP,R01);}
 Mesh*K[4];for(int i=0;i<4;i++)K[i]=roca(.42f,M_ROCK,220,.72f);float Y[][3]={{-5.6f,-9.2f,.62f},{-6.3f,-8.5f,.34f},{6,-9.9f,.5f},{5.2f,-15.5f,.42f},{-4.9f,-19,.5f},{9.3f,-14,1.1f},{-9.6f,-13.5f,1.25f},{.6f,-31,.7f}};for(int i=0;i<8;i++)inst(K[i%4],v(Y[i][0],hB(Y[i][0],Y[i][1])+Y[i][2]*.12f,Y[i][1]),i*1.3f,S1(Y[i][2]),UP,R01);
 Mesh*q=seta();float Z[][3]={{-5.05f,-8.1f,.62f},{-4.72f,-7.75f,.36f},{-5.45f,-7.85f,.3f},{5.3f,-8.3f,.7f},{5.75f,-7.9f,.42f},{4.95f,-7.95f,.27f},{6.9f,-11.5f,.8f},{-6.7f,-12.6f,.7f},{3.9f,-18.5f,.5f}};for(int i=0;i<9;i++)inst(q,v(Z[i][0],hB(Z[i][0],Z[i][1])-.03f,Z[i][1]),i,S1(Z[i][2]),v(RR(-.15f,.15f),1,RR(-.1f,.1f)),R01);
 Mesh*f[2]={flor(5,.028f,.19f),flor(8,.024f,.16f)};for(int i=0;i<5200;i++){float z=-RR(3.6f,34),x=RR(-1,1)*(3+fabsf(z)*.72f);if(NOISE2(x+20,z,.38f,3)<.50f+.06f*lens(x,0,3))continue;inst(f[i&1],v(x,hB(x,z),z),RR(0,6.28f),S1(RR(1.3f,2.1f)),v(RR(-.3f,.3f),1,RR(-.3f,.3f)),R01);}
 buildTop();long tt=0;for(int i=0;i<nI;i++)tt+=IN[i].m->n;fprintf(stderr,"%d copias, %.0f M triángulos\n",nI,tt/1e6);mkEnv();render(a[4]);return 0;}
