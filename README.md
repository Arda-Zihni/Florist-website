# Florist

Een responsive bloemenwinkelwebsite gebouwd met React, Vite en Bootstrap.

## Starten

```sh
npm install
npm run dev
```

Maak voor een productieversie en controle de volgende opdrachten:

```sh
npm run build
npm run lint
```

## Gebruikte technieken

- **React-componenten** verdelen de pagina in herbruikbare delen, zoals de
  carousel en de categoriekaarten. React houdt de interface bij wanneer de
  categoriegegevens binnenkomen.
- **Bootstrap 5** levert het responsive grid, de navigatiebalk en de
  carousel-styling. Bootstrap-klassen en breakpoints zorgen voor drie
  lay-outstappen: één kolom op mobiel, twee op tablet en drie op desktop voor
  de categorieën.
- **React-state** bestuurt de mobiele navigatie en carousel, zodat knopacties
  direct de zichtbare inhoud aanpassen.
- **CSS-mediaqueries** verfijnen de ruimte, afbeeldingsverhoudingen en
  typografie per schermformaat.
- **`fetch()` en `useEffect`** halen `public/categories.json` op zodra de
  pagina wordt geladen. De laadstatus, fouten en opruiming van de fetch worden
  afgehandeld.
- **Semantische HTML en alt-teksten** maken de inhoud toegankelijker voor
  schermlezers en andere hulptechnologie.
