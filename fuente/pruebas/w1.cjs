// sala: código malo, entrar, recargar los dos, cortar la conexión, salir
require('./shotw.cjs')(async c=>{const{h,btn,broker}=c,T='/home/claude/t/',t0=()=>Date.now();const g0=await c.mk('malo',{width:390,height:844});await g0.goto(c.url+'#ZZZZZ');await g0.waitForTimeout(500);await g0.locator('#player-name').fill('X');await btn(g0,/Entrar en/).click();
let t=t0();await g0.getByText('No encuentro la sala').waitFor({timeout:15000});console.log('código malo avisa en',t0()-t);
await c.crea();await h.screenshot({path:T+'w_lobby.png',fullPage:true});console.log(await h.locator('#share-link').inputValue(),'|',(await h.locator('.steps').innerText()).replace(/\n/g,' / '));t=t0();const g=await c.entra();
const listo=()=>h.waitForFunction(()=>{const b=document.querySelector('.options button.main');return b&&!b.disabled},null,{timeout:20000});await listo();console.log('entra en',t0()-t);await g.waitForSelector('.lobby');console.log('invitado ve la sala');
await c.draft(3);console.log('elecciones',c.S().picks.length,'mensajes por el servidor de encuentro',broker.msgs);
// recarga del invitado
t=t0();await g.reload();await g.waitForSelector('.big,.table,.board,.cut-in,[class*=draft]',{timeout:20000});console.log('invitado vuelve en',t0()-t);await g.waitForTimeout(1500);
let n=c.S().picks.length;await c2(n+3);console.log('siguen',c.S().picks.length);
// recarga del anfitrión
t=t0();await h.reload();await h.waitForTimeout(500);await h.waitForFunction(()=>!document.querySelector('.cut')&&document.querySelector('[class*=draft],.big'),null,{timeout:25000});console.log('anfitrión vuelve en',t0()-t);n=c.S().picks.length;t=t0();await c2(n+3);console.log('siguen',c.S().picks.length,t0()-t,'ms');
// el servidor de encuentro se cae con la partida en marcha: tiene que seguir
broker.apagado=true;broker.corta();n=c.S().picks.length;await c2(n+3);console.log('sin servidor de encuentro siguen',c.S().picks.length);broker.apagado=false;
// tercero
const g3=await c.mk('tercero',{width:390,height:844});await g3.goto(c.url+'#'+c.code);await g3.waitForTimeout(500);await g3.locator('#player-name').fill('C');await btn(g3,/Entrar en/).click();await g3.getByText('ya tiene dos jugadores').waitFor({timeout:25000});console.log('tercero fuera');await g3.nav.close();
// se corta el invitado de golpe
t=t0();await g.goto('about:blank');await h.waitForSelector('.cut',{timeout:20000});console.log('el anfitrión se entera en',t0()-t,(await h.locator('.cut').innerText()));await g.goto(c.url+'#'+c.code);await h.waitForFunction(()=>!document.querySelector('.cut'),null,{timeout:20000});console.log('y vuelve');n=c.S().picks.length;await c2(n+3);console.log('siguen',c.S().picks.length);await h.screenshot({path:T+'w_h.png'});await g.screenshot({path:T+'w_g.png'});
async function c2(stop){for(let i=0;i<400&&c.S().phase==='draft'&&c.S().picks.length<stop;i++){for(const p of[h,g])await p.evaluate(()=>{document.querySelector('.skip')?.click();for(const x of document.querySelectorAll('button[aria-pressed]'))if(!x.disabled&&x.closest('.big'))x.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))}).catch(()=>{});await h.waitForTimeout(60)}if(c.S().picks.length<stop&&c.S().phase==='draft')throw Error('no avanza')}
})
