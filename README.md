# Gini i Bitsi · Lletres i números

Joc educatiu per a tauleta, per a nens que comencen amb les **lletres majúscules** i els **números**.
Les gatetes **Gini** i **Bitsi** expliquen cada exercici en veu alta i celebren cada encert.

## Activitats

**Lletres**
- **Troba la lletra**: la veu diu una lletra i el nen la toca.
- **Amb quina lletra comença?**: es veu un dibuix (POMA, GAT…) i el nen tria la primera lletra.
- **Completa la paraula**: falta una lletra a la paraula.
- **Munta la paraula**: el nen col·loca les lletres en ordre per formar la paraula del dibuix.
- **Munta els noms**: GINI, BITSI i el nom del nen (s'escriu a la pantalla d'inici, a "Em dic").
- **Barreja de lletres**: exercicis variats.

**Números**
- **Compta**: quantes pomes, peixos, pollets… hi ha? Tocant cada objecte es compta en veu alta.
- **Suma**: dos plats amb objectes. Quants n'hi ha en total?
- **Resta**: hi ha una muntanya de pomes i la Gini o la Bitsi se n'emporten algunes a la cistella.
  Les que marxen queden en gris per veure quantes en queden.
- **Ordena els números**: posa'ls en ordre, de l'1 fins al 10.
- **Barreja de números**: exercicis variats.

## Com funciona
- Cada joc té 5 exercicis. Si un exercici surt bé a la primera, guanya una estrella.
- En acabar cada joc es guanya un **adhesiu d'animal** per a l'àlbum (📒 a la pantalla d'inici). N'hi ha 40.
- Si s'equivoca, la gateta l'ajuda ("Aquesta és la M. Busca la P!") i pot tornar-ho a provar. Mai no es perd.
- **La dificultat puja sola**: quan un joc surt bé, el següent cop les paraules són més llargues, hi ha més lletres
  per triar i els números són més grans (fins al 10). Els punts sota cada joc del menú mostren el nivell.
- 🔊 a dalt repeteix la pregunta. A la pantalla d'inici es pot apagar el so i la veu.
- Tocar les gatetes a la pantalla d'inici fa que saludin.

## Publicar a GitHub Pages
1. Crea un repositori nou (per exemple `gini-i-bitsi`) i puja tots aquests fitxers a l'arrel.
2. *Settings → Pages → Deploy from branch → main / (root)*.
3. Obre l'adreça que et doni GitHub des de la tauleta.
   - iPad: *Compartir → Afegeix a la pantalla d'inici*.
   - Android: menú del navegador → *Instal·la l'aplicació*.

Un cop obert una vegada, funciona sense connexió. Si actualitzes el joc i la tauleta encara mostra la versió vella,
tanca'l i torna'l a obrir (o canvia `gini-bitsi-v1` per `gini-bitsi-v2` a `sw.js`).

## Veu
La veu fa servir la síntesi de veu de la tauleta. Perquè soni en català, cal tenir una veu catalana instal·lada
(iPad: *Configuració → Accessibilitat → Contingut llegit → Veus → Català*). Si no n'hi ha, fa servir una veu en castellà.

## Personalitzar
Tot és a `game.js`:
- `WORDS`: les paraules i el seu dibuix (en majúscules). Pots afegir-ne de noves.
- `CATS`: colors de la Gini i la Bitsi.
- `STICKERS`: els adhesius de l'àlbum.
- `OBJS`: els objectes per comptar.
