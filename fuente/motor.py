# motor de combate: reglas de la sala (mecánicas y cláusulas) sobre el simulador de Showdown
def motor(t):
    def R(a,b,n=1):
        nonlocal t
        assert t.count(a)==n,(t.count(a),a[:110]);t=t.replace(a,b)
    i=t.index('uh=`@@@Sleep Clause Mod');j=t.index('return',i);ORIG=t[i:j+6];assert ORIG.startswith('uh=') and ORIG.count('formats.get')==1,ORIG
    # formato con las cláusulas que toquen; sin reglas (partidas de antes) todo queda como estaba
    R(ORIG,
      r'uh=e=>`@@@${!e||e.sue===1?`Sleep Clause Mod,`:``}${e?.hie?`Freeze Clause Mod,`:``}HP Percentage Mod,Endless Battle Clause,+Past`,una6=e=>{let t=e.u6||={i:0,s:{}};for(;t.i<e.log.length;t.i++){let n=/^\|-(?:mega|zpower|terastallize|burst|start(?=\|[^|]*\|Dynamax))\|p(\d)/.exec(e.log[t.i]);n&&(t.s[n[1]-1]=1)}for(let n of e.sides)if(t.s[n.n]){n.zMoveUsed=!0;n.dynamaxUsed=!0;for(let e of n.pokemon)e.canMegaEvo=e.canUltraBurst=e.canTerastallize=null}};function dh(e,t,r){let n=L.formats.get(`gen9${e>1?`doubles`:``}customgame${uh(r)}${t?``:`,Mega Rayquaza Clause`}`,!0);r&&(n.r6=r);return')
    R('megas:r=!0,inputs:i=[]}){','megas:r=!0,reglas:r6,inputs:i=[]}){')
    R('format:dh(n,r),','format:dh(n,r,r6),')
    # Dinamax fuera de la octava generación, si la sala lo permite
    R('this.dynamaxUsed=this.battle.gen!==8,','this.dynamaxUsed=this.battle.gen!==8&&!this.battle.format.r6?.d,this.battle.format.r6&&!this.battle.format.r6.z&&(this.zMoveUsed=!0),')
    R('canDynamaxNow(){return this.battle.gen!==8||','canDynamaxNow(){return this.battle.gen!==8&&!this.battle.format.r6?.d||')
    R('return this.battle.gen===8?a.side.canDynamaxNow()?','return this.battle.gen===8||this.battle.format.r6?.d?a.side.canDynamaxNow()?')
    R('getDynamaxRequest(e){if(!e&&(!this.side.canDynamaxNow()||','getDynamaxRequest(e){if(!e&&(!this.side.canDynamaxNow()||this.terastallized||')
    # Teracristalizar: se puede quitar, y no a la vez que Dinamax
    R('canTerastallize(e){return e.getItem().zMove||','canTerastallize(e){return this.battle.format.r6&&!this.battle.format.r6.t||e.getItem().zMove||')
    R('this.canTerastallize&&(a.canTerastallize=this.canTerastallize)}return a}','this.canTerastallize&&!this.volatiles.dynamax&&(a.canTerastallize=this.canTerastallize)}return a}')
    # una sola mecánica especial por jugador y combate
    R('getRequests(e){let t=Array(this.sides.length).fill(null);','getRequests(e){this.format.r6?.una&&una6(this);let t=Array(this.sides.length).fill(null);')
    R('if(s===void 0)throw Error(`moveSlot should have been set by this point`);','if(this.battle.format.r6?.una&&(_||v||y||b||f||x||C)&&(this.choice.mega||this.choice.ultra||this.choice.zMove||this.choice.dynamax||this.choice.terastallize))return this.emitChoiceError(`Can\'t move: only one gimmick per battle.`);if(s===void 0)throw Error(`moveSlot should have been set by this point`);')
    return t
if __name__=='__main__':
    s=open('/home/claude/site_fast/assets/battle-4L5xlYFi.js',encoding='utf8').read();open('/tmp/m6/motor.mjs','w',encoding='utf8').write(motor(s));print('motor ok')
