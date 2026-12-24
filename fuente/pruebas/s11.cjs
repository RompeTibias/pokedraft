const mode=process.argv[2];
require('./shot.cjs')(async c=>{const{h}=c;const g=await c.open();
if(mode.includes('hoops')){await h.locator('label:has(#mode-hoops)').click();await h.waitForTimeout(200)}
if(mode.includes('off')){await h.locator('label:has(#cap)').click();await h.waitForTimeout(300)}
else c.captains=async()=>{for(const p of[h,g]){await p.locator('#cap-q').fill('pikachu');await p.waitForTimeout(350);await p.locator('.cgrid button').first().click();await p.waitForTimeout(300)}};
await c.draft();const s=c.S();
const all=s.picks.map(x=>typeof x==='object'?x.i:x);console.log(mode,'fase',s.phase,'elecciones',s.picks.length,'capitanes',JSON.stringify(s.caps),'mesa',s.pool.length,'repetidos',all.length-new Set(all).size);
await h.waitForTimeout(800)})
