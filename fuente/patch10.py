# copia para GitHub Pages: sale de /home/claude/dev y va a /home/claude/pokedraft
import re,os,shutil,subprocess,json
DV='/home/claude/dev/';W='/home/claude/pokedraft/';AS=W+'assets/'
for f in ['match-BiLvDbuL.js','hoops-4.js','cine-3.js','anime-1.js','smogon-1.js','battle-4L5xlYFi.js','index-DuLc_nZy.css','clima-1.js','vfx-1.js','orbitron-latin.woff2','exo2-latin.woff2','tipos-1.webp']: shutil.copy(DV+'assets/'+f,AS+f)
for n in ['bosque','canon','cielo','cueva','estadio','neon','nieve','playa','volcan']:
    if os.path.exists(DV+f'assets/{n}7.webp'):
        for b in ('','-4k','-m'): shutil.copy(DV+f'assets/{n}7{b}.webp',AS)
        for f in os.listdir(AS):
            if re.match(n+r'-[\w-]{8}\.webp$',f): os.remove(AS+f)
g=open(DV+'assets/gifs-1.js',encoding='utf8').read();g=re.sub(r'GIFBLOB=`[^`]*`','GIFBLOB=``',g);open(AS+'gifs-1.js','w',encoding='utf8').write(g)
s=open(DV+'assets/index-CM3n_42Y.js',encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:80],s.count(a)); s=s.replace(a,b)
# salas
i=s.index('async function en(){');j=s.index('var tn,nn=()=>tn??=en()');s=s[:i]+open('/home/claude/w/p2p.js',encoding='utf8').read()+'\nasync function en(){return globalThis.crypto?.subtle&&globalThis.WebSocket?{cloud:new P2}:{problem:`Este navegador no permite jugar online. Prueba con Chrome, Safari o Firefox actualizados.`}}'+s[j:]
R('fi={invalid_argument:`No tienes permiso para jugar aquí. Pide que te inviten como Editor.`,quota_exceeded:`No queda sitio para guardar la partida.`,','fi={')
R('!e.bot&&K(`p`,{class:`code`,children:e.code}),','!e.bot&&K(`p`,{class:`code`,children:e.code}),!e.bot&&K(EST6,{room:e}),')
R('function tu({room:e,view:t}){','function EST6({room:e}){let[t,n]=F(null);I(()=>{let t=()=>n(e.cloud.estado?.(e.code)||null);t();let r=setInterval(t,1e3);return()=>clearInterval(r)},[]);if(!t)return null;let r=e.status===`online`;return K(`p`,{class:`red6 ${t.hay||t.directa?`va`:``}`,role:`status`,children:r?t.directa?`Conexión directa entre los dos`:`Conectados por servidor (${t.hay} de ${t.de})`:t.hay?`Sala lista: ya puede entrar (${t.hay} de ${t.de} servidores)`:`Conectando la sala…`})}function tu({room:e,view:t}){')
R('o=`https://claude.ai/artifact/XZgLv5vrocxmWChUEPqHas#${e.code}`','o=`${location.origin}${location.pathname}#${e.code}`')
i=s.index('K(`li`,{children:[`Invítale con el botón `');k='o dile el código de la sala.`})]})';j=s.index(k,i)+len(k)
s=s[:i]+'K(`li`,{children:`Pásale este enlace o dile el código de la sala. No le hace falta ninguna cuenta.`}),K(`li`,{children:`No cierres esta página: la partida se guarda en tu dispositivo.`})]})'+s[j:]
# GIF sueltos, con su nombre original
i=s.index('let BL=new Map(GIFBLOB');j=s.index('sig=()=>{for(;n6<5',i);s=s[:i]+'let CASA=`./showdown/`,FUENTE=`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/`,'+s[j:]
i=s.index('pon=(e,t)=>{let n=JSON.parse(t)');j=s.index('baja=async(e,t)=>',i);s=s[:i]+'carga=e=>new Promise(t=>{let n=new Image;n.onload=()=>t(!0);n.onerror=()=>t(!1);n.src=e}),lee=async e=>{for(let t of[CASA,FUENTE])if(await carga(t+e)){url.set(e,t+e);return}throw Error(e)},'+s[j:]
R('rapido:()=>trozos===!0','rapido:()=>!0')
R('n6<5&&cola.length','n6<8&&cola.length')
assert 'claude' not in s.replace('window.claude?.hot','').replace('window.claude.use','') , [s[m.start()-60:m.start()+60] for m in re.finditer('claude',s)][:4]
i=s.index('ht=class{constructor(e,t){this.db=e');j=s.index(',gt=new Map;function _t(',i);s=s[:i]+'ht=0'+s[j:]
open(AS+'index-CM3n_42Y.js','w',encoding='utf8').write(s);open('/tmp/i10.mjs','w',encoding='utf8').write(s)
print(subprocess.run(['node','--check','/tmp/i10.mjs'],capture_output=True,text=True).stderr[:900] or 'ok10')
h=open(DV+'index.html',encoding='utf8').read();h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
h=h.replace('content="Draft y combate Pokémon online, uno contra uno."','content="Draft Pokémon online, uno contra uno: combate, baloncesto o fútbol 7."').replace(' crossorigin','')
h=h.replace('%23e03226','%23d9365d').replace('%232450c8','%233f57e2').replace('%2315151c','%23231f4b').replace('  <script type="module"','<meta name="theme-color" content="#e9e8f5">\n<link rel="preload" as="font" type="font/woff2" crossorigin href="./assets/orbitron-latin.woff2">\n<link rel="preload" as="font" type="font/woff2" crossorigin href="./assets/exo2-latin.woff2">\n  <script type="module"',1)
open(W+'index.html','w',encoding='utf8').write(h);open(W+'.nojekyll','w').close()
# cada versión lleva su propio nombre de archivo: así nadie mezcla partes viejas guardadas en el móvil con partes nuevas
import hashlib,glob
FS={'index-CM3n_42Y.js':'juego','match-BiLvDbuL.js':'partida','hoops-4.js':'deportes','cine-3.js':'cine','anime-1.js':'anime','smogon-1.js':'smogon','battle-4L5xlYFi.js':'combate','gifs-1.js':'gifs','clima-1.js':'clima','vfx-1.js':'efectos','index-DuLc_nZy.css':'juego'}
T={f:open(AS+f,encoding='utf8').read() for f in FS};shutil.copy(AS+'gifs-1.js','/tmp/g10.mjs')
VID=hashlib.sha256(''.join(T[f] for f in sorted(T)).encode()).hexdigest()[:8]
NN={f:f'{n}-{VID}'+os.path.splitext(f)[1] for f,n in FS.items()}
def ren(t):
    for f,n in NN.items(): t=t.replace(f,n)
    return t
for f in T: os.remove(AS+f);open(AS+NN[f],'w',encoding='utf8').write(ren(T[f]))
h=ren(open(W+'index.html',encoding='utf8').read());open(W+'index.html','w',encoding='utf8').write(h)
ant=re.search(r'assets/juego-(\w+)\.js',subprocess.run(['git','-C',W,'show','HEAD:index.html'],capture_output=True,text=True).stdout or '');vale={VID}|({ant[1]} if ant else set())
for f in os.listdir(AS):
    m=re.match(r'(?:juego|partida|deportes|cine|anime|smogon|combate|gifs|clima|efectos)-(\w{8})\.(?:js|css)$',f)
    if m and m[1] not in vale: os.remove(AS+f)
print('versión',VID,sorted(NN.values())[:3])
# GIF
G=json.loads(subprocess.run(['node','-e','import("/tmp/g10.mjs").then(m=>console.log(JSON.stringify(m.GIFSET)))'],capture_output=True,text=True).stdout) 
CAR=dict(f='',b='back/',c='back/',s='shiny/',t='back/shiny/',u='female/',v='back/female/',w='shiny/female/',x='back/shiny/female/')
SH='/home/claude/pokeapi/sprites/sprites/pokemon/other/showdown/';n=b=0
for k,v in G.items():
    for t in re.split(r'[ |]',v):
        f=CAR[k]+t.split(':')[0]+'.gif';d=W+'showdown/'+f;n+=1
        if not os.path.exists(d): os.makedirs(os.path.dirname(d),exist_ok=True);shutil.copy(SH+f,d)
        b+=os.path.getsize(d)
print(n,'GIF',round(b/1e6),'MB')
