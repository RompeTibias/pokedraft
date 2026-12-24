import re,json,collections
from smog import out,z,IT,AB,SP,Z,G
nid=lambda s:re.sub(r'[^a-z0-9]','',s.lower().replace('é','e'))
N={}
for d in(z['moves'],IT,AB):
    for k,v in d.items():
        if v.get('n'):N.setdefault(nid(v.get('en',k)),v['n']);N.setdefault(k,v['n'])
for k,v in SP.items():N.setdefault(nid(v['en']),v['n'])
TY={**{k.lower():v for k,v in z['types'].items()}}
D={k.lower():v for k,v in {
'Defensive':'Defensivo','Offensive':'Ofensivo','Utility':'Utilidad','Support':'Apoyo','Supporter':'Apoyo','Wallbreaker':'Rompemuros','Wall Breaker':'Rompemuros','Lead':'Para empezar','Tank':'Tanque','Wall':'Muro','Pivot':'Pivote','Stall':'Aguante','Staller':'Aguante','Standard':'Clásico','Sweeper':'Barredor','Cleric':'Curandero','Trapper':'Cazador','Stallbreaker':'Rompeaguantes','Stall Breaker':'Rompeaguantes','Suicide Lead':'Sacrificio inicial','Glass Cannon':'Cañón de cristal','Dual Screens':'Doble pantalla','Dual Screen':'Doble pantalla','Screens':'Pantallas','Screen':'Pantallas','Setup Sweeper':'Barredor con mejoras','Setup':'Mejoras','Trick Room':'Espacio Raro','TR':'Espacio Raro','RestTalk':'Descanso y Sonámbulo','Rest Talk':'Descanso y Sonámbulo','RestoChesto':'Descanso y Baya Atania','ChestoRest':'Descanso y Baya Atania','SubSeed':'Sustituto y Drenadoras','SubToxic':'Sustituto y Tóxico','SubPunch':'Sustituto y Puño Certero','SubCM':'Sustituto y Paz Mental','SubRoost':'Sustituto y Respiro','SubDisable':'Sustituto y Anulación','SubSplit':'Sustituto y Divide Dolor','SubSalac':'Sustituto y Baya Aslac','SubWisp':'Sustituto y Fuego Fatuo','SubProtect':'Sustituto y Protección','SubWish':'Sustituto y Deseo','SubBU':'Sustituto y Corpulencia','SubDD':'Sustituto y Danza Dragón','SubSD':'Sustituto y Danza Espada','SubCharge':'Sustituto y Rayo Carga','IronPress':'Defensa Férrea y Plancha Corporal','Iron Press':'Defensa Férrea y Plancha Corporal','IDBP':'Defensa Férrea y Plancha Corporal','ID Press':'Defensa Férrea y Plancha Corporal','WishTect':'Deseo y Protección','Wishtect':'Deseo y Protección','CroCune':'Paz Mental y Descanso','CurseLax':'Maldición','TankChomp':'Tanque con pinchos','ParaFlinch':'Parálisis y retroceso','Paraflinch':'Parálisis y retroceso','Choice':'Objeto Elección','Choice Item':'Objeto Elección','Choice Items':'Objeto Elección','Choiced':'Objeto Elección','Choice Set':'Objeto Elección','Revenge Killer':'Vengador','Revenge Killing':'Vengador','Boots':'Botas Gruesas','HDB':'Botas Gruesas','Scarf':'Pañuelo Elección','Specs':'Gafas Elección','Band':'Cinta Elección','Vest':'Chaleco Asalto','AV':'Chaleco Asalto','LO':'Vidasfera','Sash':'Banda Focus','Orb':'Vidasfera','Priority':'Prioridad','Double Dance':'Doble danza','Double Dancer':'Doble danza','Double Status':'Doble estado','Double Priority':'Doble prioridad','Entry Hazard':'Trampas','Entry Hazards':'Trampas','Hazard':'Trampas','Hazards':'Trampas','Hazard Setter':'Pone trampas','Entry Hazard Setter':'Pone trampas','Hazard Stack':'Muchas trampas','Hazard Stacker':'Muchas trampas','Hazard Stacking':'Muchas trampas','Hazard Removal':'Quita trampas','Hazard Remover':'Quita trampas','Spinner':'Giro Rápido','Rapid Spinner':'Giro Rápido','Defogger':'Despejar','Hazard Control':'Control de trampas','Spinblocker':'Para giros','Anti-Lead':'Contra inicios','Rain':'Lluvia','Sun':'Sol','Sand':'Arena','Hail':'Granizo','Snow':'Nieve','Weather':'Clima','Terrain':'Campo','Tailwind':'Viento Afín','Redirection':'Atrae ataques','Redirector':'Atrae ataques','Status':'Problemas de estado','Status Spreader':'Reparte estados','Phazer':'Echa al rival','Phazing':'Echa al rival','Cosmic Power':'Masa Cósmica','Mono-Attacker':'Un solo ataque','Monoattacker':'Un solo ataque','Mono Attacker':'Un solo ataque','All-Out Attacker':'Cuatro ataques','All-out Attacker':'Cuatro ataques','All-Out Attack':'Cuatro ataques','All Out Attacker':'Cuatro ataques','4 Attacks':'Cuatro ataques','Four Attacks':'Cuatro ataques','3 Attacks':'Tres ataques','Three Attacks':'Tres ataques','2 Attacks':'Dos ataques','Bulky Offense':'Ofensivo resistente','Hyper Offense':'Ofensiva total','Offense':'Ofensivo','Balance':'Equilibrado','Balanced':'Equilibrado','Disruption':'Molesto','Disruptor':'Molesto','Disruptive':'Molesto','Annoyer':'Molesto','Mixed':'Mixto','Physical':'Físico','Special':'Especial','Fast':'Veloz','Bulky':'Resistente','Setter':'Pone el efecto','Attacker':'Atacante','Attacks':'Ataques','Breaker':'Rompemuros','Cleaner':'Rematador','Late-Game Cleaner':'Rematador','Late-game Cleaner':'Rematador','Knock':'Desarme','Hidden Power':'Poder Oculto','Perish':'Canto Mortal','Perish Song':'Canto Mortal','Perish Trap':'Trampa de Canto Mortal','Perish Trapper':'Trampa de Canto Mortal','PerishTrap':'Trampa de Canto Mortal','Pursuit Trapper':'Cazador con Persecución','Pursuit':'Persecución','Mega':'Mega','Mega Evolution':'Megaevolución','Stealth Rocks':'Trampa Rocas','SR':'Trampa Rocas','Rocks':'Trampa Rocas','Webs':'Red Viscosa','Web':'Red Viscosa','CM':'Paz Mental','SD':'Danza Espada','DD':'Danza Dragón','NP':'Maquinación','BU':'Corpulencia','QD':'Danza Aleteo','WP':'Seguro Debilidad','Sub':'Sustituto','Wisp':'Fuego Fatuo','Will-O-Wisp':'Fuego Fatuo','EQ':'Terremoto','Veil':'Velo Aurora','Item':'con objeto','Eviolite':'Mineral Evol','Speed Control':'Control de velocidad','Speed':'Velocidad','Win Condition':'Carta ganadora','Wincon':'Carta ganadora','Endgame':'Final','Imposter':'Impostor','Endure':'Aguante','Gyro Ball':'Giro Bola','Dynamax Sweeper':'Barredor','Dynamax Attacker':'Atacante','Dynamax':'Atacante','Max':'Atacante','Dynamax Wallbreaker':'Rompemuros','Anti-Meta':'Sorpresa','Lure':'Sorpresa','Counter':'Contraataque','Emergency Check':'Tapa agujeros','Glue':'Tapa agujeros','Wish Passer':'Pasa deseos','Wish Support':'Apoyo con Deseo','Paralysis':'Parálisis','Burn':'Quemaduras','Sleep':'Sueño','Poison':'Veneno','Room':'Espacio Raro','Screens Setter':'Doble pantalla','Dual Screens Lead':'Doble pantalla para empezar','Terrain Setter':'Pone el campo','Weather Setter':'Pone el clima','Full Attacker':'Cuatro ataques','Crit':'Críticos','Beat Up':'Paliza','Pinch Berry':'Baya de emergencia','Berry':'Baya','Gem':'Gema','Recovery':'Recuperación','Protect':'Protección','Substitute':'Sustituto','Boosting':'Mejoras','Booster':'Mejoras','Swords':'Danza Espada','Dual Status':'Doble estado','Coverage':'Cobertura','General':'General','Anti-Sand':'Contra la arena','Unaware':'Ignorante','Speedy':'Veloz','Slow':'Lento','Powerhouse':'Mucha fuerza','Early-Game':'Inicio','Endeavor Lead':'Esfuerzo para empezar','Doubles':'Dobles','Resist':'Resistente','Hybrid':'Mixto','Reverse':'Inversión','Lefties':'Restos','Bulk':'Resistente','Sleeper':'Duerme al rival','Sleep Inducer':'Duerme al rival','Sleep Talker':'Sonámbulo','STAB':'Ataques de su tipo','Healer':'Curandero','Hazard Lead':'Trampas para empezar','Entry Hazard Lead':'Trampas para empezar','Spiker':'Púas','Toxic Spiker':'Púas Tóxicas','Toxic Stall':'Aguante con Tóxico','Toxic Staller':'Aguante con Tóxico','Dancer':'Danza','Clicker':'','Setup Attacker':'Atacante con mejoras','Damage':'Daño','Bulky Setup':'Mejoras y resistencia','Sunny':'Sol','Snow Setter':'Pone la nieve','Sun Setter':'Pone el sol','Rain Setter':'Pone la lluvia','Sand Setter':'Pone la arena','Hail Setter':'Pone el granizo','Defensive Wall':'Muro','Trick':'Truco','Baton Passer':'Pasa mejoras','Baton Pass':'Relevo','Smash Passer':'Pasa mejoras','Speed Passer':'Pasa mejoras','Bat Pass':'Relevo','Boomburst':'Estruendo','SturdyJuice':'Robustez y Zumo de Baya','BoltBeam':'Rayo y Rayo Hielo','Attacking Lead':'Ofensivo para empezar','All-Out-Attacker':'Cuatro ataques','All-Out Offensive':'Cuatro ataques','Paralysis Spreader':'Reparte parálisis','Paralyzer':'Reparte parálisis','SubTox':'Sustituto y Tóxico','ToxTect':'Tóxico y Protección','SubSeeder':'Sustituto y Drenadoras','SubPlot':'Sustituto y Maquinación','Extreme Killer':'Barredor con Velocidad Extrema','Ekiller':'Barredor con Velocidad Extrema','AcidPress':'Armadura Ácida y Plancha Corporal','Acid Press':'Armadura Ácida y Plancha Corporal','Custap':'Baya Chiri','PuP':'Puño Incremento','Scarfer':'Pañuelo Elección','Wish Pass':'Pasa deseos','Wishful Passer':'Pasa deseos','Scout':'Explorador','Toxic Spreader':'Reparte veneno','Suicide Rain Lead':'Lluvia y sacrificio inicial','PP Stall':'Gasta los PP','Team Support':'Apoyo','Field Support':'Apoyo','Agilipass':'Agilidad y Relevo','QuiverPass':'Danza Aleteo y Relevo','Critical Hit':'Críticos','SwagPlay':'Contoneo y Juego Sucio','IDCM':'Defensa Férrea y Paz Mental','Offensive Mega':'Mega ofensiva','VinCune':'Paz Mental y Descanso','Mixed Defense':'Defensivo mixto','SpDef':'Muro especial','Unnerving Attacker':'Atacante','Anti-Weather':'Contra el clima','Revenging':'Vengador','One-Hit Wonder':'De un solo golpe','AgiliSpore':'Agilidad y Espora','Salac':'Baya Aslac','3a':'Tres ataques','Rest+3 Attacks':'Descanso y tres ataques'}.items()}
ADJ={'offensive':'ofensivo','defensive':'defensivo','bulky':'resistente','fast':'veloz','physical':'físico','special':'especial','mixed':'mixto','physically defensive':'con Defensa','specially defensive':'con Def. Esp.','physically offensive':'físico','specially offensive':'especial','physical defensive':'con Defensa','special defensive':'con Def. Esp.','slow':'lento','standard':'clásico','max':'','full':'','pure':'','dedicated':'','speedy':'veloz','defog':'con Despejar','disruptive':'molesto','setup':'con mejoras','fully':'','alternative':'','alternate':'','classic':'clásico','support':'de apoyo','utility':'de utilidad'}
SOLO={'offensive':'Ofensivo','defensive':'Defensivo','physically defensive':'Muro físico','specially defensive':'Muro especial','physical defensive':'Muro físico','special defensive':'Muro especial','physically offensive':'Ofensivo físico','specially offensive':'Ofensivo especial','physical':'Físico','special':'Especial','bulky':'Resistente'}
SUF=[('physical attacker','Atacante físico con {}'),('special attacker','Atacante especial con {}'),('mixed attacker','Atacante mixto con {}'),('physical sweeper','Barredor físico con {}'),('special sweeper','Barredor especial con {}'),('setup sweeper','Barredor con {}'),('attacker','Atacante con {}'),('attackers','Atacante con {}'),('sweeper','Barredor con {}'),('wallbreaker','Rompemuros con {}'),('breaker','Rompemuros con {}'),('support','Apoyo con {}'),('supporter','Apoyo con {}'),('lead','{} para empezar'),('setter','Pone {}'),('trapper','Cazador con {}'),('pivot','Pivote con {}'),('wall','Muro con {}'),('tank','Tanque con {}'),('utility','Utilidad con {}'),('stallbreaker','Rompeaguantes con {}'),('staller','Aguante con {}'),('stall','Aguante con {}'),('cleaner','Rematador con {}'),('revenge killer','Vengador con {}'),('user','{}'),('set','{}'),('abuser','{}'),('passer','Pasa {}'),('spammer','{}'),('offense','{} ofensivo'),('lure','{} por sorpresa'),('cleric','Curandero con {}'),('spinner','Giro Rápido con {}'),('defogger','Despejar con {}')]
low=lambda s:s[0].lower()+s[1:] if s and s.split(' ')[0] in('Ofensivo','Defensivo','Apoyo','Sustituto y','Tres','Cuatro','Doble','Muro','Trampas','Mejoras','Objeto','Lluvia','Sol','Arena','Granizo','Nieve','Prioridad','Clima','Campo') else s
ROL=('Pivote','Muro','Tanque','Atacante','Barredor','Rompemuros','Apoyo','Cazador','Vengador','Rematador','Curandero','Rompeaguantes','Aguante','Clásico','Sol','Giro','Echa','Para','Cañón','Sacrificio')
def pega(b,a):
    if not a:return b
    if b.startswith('Utilidad'):return b+' '+{'ofensivo':'ofensiva','defensivo':'defensiva','mixto':'mixta','clásico':'clásica','molesto':'molesta','físico':'física','lento':'lenta'}.get(a,a)
    if a.startswith(('con ','de ')) or (b.split(' ')[0] in ROL and '(' not in b):return b+' '+a
    if ' (' in b:x,y=b.split(' (',1);return pega(x,a)+' ('+y
    return f'{b}, {a}'
def tr(s):
    s=s.strip().strip('.').strip();l=s.lower();l=re.sub(r'^the ','',l)
    if not l:return ''
    if l in SOLO:return SOLO[l]
    if l in D:return D[l]
    n=nid(l)
    if n in N:return N[n]
    if l in TY:return TY[l]
    m=re.match(r'^(.*?)\s*\((.*)\)(.*)$',s)
    if m:
        a,b=tr(m[1]+' '+m[3]),tr(m[2]);return None if a is None or b is None else (f'{a} ({low(b)})' if a else b)
    m=re.match(r'^(?:hidden power|hp) (\w+)$',l)
    if m and m[1] in TY:return 'Poder Oculto '+TY[m[1]]
    m=re.match(r'^(\w+)[- ](?:type|types)$',l)
    if m and m[1] in TY:return TY[m[1]]
    m=re.match(r'^(?:mono|sub)[ -](.*)$',l)
    if m:
        b=tr(m[1])
        if b:return ('Solo ' if l.startswith('mono') else 'Sustituto y ')+b
    for sep,j in((' + ',' y '),(' & ',' y '),(' / ',' o '),('/',' o '),(' and ',' y '),(' or ',' o '),(' w/ ',' con '),(' with ',' con '),(', ',', '),(' - ',', '),(': ',': ')):
        if sep in l:
            a,b=l.split(sep,1);a,b=tr(a),tr(b);return None if a is None or b is None else f'{a}{j}{low(b)}'
    for a in sorted(ADJ,key=len,reverse=True):
        if l.startswith(a+' '):
            b=tr(l[len(a)+1:])
            if b is not None:return pega(b,ADJ[a])
    for a,f in SUF:
        if l.endswith(' '+a):
            b=tr(l[:-len(a)-1])
            if b:
                if a=='setter':
                    return 'Pone '+low(b)
                return f.format(low(b) if not f.startswith('{') else b)
            if b=='':return D.get(a)
    for a in('bulky','defensive','offensive','fast'):
        if l.endswith(' '+a):
            b=tr(l[:-len(a)-1])
            if b:return pega(b,ADJ[a])
    m=re.match(r'^(\w+) (.*)$',l)
    if m and m[1] in TY:
        b=tr(m[2])
        if b:return f'{b} {TY[m[1]]}'
    w=l.split(' ')
    for i in range(len(w)-1,0,-1):
        a,b=tr(' '.join(w[:i])),tr(' '.join(w[i:]))
        if a and b:return f'{a} y {low(b)}'
    return None
if __name__=='__main__':
    C=collections.Counter(c['name'] for v in out.values() for c in v);bad=[(n,k) for n,k in C.most_common() if not tr(n)];print(len(C),'sin traducir',len(bad),sum(k for _,k in bad));print(bad[:260]);print([(n,tr(n)) for n,_ in C.most_common(1030) if tr(n)][::6])
