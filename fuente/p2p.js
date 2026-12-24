// ---- Salas online sin servidor propio: los dos navegadores se conectan directamente (WebRTC).
// Para encontrarse usan el servidor público de PeerJS (0.peerjs.com); por él solo pasan los datos de la conexión, no la partida.
var P2=class{constructor(){this.docs=new Map,this.subs=new Map,this.salas=new Map,this.err=new Set,this.mios=new Set}
 sala(e){return this.salas.get(e.split(`/`)[1])}
 fire(e,t){for(let n of this.subs.get(e)||[])n(t,!1)}
 async get(e){return this.docs.get(e)??null}
 async set(e,t){this.mios.add(e);this.docs.set(e,t);this.sala(e)?.manda({p:e,v:t});this.fire(e,t)}
 async del(e){this.mios.delete(e);this.docs.delete(e);this.sala(e)?.manda({p:e,v:null})}
 async mine(){return[]}
 // cada lado solo escribe lo suyo: el invitado sus jugadas y el anfitrión lo demás
 // un documento que llega del otro lado
 llega(e,t){t===null?this.docs.delete(e):(this.docs.set(e,t),this.fire(e,t))}
 // el invitado ya sabe que la sala no aparece
 nadie(e){let t=`rooms/${e}/io/view`;this.docs.has(t)||this.fire(t,null)}
 watch(e,t,n){this.subs.has(e)||this.subs.set(e,new Set);this.subs.get(e).add(t);n&&this.err.add(n);setTimeout(()=>{this.subs.get(e).has(t)&&this.docs.has(e)&&t(this.docs.get(e),!1)});let r=()=>{this.subs.get(e).delete(t);this.err.delete(n)};return r.kick=()=>{},r}
 async join(e,t,n){let r=new Sala2(this,e,t,n);this.salas.set(e,r);return()=>{r.cierra();this.salas.get(e)===r&&this.salas.delete(e)}}},
SENAL2=globalThis.SENAL_PRUEBA||`wss://0.peerjs.com/peerjs`,
ICE2=[{urls:`stun:stun.l.google.com:19302`},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:eu-0.turn.peerjs.com:3478?transport=tcp`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`}],
Sala2=class{constructor(e,t,n,r){Object.assign(this,{nube:e,code:t,rol:n,avisa:r,con:new Map,cola:[],fallos:0,muerta:!1,anfi:`pokedraft-sala-${t.toLowerCase()}`});this.ficha=n===`host`?(R.get(`p2p:${t}`)||(()=>{let e=li(16);R.set(`p2p:${t}`,e);return e})()):li(16);this.id=n===`host`?this.anfi:`pokedraft-inv-${li(12).toLowerCase()}`;this.senal();this.reloj=setInterval(()=>this.late(),1e3);this.ve=()=>{document.hidden?this.fuera=Date.now():this.despierta()};document.addEventListener(`visibilitychange`,this.ve);this.red=()=>{this.fuera||=Date.now()-2e4;document.hidden||this.despierta()};addEventListener(`online`,this.red);this.adios=()=>{for(let e of this.con.values())try{e.ch?.close();e.pc.close()}catch{}};addEventListener(`pagehide`,this.adios);r([])}
 // --- servidor de encuentro
 senal(){if(this.muerta)return;clearTimeout(this.otra);let e;try{e=this.ws=new WebSocket(`${SENAL2}?key=peerjs&id=${this.id}&token=${this.ficha}&version=1.5.4`)}catch{return this.reintenta()}this.lista=!1;let f=()=>{clearTimeout(t);this.ws===e&&(this.ws=null,this.lista=!1,this.reintenta())},t=setTimeout(()=>{if(this.lista)return;f();e.close()},8e3),r=()=>{this.lista||this.ws!==e||(clearTimeout(t),this.lista=!0,this.oido=Date.now(),this.rol===`guest`&&this.llama())};
  // si el servidor aún guardaba la conexión anterior no avisa con OPEN
  e.onopen=()=>setTimeout(()=>e.readyState===1&&r(),500);
  e.onmessage=n=>{if(this.ws!==e)return;this.oido=Date.now();this.fallos=0;let i;try{i=JSON.parse(n.data)}catch{return}switch(i.type){case`OPEN`:r();break;case`ID-TAKEN`:this.lista=!1;e.close();break;case`EXPIRE`:this.rol===`guest`&&!this.hay()&&(this.nube.nadie(this.code),this.repite(2500));break;case`OFFER`:this.rol===`host`&&this.recibe(i);break;case`ANSWER`:{let e=this.con.get(i.src);e&&i.payload?.c===e.c&&e.pc.setRemoteDescription(i.payload.sdp).then(()=>{e.sabe=!0;this.suelta(e)}).catch(()=>{});break}case`CANDIDATE`:{let e=this.con.get(i.src);e&&i.payload?.c===e.c&&(e.pc.remoteDescription?e.pc.addIceCandidate(i.payload.cand).catch(()=>{}):e.pend.push(i.payload.cand));break}case`LEAVE`:break}};
  e.onclose=e.onerror=f;this.nace=Date.now()}
 reintenta(){if(this.muerta)return;this.fallos++;this.fallos===2&&!this.hay()&&this.queja(`unavailable`);clearTimeout(this.otra);this.otra=setTimeout(()=>this.senal(),Math.min(12e3,800*1.6**this.fallos))}
 queja(e){let[t]=this.nube.err;t?.({code:e})}
 di(e){this.ws?.readyState===1&&this.ws.send(JSON.stringify(e))}
 // --- conexión directa
 nueva(e,t){this.corta(e);let n=new RTCPeerConnection({iceServers:ICE2}),r={pc:n,c:t,pend:[],visto:Date.now(),desde:Date.now(),trozos:new Map,sal:[]};this.con.set(e,r);n.onicecandidate=n=>n.candidate&&this.di({type:`CANDIDATE`,dst:e,payload:{c:t,cand:n.candidate}});n.onconnectionstatechange=()=>{this.con.get(e)===r&&[`failed`,`closed`].includes(n.connectionState)&&this.pierde(e)};n.ondatachannel=t=>this.canal(e,r,t.channel);return r}
 suelta(e){for(let t of e.pend.splice(0))e.pc.addIceCandidate(t).catch(()=>{})}
 async llama(){if(this.muerta||this.hay()||!this.lista)return;let e=this.nueva(this.anfi,li(8));this.canal(this.anfi,e,e.pc.createDataChannel(`partida`));try{await e.pc.setLocalDescription(await e.pc.createOffer());this.di({type:`OFFER`,dst:this.anfi,payload:{c:e.c,sdp:e.pc.localDescription}})}catch{this.repite(3e3)}this.repite(13e3)}
 repite(e){clearTimeout(this.rep);this.rep=setTimeout(()=>{if(this.hay())return;Date.now()-this.oido>12e3&&this.ws?this.renueva():this.llama()},e)}
 // una conexión puede quedarse muda sin cerrarse: se abre otra
 renueva(){let e=this.ws;this.ws=null;e?.close();this.fallos++;this.fallos===2&&!this.hay()&&this.queja(`unavailable`);this.senal()}
 async recibe(e){let t=this.nueva(e.src,e.payload.c);try{await t.pc.setRemoteDescription(e.payload.sdp);this.suelta(t);await t.pc.setLocalDescription(await t.pc.createAnswer());this.di({type:`ANSWER`,dst:e.src,payload:{c:t.c,sdp:t.pc.localDescription}})}catch{this.corta(e.src)}}
 canal(e,t,n){t.ch=n;n.bufferedAmountLowThreshold=1<<17;n.onopen=()=>{t.visto=Date.now();t.abrio=!0;this.nada=0;clearTimeout(this.rep);for(let e of this.nube.mios)e.startsWith(`rooms/${this.code}/`)&&this.pon(t,{p:e,v:this.nube.docs.get(e)});this.dice()};n.onmessage=n=>{t.visto=Date.now();this.lee(e,t,n.data)};n.onclose=()=>this.con.get(e)===t&&this.pierde(e);n.onbufferedamountlow=()=>this.vacia(t)}
 // los mensajes largos van a trozos, que Safari no admite más de 64 KB
 pon(e,t){let n=JSON.stringify(t),r=li(6),i=Math.ceil(n.length/14e3)||1;for(let t=0;t<i;t++)e.sal.push(`${r}|${t}|${i}|${n.slice(t*14e3,(t+1)*14e3)}`);this.vacia(e)}
 vacia(e){for(;e.sal.length&&e.ch?.readyState===`open`&&e.ch.bufferedAmount<1<<20;)try{e.ch.send(e.sal[0]);e.sal.shift()}catch{break}}
 lee(e,t,n){if(n===`.`){try{t.ch.send(`,`)}catch{}return}if(n===`,`)return;let r=n.indexOf(`|`),i=n.indexOf(`|`,r+1),a=n.indexOf(`|`,i+1),o=n.slice(0,r),s=+n.slice(r+1,i),c=+n.slice(i+1,a),l=t.trozos.get(o)||[];l[s]=n.slice(a+1);if(l.filter(e=>e!==void 0).length<c){t.trozos.set(o,l);return}t.trozos.delete(o);let u;try{u=JSON.parse(l.join(``))}catch{return}typeof u.p==`string`&&u.p.startsWith(`rooms/${this.code}/`)&&u.p.endsWith(`/acts`)===(this.rol===`host`)&&this.nube.llega(u.p,u.v)}
 manda(e){for(let t of this.con.values())t.ch?.readyState===`open`&&this.pon(t,e)}
 hay(){for(let e of this.con.values())if(e.ch?.readyState===`open`)return!0;return!1}
 dice(){let e=this.hay();e!==this.antes&&(this.antes=e,this.avisa(e?[this.rol===`host`?`guest`:`host`]:[]))}
 corta(e){let t=this.con.get(e);if(!t)return;this.con.delete(e);t.sabe&&!t.abrio&&!this.muerta&&(this.nada=(this.nada||0)+1)>1&&this.queja(`directa`);try{t.ch?.close()}catch{}try{t.pc.close()}catch{}}
 pierde(e){this.corta(e);this.dice();this.rol===`guest`&&this.repite(700)}
 late(){let e=Date.now();for(let[t,n]of this.con)if(n.ch?.readyState===`open`){try{n.ch.send(`.`)}catch{}this.vacia(n);e-n.visto>9e3&&this.pierde(t)}else e-n.desde>25e3&&this.pierde(t);e-(this.ult||0)>5e3&&(this.ult=e,this.di({type:`HEARTBEAT`}));this.rol===`host`&&this.ws&&this.lista&&!this.hay()&&e-this.nace>45e3&&(this.ws.close(),this.ws=null,this.senal())}
 // al volver de otra app el móvil puede haber cortado todo sin avisar: se renueva el encuentro y se comprueba la conexión
 despierta(){let e=Date.now()-(this.fuera||Date.now());this.fuera=0;if(e>9e3)for(let e of this.con.values())e.visto=Date.now()-6e3;if(!this.ws||e>15e3){let e=this.ws;this.ws=null;e?.close();this.fallos=0;this.senal()}this.rol===`guest`&&!this.hay()&&this.repite(200)}
 cierra(){this.muerta=!0;clearInterval(this.reloj);clearTimeout(this.otra);clearTimeout(this.rep);document.removeEventListener(`visibilitychange`,this.ve);removeEventListener(`online`,this.red);removeEventListener(`pagehide`,this.adios);for(let e of[...this.con.keys()])this.corta(e);let e=this.ws;this.ws=null;e?.close()}};
