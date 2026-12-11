---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/screens/Home.tsx","src/screens/Lobby.tsx","src/screens/Game.tsx","src/screens/Result.tsx"]
---

# Surface brief: Lotería Guanaca (app UI: Home, Lobby, Game, Result)

Mode: operate. Audience: friends and family in El Salvador playing from phones; host projects the called card from a laptop in a dim room (pitch demo). Task: join a room, mark your cartón, call ¡Lotería!. Constraints: server logic untouched; 24-card deck in src/data/cards.ts; Spanish with voseo; 48px touch targets; prefers-reduced-motion respected.

## Direction contract

THESIS: A night of printed lottery tickets under añil indigo. Every surface is ticket stock with security print, and the card being called is stamped onto the screen instead of an app with emoji tiles.

OWN-WORLD: Ground añil #0B1033 (dark: dim room, projector). Ticket stocks: papel maíz #FFE7A3, rosa maquilishuat #FF7AA8, azul bandera #1546C0; ink #14105C. Archivo 900 for display, Big Shoulders Display for serials and numerals. Guilloché wave bands and a hypotrochoid rosette drawn as SVG, microtext rows, perforation notches cut with radial masks, stamp rings on marked cells. Cards are authored flat SVG illustrations, no emoji.

STORY: In 3 seconds the visitor sees a lottery ticket full of Salvadoran cards, understands "marcá y cantá", and enters a nickname to create or join a room. During play they watch one called card at a time and know exactly what to tap and when to press ¡LOTERÍA!.

FIRST VIEWPORT: Game: the called card owns the top of the screen as a large ticket stub (illustration, name falling in letter by letter like a split-flap board, chant, perforated 4-second timer); below it the cartón as a 3×3 ticket with guilloché bands and serial; the ¡LOTERÍA! tear-off stub is the largest control. On wide screens: called card left, cartón right, a 24-cell deck tracker beneath the called card. Home: wordmark over a rosette, a sample cartón ticket, nickname field and Crear sala / código.

FORM: assigned direction, candidate 4 of 7 grounded candidates (billete de Lotería Nacional), seed:905c04f86114aadc. Raises: split-flap letter cascade for the called name; one item owns the viewport (called card).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
