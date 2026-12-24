// textos en móviles estrechos: editor, lista de movimientos y combate
require('./shot.cjs')(async c=>{const{btn}=c,T='/home/claude/t/m_';for(const W of[390,340]){const g=await c.mk('mv'+W,{width:W,height:780});await g.goto(c.url);await g.waitForTimeout(700);await g.locator('#player-name').fill('Rt');await btn(g,'Jugar contra un bot').click();await g.waitForTimeout(900);await g.getByText('Sin draft').first().click();await g.waitForTimeout(5000);
await g.screenshot({path:T+W+'_a.png'});const h=await g.evaluate(()=>document.querySelector('main')?.className+' | '+[...document.querySelectorAll('main button')].map(b=>b.innerText.replace(/\n/g,'/')).slice(0,40).join(' ; '));console.log(W,h);
}})
