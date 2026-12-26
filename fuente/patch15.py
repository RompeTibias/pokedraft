# efectos nuevos de los ataques de agua, las protecciones y las trampas
exec(open('/home/claude/w/patch14.py',encoding='utf8').read())
open(os.path.dirname(IX)+'/vfx-1.js','w',encoding='utf8').write(rd('vfx.js')+rd('vfx_movs.js')+rd('vfx_mapa.js'))
s5=open(IX,encoding='utf8').read()
s5='import{pon6 as VX6,golpe6 as GE6,pincha6 as PI6,estado6 as ES6,limpia6 as LI6}from"./vfx-1.js";'+s5
R5('var nm={linear:e=>e,','VX6($);var nm={linear:e=>e,')
R5('(this.find(e).guard=!0)','(this.find(e).guard=!0,this.find(e).gt=this.last?.ref===e?this.last.id:`protect`)')
R5('i===`protect`?{text:a[i],wait:450,fx:{...this.spot(e),text:`Protegido`,c:`good`}}','/^(protect|maxguard|wideguard|quickguard|matblock|craftyshield)$/.test(i)?{text:a[i]||`¡${Z(t)} protege ${this.a(e)}!`,wait:450,fx:{...this.spot(e),text:`Protegido`,c:`good`,esc:!0}}')
R5('c:`bad`,...dp(o,n.of&&this.spot(n.of).at)}','c:`bad`,...dp(o,n.of&&this.spot(n.of).at),.../^(spikes|stealthrock|gmaxsteelsurge)$/.test(o)?{k:`pincha`,id:o}:{}}')
R5('if(t.text&&(gm(r,t.at,t.text,t.c),!t.k))return r.finish(),0;','if(t.esc&&GE6(e,t.at),t.text&&(gm(r,t.at,t.text,t.c),!t.k))return r.finish(),0;')
R5('case`other`:{let e=[t.of,t.at]','case`pincha`:{let n=r.mon(t.at);PI6(e,t.at,t.id);if(n.isMissedPokemon)break;n.delay(160).anim({y:n.y+7,time:80}).anim({x:n.x+5,time:60}).anim({x:n.x-5,time:60}).anim({time:120});break}case`other`:{let e=[t.of,t.at]')
R5('cl6=useCL6(QUE6(f,g),x,f.wn),{slots:w}=f','cl6=useCL6(QUE6(f,g),x,f.wn),vx6=(I(()=>{ES6(i.current,f)}),I(()=>{let e=i.current;return()=>LI6(e)},[])),{slots:w}=f')
R5('var eh=[`bosque`,`playa`,`canon`],','globalThis.PRUEBA6?.({fx:_m});var eh=[`bosque`,`playa`,`canon`],')
open(IX,'w',encoding='utf8').write(s5)
c5=open(C5,encoding='utf8').read()+rd('vfx.css');open(C5,'w',encoding='utf8').write(c5)
for f in(IX,os.path.dirname(IX)+'/vfx-1.js'):
    open('/tmp/i7.mjs','w',encoding='utf8').write(open(f,encoding='utf8').read());print(os.path.basename(f),subprocess.run(['node','--check','/tmp/i7.mjs'],capture_output=True,text=True).stderr[:900] or 'ok15')
