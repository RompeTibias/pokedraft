// imita el servidor de PeerJS (mismo comportamiento que su código) para probar sin internet
const {WebSocketServer}=require('/opt/npm-tools/node_modules/ws');
module.exports=(server,opt={})=>{const wss=new WebSocketServer({server,path:'/peerjs'}),C=new Map,Q=new Map,st={msgs:0};
const trans=m=>{const d=C.get(m.dst);if(d){d.ws.send(JSON.stringify(m));return}if(!['LEAVE','EXPIRE'].includes(m.type)&&m.dst){Q.has(m.dst)||Q.set(m.dst,{t:Date.now(),l:[]});Q.get(m.dst).l.push(m)}};
wss.on('connection',(ws,q)=>{const p=new URL(q.url,'http://x').searchParams,id=p.get('id'),token=p.get('token');if(st.apagado)return ws.terminate();let c=C.get(id);
 if(c){if(c.token!==token){ws.send(JSON.stringify({type:'ID-TAKEN',payload:{msg:'ID is taken'}}));return ws.close()}c.ws=ws}else{c={id,token,ws};C.set(id,c);ws.send(JSON.stringify({type:'OPEN'}))}
 ws.on('close',()=>{if(c.ws===ws)C.delete(id)});ws.on('message',d=>{const m=JSON.parse(d.toString());m.src=id;st.msgs++;if(m.type!=='HEARTBEAT')trans(m)});
 const k=Q.get(id);if(k){Q.delete(id);k.l.forEach(trans)}});
setInterval(()=>{for(const[d,q]of Q)if(Date.now()-q.t>=5000){const v=new Set;for(const m of q.l){const k=m.src+'_'+m.dst;v.has(k)||(v.add(k),trans({type:'EXPIRE',src:m.dst,dst:m.src}))}Q.delete(d)}},1000).unref();
st.C=C;st.wss=wss;st.corta=()=>{for(const c of wss.clients)c.terminate()};return st};
