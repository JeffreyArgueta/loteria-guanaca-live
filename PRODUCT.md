# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Grupos de amigos y familia en El Salvador que quieren jugar lotería juntos. Cada persona juega desde su celular; el anfitrión suele proyectar las cartas desde una laptop en una pantalla grande (por ejemplo en el pitch del Supabase Builder Day). Entran sin cuenta, con un apodo y un código de sala de 4 letras.

## Product Purpose
Lotería Guanaca es la lotería de siempre con cartas bien salvadoreñas, jugada en vivo desde el celular. Gana quien completa primero una línea (3 en fila, columna o diagonal) de su cartón de 3×3 y canta "¡Lotería!". El servidor valida el canto. Éxito: que cualquiera lo entienda y juegue en segundos, y que se vea memorable en el pitch.

## Positioning
Un mazo de 24 cartas propio de El Salvador (pupusa, cipitío, torogoz, volcán de Izalco...), cada una con su canto en español salvadoreño (vos, "con morro"), sincronizado en vivo entre todos los celulares.

## Operating Context
Sala con código de 4 caracteres (máx. 10 jugadores). Una carta nueva cada 4 segundos, igual para todos. El anfitrión inicia rondas; su pestaña canta las cartas. Se usa tanto en celular vertical como proyectado en pantalla grande. Español con voseo.

## Capabilities and Constraints
Stack: Vite + React + TypeScript, Supabase (Auth anónimo, Postgres con RLS y RPC, Realtime). Pantallas: Home, Lobby, Game, Result. Mazo de 24 cartas con ids 1-24 y cantos definidos en SPEC.md §9. No se puede cambiar la lógica del servidor para el rediseño. El contenido visual de las cartas hoy son emojis; no hay ilustraciones propias.

## Brand Commitments
Nombre: Lotería Guanaca. Los cantos de cada carta son texto del producto y se preservan tal cual.

## Evidence on Hand
Mazo de 24 cartas con nombre y canto en SPEC.md §9 y src/data/cards.ts. No hay logo, ilustraciones ni fotografías propias.

## Product Principles
1. Se entiende en 3 segundos, sin explicación.
2. La carta que se canta es la protagonista de la pantalla.
3. Lo salvadoreño se ve y se escucha, no es un adorno.
4. Funciona igual de bien en un celular vertical que proyectado en pantalla grande.

## Accessibility & Inclusion
Contraste suficiente y objetivos táctiles de al menos 48 px. Debe poder jugarse sin depender solo del color y respetar `prefers-reduced-motion`.
