# SPEC · Lotería Guanaca

> **Frase (va en `<title>` y `<meta description>`):** "Lotería Guanaca: la lotería de siempre con cartas salvadoreñas, en vivo desde el celular."

## 1. Problema y objetivo
Jugar lotería con amigos sin cartones de papel ni alguien que cante. Cada quien entra con un apodo desde el celular, recibe un cartón, las cartas se cantan solas y el sistema valida quién ganó, sin trampas.

**Éxito en la demo:** 2+ celulares en la misma sala ven la misma carta al mismo tiempo, uno canta "¡Lotería!" y todos ven al ganador validado.

## 2. Roles
| Rol | Puede |
|---|---|
| Anfitrión | Crear sala, iniciar ronda, iniciar otra ronda, jugar. Su navegador "mueve" el canto. |
| Jugador | Unirse con código, marcar su cartón, cantar. |
| Rival automático (extra) | Juega cuando el anfitrión está solo. |

## 3. Alcance
**MVP (antes del submit, min 55):**
1. Entrar con apodo (Auth anónimo, sin correo).
2. Crear sala → código de 4 caracteres / unirse con código.
3. Sala de espera con lista de jugadores en vivo.
4. Anfitrión inicia → cada jugador recibe un cartón 3×3 distinto.
5. Canto cada 4 s, igual para todos, sin repetir.
6. Marcar cartas en el cartón (ayuda visual).
7. Botón "¡Lotería!" → validación en el servidor → todos ven al ganador.
8. Anfitrión inicia otra ronda.

**Extra (después del submit):** pausa si sale el anfitrión, reconexión pulida, rival automático, sonidos/voz del canto, animaciones, ilustraciones.

**Fuera:** chat, perfiles, historial, apuestas, otras formas de ganar.

## 4. Reglas del juego (normativas)
- **R1** Mazo de 24 cartas (ids 1–24, ver §9).
- **R2** Cartón = 9 cartas distintas en 3×3. Dentro de una ronda no hay dos jugadores con el mismo conjunto de cartas.
- **R3** Código de sala: 4 caracteres del alfabeto `ABCDEFGHJKMNPQRSTUVWXYZ23456789` (sin `O 0 I 1 L`).
- **R4** Líneas ganadoras (posiciones 0–8): `012 345 678 036 147 258 048 246`.
- **R5** Cada 4 s se canta la siguiente carta de un mazo barajado en el servidor. Nunca se repite.
- **R6** Las marcas no cuentan: gana quien tenga una línea completa con cartas **ya cantadas** al momento del canto.
- **R7** Canto inválido → no podés volver a cantar hasta que salgan 2 cartas más.
- **R8** Si dos cantan a la vez, gana el primer canto válido que registra la base de datos.
- **R9** Si se acaba el mazo, quedan 30 s para cantar. Si nadie gana, la ronda termina sin ganador.
- **R10** Quien entra con la ronda empezada queda como espectador hasta la siguiente.
- **R11** Máximo 10 jugadores por sala.
- **R12** El apodo debe ser único dentro de la sala (sin importar mayúsculas).

## 5. Estados de la sala
| Estado | Dónde vive | Entra cuando | Sale cuando |
|---|---|---|---|
| `waiting` | DB | Se crea la sala | Anfitrión inicia |
| `playing` | DB | `start_round` | Ganador o fin del mazo + 30 s |
| *pausada* | **Derivado** (Presence) | El anfitrión no está conectado y la sala está en `playing` | El anfitrión vuelve |
| `finished` | DB | Hay ganador o se acabó el tiempo | Anfitrión inicia otra ronda |

## 6. Historias y criterios de aceptación
| # | Historia | Aceptación |
|---|---|---|
| H1 | Como jugador entro con un apodo | Sin correo. Al recargar sigo siendo el mismo usuario (sesión anónima persistida). |
| H2 | Como anfitrión creo una sala | Veo un código de 4 letras y un link para compartir `?sala=CODE`. |
| H3 | Como jugador me uno con código | Código inexistente → "No encontramos esa sala" + reintentar. Apodo repetido → "Ese apodo ya está, elegí otro". Sala llena → mensaje. |
| H4 | Como jugador veo quién entra | La lista se actualiza sin recargar. |
| H5 | Como anfitrión inicio la ronda | Todos pasan a la pantalla de juego con su cartón. Solo el anfitrión ve el botón. |
| H6 | Como jugador veo la carta cantada | Carta grande + canto. Historial de cartas cantadas. Igual en todos los celulares (±1 s). |
| H7 | Como jugador marco mi cartón | Tocar alterna la marca. Las marcas sobreviven a una recarga (localStorage). |
| H8 | Como jugador canto ¡Lotería! | Válido → todos ven "¡Ganó X!" con la línea resaltada. Inválido → aviso + botón bloqueado por 2 cartas. |
| H9 | Como anfitrión inicio otra ronda | Cartones nuevos, historial limpio, todos (incluidos los que esperaban) juegan. |
| H10 | Recargo / pierdo internet | Al volver veo mi cartón, las cartas cantadas y el estado actual. |
| H11 (extra) | Sale el anfitrión | Todos ven "Pausada: esperando al anfitrión". No salen cartas. |
| H12 (extra) | Juego solo | Puedo iniciar con el rival automático. |

## 7. Seguridad (requisito, no extra)
- Nadie puede escribir directo en las tablas: RLS activado y **sin** políticas de INSERT/UPDATE/DELETE para el cliente.
- Todo cambio pasa por funciones RPC (`security definer`) que validan quién llama y en qué estado está la sala.
- El ganador lo decide la base de datos, no el cliente.

## 8. Checklist Builder Day
- [ ] Usa Auth (anónimo), Database (fuente de verdad + RPC + RLS) y Realtime (postgres_changes + Presence) de verdad.
- [ ] Repo público en GitHub, muchos commits pequeños durante los 90 min.
- [ ] URL pública (Vercel), nada de localhost.
- [ ] `<title>`, `<meta name="description">`, favicon e imagen OG listos **antes** del submit.
- [ ] La portada explica el juego en una frase y se puede jugar en segundos.
- [ ] Probado en celular con 2 dispositivos antes del submit.

## 9. El mazo (ids 1–24)
| # | Carta | Canto |
|---|---|---|
| 1 | Pupusa | La que se infla en el comal |
| 2 | Curtido | El que nunca la deja sola |
| 3 | Atol de elote | Calientito y del maizal |
| 4 | Minuta | El hielo que le gana al calor |
| 5 | Semita | La dulce de la tarde |
| 6 | Horchata | La que refresca con morro |
| 7 | Cipitío | El de los pies al revés |
| 8 | Siguanaba | Bonita de espaldas, susto de frente |
| 9 | Cadejo | El que te sigue de noche |
| 10 | Carreta chillona | La que rechina sin bueyes |
| 11 | Torogoz | El de la cola de péndulo |
| 12 | Maquilishuat | El que pinta de rosado |
| 13 | Flor de izote | Blanca y también se come |
| 14 | Volcán de Izalco | El Faro del Pacífico |
| 15 | Tazumal | La pirámide de Chalchuapa |
| 16 | Lago de Coatepeque | Azul dentro de una caldera |
| 17 | El Salvador del Mundo | El que mira la capital |
| 18 | Puerta del Diablo | Las peñas de Panchimalco |
| 19 | Piscucha | La que pide viento |
| 20 | Capirucho | El que se ensarta con maña |
| 21 | Trompo | El que baila en una punta |
| 22 | Hamaca | La de la siesta |
| 23 | Comal | El que aguanta el calor |
| 24 | Añil | El azul de la tierra |
