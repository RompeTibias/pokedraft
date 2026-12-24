require('./shot.cjs')(async c=>{const{h,btn}=c;const g=await c.open();await h.locator('label:has(#mode-hoops)').click();await h.waitForTimeout(200);await c.draft();console.log('fase',c.S().phase);
for(let i=0;i<60;i++){for(const p of[h,g])await p.evaluate(()=>document.querySelector('.skip')?.click());if(await h.locator('.coach').isVisible()&&await g.locator('.coach').isVisible())break;await h.waitForTimeout(300)}
await h.waitForTimeout(600);await h.screenshot({path:'/home/claude/t/c_h.png',fullPage:true});await g.screenshot({path:'/home/claude/t/c_g.png',fullPage:true});
await btn(h,'¡A jugar!').click();await g.waitForTimeout(300);await btn(g,'¡A jugar!').click();await h.waitForSelector('.playing',{timeout:8000});
await h.waitForTimeout(3300);await h.screenshot({path:'/home/claude/t/p1.png'});await g.screenshot({path:'/home/claude/t/p1m.png'});
for(let i=2;i<6;i++){await h.waitForTimeout(1150);await h.screenshot({path:`/home/claude/t/p${i}.png`,clip:{x:0,y:50,width:960,height:700}})}
await g.waitForTimeout(400);await g.screenshot({path:'/home/claude/t/p2m.png'});console.log('marcador',c.S().hoops.score,'eventos',c.S().hoops.ev.length,'bytes vista',JSON.stringify(c.store.get('rooms/'+c.code+'/io/view')).length)})
