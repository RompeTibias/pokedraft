# PokéDraft

Juego online de Pokémon para dos personas. Primero hay un draft por turnos y después se juega un combate, un partido de baloncesto o uno de fútbol 7.

**Jugar:** https://rompetibias.github.io/pokedraft/

1. Uno pone su nombre y crea la sala.
2. Le pasa el enlace al otro, o le dice el código de cinco letras.
3. No hace falta ninguna cuenta. También se puede jugar contra un bot.

## Cómo se conecta

Los dos navegadores se mandan las jugadas por varios servidores públicos de mensajes (MQTT) a la vez: EMQX, HiveMQ, Mosquitto y shiftr.io. Basta con que funcione uno. Los mensajes van cifrados con el código de la sala. En cuanto la red lo permite, pasan a una conexión directa entre los dos (WebRTC), que es más rápida.

La partida se guarda en el dispositivo de quien crea la sala, así que esa página tiene que seguir abierta.

## Carpetas

| Carpeta | Qué tiene |
| --- | --- |
| `index.html`, `assets/` | El juego y sus escenarios |
| `art/` | Dibujos, músicas y sonidos |
| `showdown/` | Los GIF animados, con sus nombres originales |
| `fuente/` | Los archivos con los que se ha hecho el juego y sus pruebas |

Para probarlo en un ordenador hay que servir la carpeta, por ejemplo con `python3 -m http.server`, y abrir `http://localhost:8000`.

## Créditos

- Sprites animados: Pokémon Showdown y la comunidad de Smogon, desde [PokeAPI/sprites](https://github.com/PokeAPI/sprites).
- Motor de combate, dibujos y animaciones de los ataques: [Pokémon Showdown](https://github.com/smogon/pokemon-showdown), de Guangcong Luo y colaboradores. Rayo y carámbano de Clint Bellanger (CC BY-SA 3.0) y rocas de Gilad (GPL).
- Sets: [Smogon University](https://www.smogon.com/dex/), con los datos de [pkmn/smogon](https://github.com/pkmn/smogon).
- Movimientos: datos de Pokémon Showdown (MIT), incluidos los de Pokémon Champions y Leyendas Z-A, y PokeAPI (textos en español).
- Letras: Orbitron (The Orbitron Project Authors) y Exo 2 (The Exo 2 Project Authors), con licencia [OFL 1.1](https://openfontlicense.org).
- Escenarios: dibujados para este juego con un trazador de rayos propio (`fuente/escenarios/`).

Pokémon, sus nombres y sus dibujos son de Nintendo, Creatures y GAME FREAK. Es un juego hecho por fans, gratis y sin relación con ellos.
