# Travel Simple

En enkel, reklamefri webapp, der finder restauranter og oplevelser i nærheden eller i en by.
Stederne kommer fra Google Maps.

## Start appen på din Mac

Du skal bruge [Node.js](https://nodejs.org) (vælg LTS), som er det program, der kører appen, mens du udvikler.

1. Åbn Terminal, og gå til mappen: `cd ~/Projekter/travelsimple`
2. Hent de pakker, appen bygger på: `npm install`
3. Lav din egen nøglefil: `cp .env.example .env.local`
4. Åbn filen med `open -e .env.local`, sæt din Google-nøgle ind efter `VITE_GOOGLE_MAPS_KEY=`, og gem
5. Start appen: `npm run dev`
6. Åbn <http://localhost:5173> i Chrome

Stop appen igen med `Ctrl + C` i Terminal. Trin 2-4 skal kun gøres første gang.

**Nøglen må aldrig på GitHub.** Filen `.env.local` bliver automatisk holdt udenfor.
En gratis testnøgle fås på <https://developers.google.com/maps/demo-key>. Den er kun til test.
Skal andre bruge appen, kræver det en rigtig nøgle, som er låst til appens webadresse.

## Hvor ligger hvad?

| Fil | Indhold |
| --- | --- |
| `src/texts.ts` | Alle ord på dansk, engelsk og tysk |
| `src/style.css` | Farver og udseende (farverne står øverst) |
| `src/choices.ts` | Afstande og typer af steder |
| `src/google.ts` | Forbindelsen til Google |
| `src/App.tsx` | Husker valgene og skifter mellem skærmene |
| `src/components/` | De enkelte skærme og knapper |

## Kommandoer

- `npm run dev` starter appen, mens du udvikler
- `npm test` kører de automatiske tests
- `npm run build` laver den færdige udgave i mappen `dist`
