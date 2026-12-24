// ---- Salas online sin servidor propio.
// Los mensajes van cifrados con el código de la sala por varios servidores públicos de MQTT a la vez (basta con que funcione uno) y,
// en cuanto se puede, por una conexión directa entre los dos navegadores (WebRTC), que es más rápida.
var RELES2=globalThis.RELES_PRUEBA||[`wss://broker.emqx.io:8084/mqtt`,`wss://broker.hivemq.com:8884/mqtt`,`wss://test.mosquitto.org:8081/mqtt`,`wss://public:public@public.cloud.shiftr.io`],
ICE2=[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]}],
P2=class{constructor(){this.docs=new Map,this.subs=new Map,this.salas=new Map,this.err=new Set,this.mira=new Set}
 sala(e){return this.salas.get(e.split(`/`)[1])}
 fire(e,t){for(let n of this.subs.get(e)||[])n(t,!1)}
 async get(e){return this.docs.get(e)??null}
 async set(e,t){this.docs.set(e,t);this.sala(e)?.mio(e,t);this.fire(e,t)}
 async del(e){this.docs.delete(e);this.sala(e)?.mio(e,null)}
 async mine(){return[]}
 llega(e,t){this.docs.set(e,t);this.fire(e,t)}
 nadie(e){let t=`rooms/${e}/io/view`;this.docs.has(t)||this.fire(t,null)}
 queja(e){let[t]=this.err;t?.({code:e})}
 watch(e,t,n){this.subs.has(e)||this.subs.set(e,new Set);this.subs.get(e).add(t);n&&this.err.add(n);setTimeout(()=>{this.subs.get(e).has(t)&&this.docs.has(e)&&t(this.docs.get(e),!1)});let r=()=>{this.subs.get(e).delete(t);this.err.delete(n)};return r.kick=()=>{},r}
 // cómo va la conexión, para enseñarlo en la sala
 estado(e){let t=this.salas.get(e);return{hay:t?.mq.filter(e=>e.lista).length||0,de:RELES2.length,directa:!!t?.directa()}}
 async join(e,t,n){let r=new Sala2(this,e,t,n);this.salas.set(e,r);return()=>{r.cierra();this.salas.get(e)===r&&this.salas.delete(e)}}},
// --- lo justo de MQTT 5 (y 3.1.1 si el servidor no admite el 5) sobre WebSocket
M8=new TextEncoder,L16=e=>[e>>8,e&255],S16=e=>{let t=M8.encode(e);return[...L16(t.length),...t]},VI=e=>{let t=[];do{let n=e%128;e=Math.floor(e/128);t.push(e?n|128:n)}while(e);return t},
Mq2=class{constructor(e,t){Object.assign(this,{sala:t,v:5,fallos:0,lista:!1,oye:0,ret:!0});let n=/^(wss?:\/\/)(?:(\w+):(\w+)@)?(.*)$/.exec(e);this.url=n[1]+n[4];this.usu=n[2];this.pas=n[3];this.abre()}
 abre(){if(this.sala.muerta)return;clearTimeout(this.otra);let e;try{e=this.ws=new WebSocket(this.url,`mqtt`)}catch{return this.cae(null)}e.binaryType=`arraybuffer`;let t=new Uint8Array,n=()=>this.ws===e,r=()=>n()&&this.cae(e);this.lista=!1;this.tope=setTimeout(()=>{n()&&!this.lista&&(this.cae(e),e.close())},9e3);
  e.onopen=()=>n()&&this.saluda();e.onclose=e.onerror=r;
  e.onmessage=e=>{if(!n())return;let r=new Uint8Array(e.data),i=new Uint8Array(t.length+r.length);i.set(t);i.set(r,t.length);t=i;for(;t.length>1;){let e=0,n=1,r=1,i;do{if(r>=t.length)return;i=t[r++];e+=(i&127)*n;n*=128}while(i&128);if(t.length<r+e)return;let a=t[0],o=t.subarray(r,r+e);t=t.slice(r+e);this.lee(a,o)}}}
 saluda(){let e=(this.usu?192:0)|2,t=[...S16(`MQTT`),this.v,e,0,60,...this.v===5?[0]:[],...S16(`pk${li(14).toLowerCase()}`),...this.usu?[...S16(this.usu),...S16(this.pas)]:[]];this.manda([16,...VI(t.length),...t]);this.saludo=!0}
 manda(e){if(this.ws?.readyState===1)try{this.ws.send(e instanceof Uint8Array?e:new Uint8Array(e))}catch{}}
 lee(e,t){this.saludo=!1;switch(e>>4){
  case 2:if(t[1]){if(this.v===5&&(t[1]===1||t[1]===132)){this.v=4;this.fallos=0;let e=this.ws;this.ws=null;e.close();clearTimeout(this.tope);this.abre()}else this.ws.close();return}
   if(this.v===5&&t[2])for(let e=3;e<t.length;){let n=t[e++],r=[36,37,40,41,42].includes(n)?1:[33,34,19].includes(n)?2:[17,39].includes(n)?4:0;if(n===37)this.ret=t[e]===1;if(n===38){e+=2+t[e]*256+t[e+1]}r||=2+t[e]*256+t[e+1];e+=r}
   {let e=[0,1,...this.v===5?[0]:[],...S16(`${this.sala.tema}/${this.sala.otro}/#`),0];this.manda([130,...VI(e.length),...e])}break;
  case 9:if(t[t.length-1]>2)return this.ws.close();clearTimeout(this.tope);this.lista=!0;this.fallos=0;this.sala.alta(this);break;
  case 3:{let n=t[0]*256+t[1],r=2+n+(e&6?2:0);if(this.v===5){let e=0,n=1,i;do{i=t[r++];e+=(i&127)*n;n*=128}while(i&128);r+=e}t.length>r&&this.sala.sobre(t.slice(r),this);break}
  case 14:this.ws.close()}}
 // guardado: el servidor se lo da a quien entre después; caduca a las 12 horas
 publica(e,t,n){if(!this.lista)return;let r=[...S16(`${this.sala.tema}/${this.sala.rol}/${e}`),...this.v===5?n?[5,2,0,0,168,192]:[0]:[]],i=[n&&this.ret?49:48,...VI(r.length+t.length),...r],a=new Uint8Array(i.length+t.length);a.set(i);a.set(t,i.length);this.manda(a)}
 late(){this.lista&&this.manda([192,0])}
 cae(e){clearTimeout(this.tope);this.ws=null;this.lista=!1;if(this.sala.muerta)return;this.fallos++;this.saludo&&(this.v=this.v===5?4:5);this.saludo=!1;clearTimeout(this.otra);this.otra=setTimeout(()=>this.abre(),Math.min(2e4,700*1.7**this.fallos)+Math.random()*400);this.sala.baja()}
 renueva(){let e=this.ws;this.ws=null;this.lista=!1;this.fallos=0;clearTimeout(this.tope);try{e?.close()}catch{}this.abre()}
 cierra(){let e=this.ws;this.ws=null;clearTimeout(this.otra);clearTimeout(this.tope);try{e?.close()}catch{}}},
Sala2=class{constructor(e,t,n,r){Object.assign(this,{nube:e,code:t,rol:n,otro:n===`host`?`guest`:`host`,avisa:r,yo:li(10),mq:[],gente:new Map,con:new Map,ver:new Map,tengo:new Map,falta:new Map,espera:new Map,cola:Promise.resolve(),nace:Date.now(),muerta:!1});
  this.ve=()=>{document.hidden?this.fuera=Date.now():this.despierta()};document.addEventListener(`visibilitychange`,this.ve);this.red=()=>{this.fuera||=Date.now()-2e4;document.hidden||this.despierta()};addEventListener(`online`,this.red);this.vete=()=>{this.adios&&this.mq.forEach(e=>e.publica(`x`,this.adios));for(let e of this.con.values())try{e.ch?.close();e.pc.close()}catch{}this.mq.forEach(e=>e.cierra())};addEventListener(`pagehide`,this.vete);
  this.clave().then(()=>{if(this.muerta)return;this.mq=RELES2.map(e=>new Mq2(e,this));this.reloj=setInterval(()=>this.late(),1e3)});r([])}
 // la clave y el nombre del buzón salen del código: quien no lo tenga no puede leer nada
 async clave(){let e=await crypto.subtle.importKey(`raw`,M8.encode(`pokedraft ${this.code}`),`PBKDF2`,!1,[`deriveBits`]),t=new Uint8Array(await crypto.subtle.deriveBits({name:`PBKDF2`,hash:`SHA-256`,salt:M8.encode(`pokedraft-sala-2`),iterations:6e4},e,512));this.k=await crypto.subtle.importKey(`raw`,t.slice(0,32),`AES-GCM`,!1,[`encrypt`,`decrypt`]);this.tema=`pkdraft/${[...t.slice(32,44)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`;this.adios=await this.cierra2({t:`x`})}
 async cierra2(e){let t=M8.encode(JSON.stringify({...e,id:this.yo})),n=0;if(t.length>600&&globalThis.CompressionStream)try{t=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream(`deflate`))).arrayBuffer());n=1}catch{}let r=new Uint8Array(t.length+1);r[0]=n;r.set(t,1);let i=crypto.getRandomValues(new Uint8Array(12)),a=new Uint8Array(await crypto.subtle.encrypt({name:`AES-GCM`,iv:i},this.k,r)),o=new Uint8Array(12+a.length);o.set(i);o.set(a,12);return o}
 async sobre(e,t){let n;try{let t=new Uint8Array(await crypto.subtle.decrypt({name:`AES-GCM`,iv:e.slice(0,12)},this.k,e.slice(12))),r=t.slice(1);t[0]&&(r=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer()));n=JSON.parse(new TextDecoder().decode(r))}catch{return}this.oye(n,t)}
 // --- lo que se manda
 echa(e,t,n,r){this.cola=this.cola.then(async()=>{let i=await this.cierra2(t);for(let t of r||this.mq)t.publica(e,i,n)}).catch(()=>{})}
 vias(){let e=Date.now(),t=this.mq.filter(t=>t.lista&&e-t.oye<15e3).sort((e,t)=>t.oye-e.oye);return t.length>1?t.slice(0,2):t.length?t:this.mq}
 doc(e){return{t:`d`,p:e,v:this.nube.docs.get(e)??null,n:this.ver.get(e)}}
 buzon(e){return`d/${e.split(`/`).pop().replace(/[^\w-]/g,``)}`}
 mio(e,t){this.ver.set(e,Math.max((this.ver.get(e)||0)+1,Date.now()));if(t===null){this.ver.delete(e);clearTimeout(this.espera.get(e)?.t);this.espera.delete(e);for(let t of this.mq)t.publica(this.buzon(e),new Uint8Array,!0);return}
  let n=this.todos();for(let t of this.con.values())t.ch?.readyState===`open`&&this.por(t,this.doc(e));let r=this.espera.get(e)||{ya:0};this.espera.set(e,r);clearTimeout(r.t);clearTimeout(r.l);let i=()=>{r.ya=Date.now();this.echa(this.buzon(e),this.doc(e),!0,n?void 0:this.vias())};
  // por la vía directa va al momento; por los servidores, como mucho cuatro veces por segundo, y a todos cuando se calma
  if(!n){let e=250-(Date.now()-r.ya);e<=0?i():r.t=setTimeout(i,e)}r.l=setTimeout(()=>this.echa(this.buzon(e),this.doc(e),!0),n?2500:4e3)}
 vivo(e){let t={t:`v`,d:Object.fromEntries(this.ver)};this.echa(`v`,t,!1,e)}
 a(e,t){let n=this.con.get(e);n?.ch?.readyState===`open`?this.por(n,{...t,a:e}):this.echa(`m`,{...t,a:e},!1,this.vias())}
 alta(e){for(let t of this.ver.keys())this.echa(this.buzon(t),this.doc(t),!0,[e]);this.vivo([e]);this.desde||=Date.now()}
 baja(){this.mq.length&&this.mq.every(e=>!e.lista&&e.fallos>0)&&!this.directa()&&(this.desde=0,this.mal=(this.mal||0)+1)===1&&this.nube.queja(`unavailable`)}
 // --- lo que llega
 oye(e,t){if(this.muerta||!e||e.id===this.yo||!e.id)return;let n=Date.now();if(e.t===`x`){this.corta(e.id);this.gente.delete(e.id);this.dice();return}
  if(e.t===`d`){if(typeof e.p!=`string`||!e.p.startsWith(`rooms/${this.code}/`)||e.p.endsWith(`/acts`)!==(this.rol===`host`)||e.v==null)return;let n=this.tengo.get(e.p);if(n?.id===e.id&&n.n>=e.n)return;this.tengo.set(e.p,{id:e.id,n:e.n});this.mal=0;this.nube.llega(e.p,e.v);t||this.vio(e.id);return}
  t&&(t.oye=n);this.mal=0;let r=!this.gente.has(e.id);this.vio(e.id);r&&(this.vivo(),this.rol===`guest`&&this.llama(e.id));
  switch(e.t){case`v`:{let t=Object.entries(e.d||{}).filter(([t,n])=>{let r=this.tengo.get(t);return t.endsWith(`/acts`)===(this.rol===`host`)&&(r?.id!==e.id||r.n<n)}),r=t.filter(([e])=>!this.tengo.size||this.falta.has(e)&&n-this.falta.get(e)>900).map(([e])=>e);this.falta=new Map(t.map(([e])=>[e,this.falta.get(e)||n]));r.length&&(r.forEach(e=>this.falta.set(e,n)),this.a(e.id,{t:`p`,l:r}));this.rol===`guest`&&this.llama(e.id);break}
   case`p`:if(e.a===this.yo)for(let t of e.l||[])this.ver.has(t)&&this.a(e.id,this.doc(t));break;
   case`o`:e.a===this.yo&&this.rol===`host`&&this.recibe(e);break;
   case`r`:{let t=this.con.get(e.id);e.a===this.yo&&t&&t.c===e.c&&t.pc.setRemoteDescription(e.x).then(()=>{t.sabe=!0;this.suelta(t)}).catch(()=>{});break}
   case`c`:{let t=this.con.get(e.id);e.a===this.yo&&t&&t.c===e.c&&(t.pc.remoteDescription?t.pc.addIceCandidate(e.x).catch(()=>{}):t.pend.push(e.x));break}}}
 vio(e){this.gente.set(e,Date.now());this.dice()}
 // --- conexión directa
 directa(){for(let e of this.con.values())if(e.ch?.readyState===`open`)return e;return null}
 // ¿tienen conexión directa todos los que están?
 todos(){if(!this.directa())return!1;for(let e of this.gente.keys())if(this.con.get(e)?.ch?.readyState!==`open`)return!1;return!0}
 nueva(e,t){this.corta(e);let n=new RTCPeerConnection({iceServers:ICE2}),r={pc:n,c:t,pend:[],visto:Date.now(),desde:Date.now(),trozos:new Map,sal:[]};this.con.set(e,r);n.onicecandidate=n=>n.candidate&&this.echa(`m`,{t:`c`,a:e,c:t,x:n.candidate},!1);n.onconnectionstatechange=()=>{this.con.get(e)===r&&[`failed`,`closed`].includes(n.connectionState)&&this.pierde(e)};n.ondatachannel=t=>this.canal(e,r,t.channel);return r}
 suelta(e){for(let t of e.pend.splice(0))e.pc.addIceCandidate(t).catch(()=>{})}
 // lo intenta el invitado, cada vez con más calma si vuestra red no lo permite
 async llama(e){if(!globalThis.RTCPeerConnection||this.con.has(e)||Date.now()<(this.prox||0))return;this.veces=(this.veces||0)+1;this.prox=Date.now()+Math.min(3e5,8e3*2**this.veces);try{let t=this.nueva(e,li(8));this.canal(e,t,t.pc.createDataChannel(`partida`));await t.pc.setLocalDescription(await t.pc.createOffer());this.echa(`m`,{t:`o`,a:e,c:t.c,x:t.pc.localDescription},!1)}catch{this.corta(e)}}
 async recibe(e){if(!globalThis.RTCPeerConnection)return;try{let t=this.nueva(e.id,e.c);await t.pc.setRemoteDescription(e.x);this.suelta(t);await t.pc.setLocalDescription(await t.pc.createAnswer());this.echa(`m`,{t:`r`,a:e.id,c:t.c,x:t.pc.localDescription},!1)}catch{this.corta(e.id)}}
 canal(e,t,n){t.ch=n;n.bufferedAmountLowThreshold=1<<17;n.onopen=()=>{t.visto=Date.now();this.veces=0;this.prox=0;for(let e of this.ver.keys())this.por(t,this.doc(e));this.vio(e)};n.onmessage=n=>{t.visto=Date.now();this.lee(e,t,n.data)};n.onclose=()=>this.con.get(e)===t&&this.pierde(e);n.onbufferedamountlow=()=>this.vacia(t)}
 // los mensajes largos van a trozos, que Safari no admite más de 64 KB
 por(e,t){let n=JSON.stringify({...t,id:this.yo}),r=li(6),i=Math.ceil(n.length/14e3)||1;for(let t=0;t<i;t++)e.sal.push(`${r}|${t}|${i}|${n.slice(t*14e3,(t+1)*14e3)}`);this.vacia(e)}
 vacia(e){for(;e.sal.length&&e.ch?.readyState===`open`&&e.ch.bufferedAmount<1<<20;)try{e.ch.send(e.sal[0]);e.sal.shift()}catch{break}}
 lee(e,t,n){this.gente.set(e,Date.now());if(n===`.`){try{t.ch.send(`,`)}catch{}return}if(n===`,`)return;let r=n.indexOf(`|`),i=n.indexOf(`|`,r+1),a=n.indexOf(`|`,i+1),o=n.slice(0,r),s=+n.slice(r+1,i),c=+n.slice(i+1,a),l=t.trozos.get(o)||[];l[s]=n.slice(a+1);if(l.filter(e=>e!==void 0).length<c){t.trozos.set(o,l);return}t.trozos.delete(o);let u;try{u=JSON.parse(l.join(``))}catch{return}u.id===e&&this.oye(u,null)}
 corta(e){let t=this.con.get(e);if(!t)return;this.con.delete(e);try{t.ch?.close()}catch{}try{t.pc.close()}catch{}}
 pierde(e){this.corta(e);this.vivo();for(let e of this.ver.keys())this.echa(this.buzon(e),this.doc(e),!0,this.vias())}
 dice(){let e=[...this.gente.values()].some(e=>Date.now()-e<13e3);e!==this.antes&&(this.antes=e,this.avisa(e?[this.otro]:[]))}
 late(){let e=Date.now(),t=this.directa();for(let[t,n]of this.con)if(n.ch?.readyState===`open`){try{n.ch.send(`.`)}catch{}this.vacia(n);e-n.visto>8e3&&this.pierde(t)}else e-n.desde>2e4&&this.corta(t);
  for(let[t,n]of this.gente)e-n>13e3&&!this.con.get(t)?.ch&&this.gente.delete(t);
  e-(this.ult||0)>(t?12e3:this.gente.size?4e3:2500)&&(this.ult=e,this.vivo());e-(this.ping||0)>25e3&&(this.ping=e,this.mq.forEach(e=>e.late()));this.dice();
  this.rol===`guest`&&(this.desde&&e-this.desde>6e3&&!this.gente.size?(this.desde=e-2e3,this.nube.nadie(this.code)):!this.desde&&!t&&e-this.nace>9e3&&!this.dijo&&(this.dijo=!0,this.nube.queja(`unavailable`)))}
 // al volver de otra app el móvil puede haber cortado todo sin avisar: se abre de nuevo
 despierta(){let e=Date.now()-(this.fuera||Date.now());this.fuera=0;for(let e of this.con.values())e.visto=Math.max(e.visto,Date.now()-5e3);if(e>12e3){this.veces=0;this.prox=0;this.mq.forEach(e=>e.renueva())}else this.mq.forEach(e=>e.ws||e.renueva());this.ult=0}
 cierra(){this.vete();this.muerta=!0;clearInterval(this.reloj);for(let e of this.espera.values()){clearTimeout(e.t);clearTimeout(e.l)}document.removeEventListener(`visibilitychange`,this.ve);removeEventListener(`online`,this.red);removeEventListener(`pagehide`,this.vete);for(let e of[...this.con.keys()])this.corta(e);this.mq.forEach(e=>e.cierra())}};
