# combate por parejas (dos jugadores contra dos rivales): el modo «multi» de Showdown, contado como un doble normal
from motor import motor as _m
def motor(t):
    t=_m(t)
    def R(a,b,n=1):
        nonlocal t
        assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
    R('return e===3&&(n.gameType=`triples`),n}var $=[`p1`,`p2`],eg=','return e===3&&(n.gameType=`triples`),n}var $=[`p1`,`p2`,`p3`,`p4`],MU6=e=>e.replace(/(^|\\||\\] )p([34])(?=[ab]?(?::|\\||$|\\n| ))/g,(e,t,n)=>`${t}p${n-2}`).replace(`|gametype|multi`,`|gametype|doubles`).replace(/\\[spread\\] .*$/,e=>e.replace(/p([34])/g,(e,t)=>`p${t-2}`)),eg=')
    R('constructor({seed:e,teams:t,slots:n=1,megas:r=!0,reglas:r6,inputs:i=[]}){this.logs=[[],[]],this.requests=[null,null],this.errors=[null,null],this.rq=[0,0],this.inputs=[],','constructor({seed:e,teams:t,slots:n=1,megas:r=!0,reglas:r6,inputs:i=[]}){this.multi=t.length===4;let f6=dh(n,r,r6);this.multi&&(f6.gameType=`multi`,f6.playerCount=4);this.logs=[[],[]],this.requests=t.map(()=>null),this.errors=t.map(()=>null),this.rq=t.map(()=>0),this.inputs=[],')
    R('new lh({format:dh(n,r,r6),','new lh({format:f6,')
    R('p2:{name:`p2`,team:t[1]}})','p2:{name:`p2`,team:t[1]},...this.multi&&{p3:{name:`p3`,team:t[2]},p4:{name:`p4`,team:t[3]}}})')
    R('if(e===`update`){let e=ch(n,[1,2]);','if(e===`update`&&this.multi){let e=n.split(`\\n`),t=[];for(let n=0;n<e.length;n++){let r=/^\\|split\\|p(\\d)/.exec(e[n]);r?(t.push(r[1]%2?e[n+1]:e[n+2]),n+=2):t.push(e[n])}this.logs[0].push(...t.map(MU6).filter(e=>e&&e!==`|`&&!/^\\|(t:|raw|rule|tier|gen|player|teamsize)\\|/.test(e)))}else if(e===`update`){let e=ch(n,[1,2]);')
    R('/^>(p[12]|undo|forcelose) (.+)$/','/^>(p[1-4]|undo|forcelose) (.+)$/')
    R('get winner(){let e=$.indexOf(this.battle.winner);return e<0?null:e}','get winner(){let e=$.indexOf(this.battle.winner);return e<0?null:e%2}')
    return t
if __name__=='__main__':
    import os;os.makedirs('/tmp/m7',exist_ok=True)
    b=open('/home/claude/site_fast/assets/battle-4L5xlYFi.js',encoding='utf8').read();open('/tmp/m7/motor.mjs','w',encoding='utf8').write(motor(b));print('ok motor2')
