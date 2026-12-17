# minagallery.nl

Website van MINA Gallery & Café, Weteringschans 69, 1017 RX Amsterdam (tegenover het Rijksmuseum).

## Status
Live sinds 15-12-2026 (v13), gemaakt door Claude in opdracht van Sebastiaan Mathas. Statisch, geen build-stap.
Sinds 17-12-2026 eigen pagina's in plaats van één pagina met #-views (vindbaar in Google, en three.js laadt alleen op het café):
- `index.html`: home (nu, bezoek, open call, over ons)
- `archive/`, `cafe/`, `playground/`, `instagram/`: eigen pagina's met eigen titel, beschrijving en canonical
- `assets/site.css` (gedeeld), `assets/shared.js` (formulieren, mobiel menu) en per pagina `home.js`, `archive.js`, `cafe.js`, `playground.js`, `instagram.js`
- Header en footer staan in elke pagina; wijzig ze in alle vijf
- `/archive/#<id>` opent die expositie (bijv. `/archive/#wessam`); oude WordPress-pagina's per artiest sturen daarheen
- Oude links `/#archive`, `/#cafe`, `/#playground`, `/#instagram`, `/#menu` sturen door naar de nieuwe pagina's
- `img/`: posters en foto's van minagallery.nl en @minagallery.cafe, teamfoto's, AI-impressies van MINA's Playground

## Onderdelen
- Hero met spotlight en wandlabel van de laatste tentoonstelling
- Archief (`/archive/`): wand met alle tentoonstellingen (filter op jaar en soort, detailpaneel)
- Café-pagina (`/cafe/`) met menukaart (tabs koffie/drinks en food/wine/beer). "Wake the beans": doorlopende scroll-film in 3D (three.js 0.160, WebGL; valt terug op 2D-canvas). Een boon wordt wakker en splijt, de koffie gaat via de ketel en dripper als lint over de pagina en kleurt mee naar het palet van een schilderij (Kirillai Mihai), tot het schuim in de kop het kunstwerk wordt.
- Bezoek met straatje: Leidseplein, The Fritz en MINA, een tram en fietsers die meebewegen met scrollen
- MINA's Playground (`/playground/`): 8 opties, tarieven €220 dagdeel / €400 dag excl. btw
- Instagram-feed (`/instagram/`), open call, team, footer met adres

## Nog te doen
- Nieuwsbrief, e-mailadres
- Teksten Wessam Matouk, Oana Maria, Roxanne

## Menukaart (print)
`menu/MINA-menukaart-2026.pdf` (A4, 2 pagina's) en PNG's op 300 dpi, in de stijl van de site.
