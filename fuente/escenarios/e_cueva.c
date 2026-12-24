#include "esc.c"
// cueva: cristales que alumbran, estalactitas y charcos que lo reflejan
static float hQ(float x,float z){float k=ss(6.5f,12,fabsf(x));float y=(NOISE2(x,z,.28f,4)-.5f)*.55f+(NOISE2(x,z,1.6f,4)-.5f)*.12f+k*k*2.4f+ss(24,36,-z)*1.6f;return y;}
static float hcu(V p){return ridge(mul(p,.7f),5)*.75f+fbm(mul(p,3.1f),5)*.45f+fbm(mul(p,17),3)*.09f;}
static V COL[4];
static void mQ(int m,V p,V n,float u,float w,float t,Inst*in,float D,Mat*o){float e=fmaxf(.004f,D*.0009f);
 if(m==M_CAVE){o->n=bump(n,p,hcu,.20f,e);float a=fbm(mul(p,.8f),5),b=fbm(mul(p,7),4);o->al=mul(mixv(hex(0x6a6c84),hex(0xb0abc0),a),.55f+.8f*b);float wet=ss(.45f,.7f,fbm(mul(p,.55f),4));o->ro=mixf(.8f,.32f,wet);o->f0=.045f;return;}
 if(m==M_WATERF){float d=D;o->n=bump(n,p,hrip,.004f,fmaxf(.01f,d*.002f));o->al=v(.012f,.035f,.055f);o->ro=.05f;o->f0=.035f;return;}
 if(m==M_CRYS){int c=(int)(in->seed*3.999f);V k=COL[c];V lp=xp(in->I,p);float f=powf(1-fabsf(dot(n,nor(sub(p,S.cam)))),1.5f),g=ss(0,.9f,lp.y),b=fbm(mul(p,9),3);o->al=mul(k,.35f);o->em=mul(mixv(k,v(1,1,1),.12f*f+.08f*g),(.16f+.62f*f+.62f*b*g*g+.35f*powf(ridge(mul(p,2.6f),4),3))*in->tint.x);o->ro=.12f;o->f0=.07f;return;}
 if(m==M_LEAF){o->al=v(.02f,.05f,.05f);o->em=mul(COL[1],.8f*u);return;}
 if(m==M_MUSH){comun(M_MUSH,p,n,u,w,.9f+t*.1f,in,D,o);o->al=t>.9f?v(.08f,.25f,.35f):v(.35f,.42f,.48f);o->em=mul(COL[(int)(in->seed*1.99f)*1],t>.9f?.55f:.12f);o->tr=0;return;}
 comun(m,p,n,u,w,t,in,D,o);}
static V sQ(V d){return mixv(v(.05f,.06f,.13f),v(.13f,.11f,.24f),sat(d.y+.5f));}
static Mesh*techo(void){Mesh*M=mk();int na=520,nz=560;V*P=malloc(sizeof(V)*na*nz);for(int j=0;j<nz;j++)for(int i=0;i<na;i++){float z=6-60*powf((float)j/(nz-1),1.0f),a=mixf(-.32f,PI+.32f,(float)i/(na-1));float R=13+4*(fbm(v(cosf(a)*1.4f,sinf(a)*1.4f,z*.09f),4)-.5f)*2-ss(-26,-54,z)*7.5f;float hz=.62f-.12f*ss(-20,-50,z);V q=v(cosf(a)*R,sinf(a)*R*hz,z);float r=ridge(mul(q,.22f),5)*2.2f+fbm(mul(q,.8f),4)*.8f;float st=0;if(sinf(a)>.35f){float c=voro(v(q.x*.55f,3,q.z*.55f),0,0);st=fmaxf(0,.42f-c)*fmaxf(0,.42f-c)*13*ss(.35f,.75f,sinf(a))*(.4f+1.2f*ns3(v(q.x*.3f,9,q.z*.3f)));}q.x-=cosf(a)*r;q.y-=sinf(a)*r*.7f+st;q.y=fmaxf(q.y,-2);P[j*na+i]=q;}
 V*N=calloc(na*nz,sizeof(V));for(int j=0;j<nz-1;j++)for(int i=0;i<na-1;i++){int a=j*na+i,b=a+1,c=a+na,d=c+1;V n=cross(sub(P[b],P[a]),sub(P[c],P[a]));if(dot(n,v(-P[a].x,2-P[a].y,0))<0)n=mul(n,-1);N[a]=add(N[a],n);N[b]=add(N[b],n);N[c]=add(N[c],n);N[d]=add(N[d],n);}
 for(int j=0;j<nz-1;j++)for(int i=0;i<na-1;i++){int a=j*na+i,b=a+1,c=a+na,d=c+1;V A=nor(N[a]),B=nor(N[b]),C=nor(N[c]),E=nor(N[d]);tri(M,P[a],P[b],P[d],A,B,E,M_CAVE,0);tri(M,P[a],P[d],P[c],A,E,C,M_CAVE,0);}
 V ce=v(0,3,P[(nz-1)*na].z-3);for(int i=0;i<na-1;i++)tf(M,P[(nz-1)*na+i],P[(nz-1)*na+i+1],ce,M_CAVE,0);build(M);return M;}
static void cri(Mesh*m,V p,float ry,float s,V up,int col,float br){Inst*n=inst(m,p,ry,v(s,s,s),up,(col+.5f)/4);n->tint=v(br,br,br);V c=COL[col];
 for(int k=0;k<m->n;k++){Tri*t=&m->t[k];V a=xp(n->M,v(t->a[0],t->a[1],t->a[2])),b=xp(n->M,v(t->a[0]+t->e1[0],t->a[1]+t->e1[1],t->a[2]+t->e1[2])),d=xp(n->M,v(t->a[0]+t->e2[0],t->a[1]+t->e2[1],t->a[2]+t->e2[2]));light(a,b,d,mul(c,5.2f*br));}}
int main(int c,char**a){W=atoi(a[1]);HH=atoi(a[2]);SPP=atoi(a[3]);COL[0]=v(.26f,.74f,1.7f);COL[1]=v(.14f,1.4f,1.0f);COL[2]=v(1.6f,.26f,.95f);COL[3]=v(.80f,.32f,1.75f);S.cam=v(0,1.75f+hQ(0,0),0);S.pitch=.075f;S.hf=1.05f;S.nb=6;S.sun=nor(v(0,1,0));S.sunE=v(0,0,0);S.fog=v(.075f,.090f,.21f);S.fd=.016f;S.fh=.03f;S.sky=sQ;S.mat=mQ;S.expo=2.7f;S.estr=1;
 instM(terr(hQ,1.2f,62,900,900,1.3f,M_CAVE),ID,0);instM(techo(),ID,0);
 {Mesh*M=mk();float y=-.030f;quad(M,v(-30,y,4),v(30,y,4),v(30,y,-60),v(-30,y,-60),M_WATERF,0);build(M);instM(M,ID,0);}
 Mesh*K[5];for(int i=0;i<5;i++)K[i]=cristal(6+i,.55f+.06f*i,1);
 float X[][6]={{-5.9f,-9.2f,1.7f,0,1.0f,0},{6.1f,-9.8f,1.9f,2,1.0f,1},{-7.6f,-12.8f,2.6f,3,.9f,2},{8.0f,-14.5f,2.7f,1,.8f,3},{-4.7f,-17.5f,1.1f,1,1.1f,4},{4.4f,-19.5f,1.2f,0,1.1f,0},{-8.8f,-22,3.4f,0,.8f,1},{9.2f,-24,3.3f,3,.8f,2},{-2.4f,-31,1.8f,2,1.0f,3},{3.4f,-34,2.4f,1,.9f,4},{-6.5f,-34,2.6f,3,.9f,0},{7.4f,-35,2.8f,0,.9f,1},{0.6f,-41,3.2f,0,1.0f,2},{5.1f,-7.0f,.6f,3,1.2f,2},{-5.2f,-7.1f,.6f,2,1.2f,4}};
 for(int i=0;i<15;i++)cri(K[(int)X[i][5]],v(X[i][0],hQ(X[i][0],X[i][1])-.1f,X[i][1]),i*1.9f,X[i][2],nor(v(-X[i][0]*.022f,1,0)),(int)X[i][3],X[i][4]);
 float Te[][5]={{-3.8f,5.4f,-15,1.6f,2},{4.6f,5.8f,-18,1.9f,0},{.6f,5.6f,-26,2.0f,3},{-6.6f,4.7f,-24,1.7f,1},{7.0f,4.6f,-29,1.8f,2}};for(int i=0;i<5;i++)cri(K[i],v(Te[i][0],Te[i][1],Te[i][2]),i,Te[i][3],v(.15f,-1,.1f),(int)Te[i][4],.8f);
 Mesh*Q[4];for(int i=0;i<4;i++)Q[i]=roca(.45f,M_CAVE,200,.8f);for(int i=0;i<130;i++){float z=-RR(3.6f,40),x=RR(-1,1)*(3+fabsf(z)*.5f);float s=.05f*powf(R01,-.6f);if(s>1.1f)s=1.1f;if(fabsf(x)<4.2f&&s>.10f&&z>-24)continue;inst(Q[i%4],v(x,hQ(x,z)+s*.1f,z),RR(0,6),S1(s),UP,R01);}
 // estalagmitas
 {Mesh*M=mk();V p[24];float r[24];for(int i=0;i<24;i++){float s=i/23.f;p[i]=v(.05f*sinf(s*7),s,.04f*sinf(s*5+1));r[i]=.20f*powf(1-s,.8f)*(1+.13f*sinf(s*34)+.2f*(ns3(v(s*9,1,2))-.5f))+.012f;}tube(M,p,r,24,26,M_CAVE,0,1);build(M);for(int i=0;i<46;i++){float sd=i&1?-1:1,z=-RR(9,42),x=sd*(RR(4.8f,7)+fabsf(z)*RR(0,.14f));if(z<-28)x=RR(-8,8);float h=RR(.5f,2.4f);inst(M,v(x,hQ(x,z)-.08f,z),RR(0,6),v(h*.8f,h,h*.8f),v(RR(-.05f,.05f),1,0),R01);}}
 Mesh*se=seta();for(int i=0;i<34;i++){float sd=i&1?-1:1,z=-RR(6.2f,18),x=sd*(RR(4.2f,5.2f)+fabsf(z)*RR(.04f,.16f));inst(se,v(x,hQ(x,z)-.02f,z),RR(0,6),S1(RR(.16f,.5f)),v(RR(-.2f,.2f),1,RR(-.1f,.1f)),R01);}
 // claridad suave que baja del techo: ilumina el centro sin verse la fuente
 {V k=v(.62f,.80f,1.45f);light(v(-5,6.2f,-4),v(5,6.2f,-4),v(5,6.2f,-18),k);light(v(-5,6.2f,-4),v(5,6.2f,-18),v(-5,6.2f,-18),k);}
 buildTop();mkEnv();render(a[4]);return 0;}
