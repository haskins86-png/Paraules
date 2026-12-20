# Gini i Bitsi · Lletres i números

Joc educatiu per a tauleta, per a nens que comencen amb les **lletres majúscules** i els **números**.
Les gatetes **Gini** i **Bitsi** expliquen cada exercici en veu alta i celebren cada encert.

## Activitats

**Lletres**
- **Troba la lletra**: la veu diu una lletra i el nen la toca (fins a 8 lletres per triar).
- **Amb quina lletra comença?**: es veu un dibuix i el nen tria la primera lletra.
- **Completa la paraula**: falten 1, 2 o 3 lletres, segons el nivell.
- **Munta la paraula**: el nen col·loca les lletres en ordre (als nivells alts hi ha lletres que sobren per despistar).
- **Síl·labes**: munta la paraula amb síl·labes (PO-MA, GA-LLI-NA…).
- **Llegeix i tria**: es llegeix una paraula escrita i es toca el dibuix que hi correspon.
- **L'abecedari**: posa les lletres en ordre (D, E, F, G…).
- **Munta els noms**: GINI, BITSI i el nom del nen (s'escriu a la pantalla d'inici, a "Em dic").
- **Barreja de lletres**: exercicis variats.

**Números (fins al 20, i fins al 50 comptant de 10 en 10)**
- **Compta**: quants objectes hi ha? Tocant cada objecte es compta en veu alta.
- **Troba el número**: la veu diu un número i el nen el toca (també números que s'assemblen, com 12 i 21).
- **Suma**: dos plats amb objectes. Als nivells alts també hi ha "2 + ? = 7".
- **Resta**: hi ha una muntanya d'objectes i la Gini o la Bitsi se n'emporten alguns. Els que marxen queden en gris.
- **Problemes de la Gini i la Bitsi**: petites històries ("La Gini té 5 peixos i la Bitsi li'n dona 3…").
- **On n'hi ha més?**: compara dos grups (els més petits de vegades són més grossos per despistar) i, després, números.
- **Quin número falta?**: sèries d'u en u, de dos en dos, cap enrere, de cinc en cinc i de deu en deu.
- **Ordena els números**: de petit a gran, i als nivells alts de gran a petit.
- **Barreja de números**: exercicis variats.

## Com funciona
- Cada joc té 6 exercicis. Si un exercici surt bé a la primera, guanya una estrella.
- En acabar cada joc es guanya un **adhesiu d'animal** per a l'àlbum (📒 a la pantalla d'inici). N'hi ha 50.
- Si s'equivoca, la gateta l'ajuda ("Aquesta és la M. Busca la P!") i pot tornar-ho a provar. Mai no es perd.
- **134 paraules** amb dibuix. El joc recorda les últimes paraules i operacions que han sortit i no les repeteix.
- **9 nivells per activitat** (comença al nivell 3). Quan un joc surt bé, puja un nivell: paraules més llargues,
  més lletres per triar, números més grans… El nivell de cada joc es veu al menú.
- 🔊 a dalt repeteix la pregunta. A la pantalla d'inici es pot apagar el so i la veu.
- Tocar les gatetes a la pantalla d'inici fa que saludin.

## Publicar a GitHub Pages
1. Crea un repositori nou (per exemple `gini-i-bitsi`) i puja tots aquests fitxers a l'arrel.
2. *Settings → Pages → Deploy from branch → main / (root)*.
3. Obre l'adreça que et doni GitHub des de la tauleta.
   - iPad: *Compartir → Afegeix a la pantalla d'inici*.
   - Android: menú del navegador → *Instal·la l'aplicació*.

Un cop obert una vegada, funciona sense connexió. Si actualitzes el joc i la tauleta encara mostra la versió vella,
tanca'l i torna'l a obrir (o canvia `gini-bitsi-v2` per `gini-bitsi-v3` a `sw.js`).

## Veu
La veu fa servir la síntesi de veu de la tauleta. Perquè soni en català, cal tenir una veu catalana instal·lada
(iPad: *Configuració → Accessibilitat → Contingut llegit → Veus → Català*). Si no n'hi ha, fa servir una veu en castellà.

## Personalitzar
Tot és a `game.js`:
- `WRAW`: les paraules separades en síl·labes (PO-MA) i el seu dibuix. Pots afegir-ne de noves.
- `NMAX`: el número més gran de cada nivell.
- `CATS`: colors de la Gini i la Bitsi.
- `STICKERS`: els adhesius de l'àlbum.
- `OBJS`: els objectes per comptar.

## Veu més natural
Toca 🗣️ per triar i provar la veu (el joc tria sol la més natural de la tauleta).
Per tenir una veu més humana: iPad → Configuració → Accessibilitat → Contingut llegit → Veus → Català → **Montserrat (millorada)** o **Jordi (millorada)**. Android: motor de text a veu de Google amb les dades de veu en català.
