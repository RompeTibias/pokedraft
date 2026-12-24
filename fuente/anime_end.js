// ---------------------------------------------------------------- reparto, dibujo y reproducción
const TEAMC=['#d92a1f','#2350c9'];
const actor=(p,v,side)=>({p,n:v.n,v,t1:TC[v.t[0]],t2:v.t[1]?TC[v.t[1]]:mix(TC[v.t[0]],'#ffffff',.45),type:v.t[0],col:TEAMC[side],who:{n:v.n,col:TEAMC[side]}});
// o: {a,b,team,side,own,foe,mv:{n,c,t},tn}
const make=(id,o)=>{const f=F[id],m=f.b(o,o.a,o.b);return{id,n:f.n,o,...m,D:total(m.L)}};
const frame=(x,cw,ch,m,T,low=false)=>{const k=cw/1000,H0=ch/k,H=Math.min(1420,H0);MQ=H>820?clamp(1020/H,.7,1):1;const y0=(H0-H)/2*k,o=m.o,S={c:x,H,tall:H>820,t:T,s:T,k:0,d:0,over:[],low,o,a:o.a,b:o.b,team:o.team,mv:o.mv,type:o.mv.t,t1:o.a.t1,t2:o.a.t2,WA:o.a.who,WB:o.b.who,base:[k,0,0,k,0,y0]};
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,cw,ch);x.setTransform(...S.base);x.save();x.beginPath();x.rect(0,0,1000,H);x.clip();x.save();cuts(S,m.L);x.restore();x.setTransform(...S.base);for(let i=0;i<S.over.length;i++){x.save();x.globalAlpha=1;x.globalCompositeOperation='source-over';S.over[i](x);x.restore()}x.restore();
 const a=1-seg(T,0,160),b=seg(T,m.D-220,m.D);if(a>0||b>0){x.save();x.globalAlpha=Math.max(a,b);x.fillStyle=a>0?'#fff':'#000';x.fillRect(0,-y0/k,1000,H0);x.restore()}};
const run=(cv,m,{audio=null,say=()=>{}}={})=>{let raf=0,dead=false,done;const p=new Promise(r=>done=r),x=cv.getContext('2d'),q=[...(m.say||[])].sort((a,b)=>a[0]-b[0]);let au=null;try{au=audio&&score(audio,m)}catch(e){console.warn('Música',e)}
 let dk=0,slow=0,scale=1,low=false,t0=0,last=0,lag=0;const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2,1500/Math.max(1,r.width),1700/Math.max(1,r.height))*scale,w=Math.max(2,Math.round(r.width*d)),h=Math.max(2,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
 const stop=()=>{if(dead)return;dead=true;clearTimeout(dk);cancelAnimationFrame(raf);au?.stop();done()};
 const step=now=>{if(dead)return;if(!t0){t0=now;last=now}const dt=now-last;last=now;if(dt>900){t0+=dt-16;au?.stop();au=null}const T=now-t0;if(dt>34&&dt<200)slow++;else slow=Math.max(0,slow-.5);if(slow>14){slow=0;if(!low)low=true;else if(scale>.55)scale*=.78}
  while(q.length&&q[0][0]<=T){const[a,s,g]=q.shift();if(T-a<600){const ms=say(s,g);if(ms&&au){au.duck(.17);clearTimeout(dk);dk=setTimeout(()=>au?.duck(.5),ms)}}}if(T>=m.D)return stop();fit();try{frame(x,cv.width,cv.height,m,T,low)}catch(e){console.warn('Remate',m.id,e);return stop()}raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step);return{done:p,stop}};
return{F,ids:Object.keys(F),prep,actor,make,frame,run,score:(a,m)=>score(a,m)};
