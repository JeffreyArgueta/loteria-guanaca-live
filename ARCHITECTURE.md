# DESIGN · Lotería Guanaca

## 1. Stack
| Pieza | Elección | Por qué |
|---|---|---|
| Frontend | Vite + React + TypeScript | Arranque en 1 min, build estático, deploy trivial. |
| Estilos | CSS plano (o Tailwind si ya lo dominás) | Cero configuración extra. |
| Backend | Supabase: Auth anónimo, Postgres (tablas + RLS + RPC), Realtime | Sin servidor propio. |
| Cliente | `@supabase/supabase-js` | Oficial. |
| Hosting | Vercel conectado al repo de GitHub | Cada push publica. |
| Ruteo | Una sola página; la sala va en `?sala=ABCD` | Sin router ni `vercel.json`. |

Variables de entorno (local `.env` y en Vercel):
```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```
Nunca uses la llave secreta / `service_role` en el frontend.

## 2. Arquitectura
```
 Celular (React)                         Supabase
 ┌───────────────────┐  signInAnonymously ┌──────────────┐
 │ Auth anónimo      │ ─────────────────▶ │ Auth         │
 │                   │  rpc(...)          ├──────────────┤
 │ Acciones ─────────┼──────────────────▶ │ Funciones    │──┐ escriben
 │                   │  select (RLS)      │ SQL (RPC)    │  ▼
 │ Estado inicial ◀──┼─────────────────── │ Tablas + RLS │
 │                   │  postgres_changes  ├──────────────┤
 │ Vista en vivo ◀───┼─────────────────── │ Realtime     │
 │ Presence (host) ◀─┼──────────────────▶ │              │
 └───────────────────┘                    └──────────────┘
```
**Principio:** el cliente solo **lee** (SELECT con RLS) y **pide** (RPC). La base de datos decide todo. Realtime solo avisa; la verdad siempre se vuelve a leer de la DB.

### ¿Quién mueve el canto cada 4 s?
El **navegador del anfitrión** llama `draw_card(room_id)` con un `setInterval` de 4 s. La función:
- rechaza si quien llama no es el anfitrión,
- no hace nada si pasaron menos de 3.5 s desde la última carta (evita dobles por pestañas duplicadas o jitter),
- elige la siguiente carta del mazo barajado guardado en la DB.

Consecuencia gratis: si el anfitrión se va, no salen cartas → la sala queda **pausada** sola. Presence solo se usa para *mostrarlo*.

## 3. Modelo de datos
Las cartas (id, nombre, canto) viven como constante en el frontend (`src/data/cards.ts`). La DB solo maneja ids 1–24.

### `rooms`
| Columna | Tipo | Nota |
|---|---|---|
| id | uuid PK | `gen_random_uuid()` |
| code | text unique | 4 chars, alfabeto R3 |
| host_id | uuid | `auth.uid()` del creador |
| status | text | `waiting` \| `playing` \| `finished` (check) |
| round | int | empieza en 0, +1 en cada `start_round` |
| draw_index | int | cuántas cartas se han cantado en la ronda (0–24) |
| last_draw_at | timestamptz | hora de la última carta |
| winner_player_id | uuid null | FK `players.id` |
| winning_line | int[] null | posiciones 0–8 para resaltar |
| created_at | timestamptz | |

### `room_decks` (privada, sin políticas SELECT)
| room_id uuid PK | round int | deck int[24] (barajado) |

### `players`
| Columna | Tipo | Nota |
|---|---|---|
| id | uuid PK | |
| room_id | uuid FK | |
| user_id | uuid null | null si es bot |
| nickname | text | unique `(room_id, lower(nickname))` |
| is_bot | bool | default false |
| blocked_until_draw | int | default 0 (castigo R7) |
| joined_at | timestamptz | |
Unique `(room_id, user_id)`.

### `boards`
| room_id uuid | round int | player_id uuid | cards int[9] |
PK `(room_id, round, player_id)`. Si no tenés board en la ronda actual → sos espectador (R10).

### `called_cards`
| room_id uuid | round int | position int (1–24) | card_id int | called_at timestamptz |
PK `(room_id, round, position)`. No se borra nada: una ronda nueva simplemente usa otro `round` (así Realtime no tiene que lidiar con DELETE).

## 4. RLS
RLS activado en **todas** las tablas. Solo políticas **SELECT** para `authenticated` (los anónimos usan ese rol). Cero políticas de escritura.

Helper `is_room_member(room_id) returns bool` (`security definer`, evita recursión de RLS en `players`).

| Tabla | SELECT permitido si… |
|---|---|
| rooms | `is_room_member(id)` |
| players | `is_room_member(room_id)` |
| boards | el board es mío (`player_id` ∈ mis players) **o** la sala está `finished` (para mostrar el cartón ganador) |
| called_cards | `is_room_member(room_id)` |
| room_decks | nunca |

`join_room` usa `security definer`, así que encontrar una sala por código no requiere poder leer `rooms`.

## 5. Funciones RPC
Todas: `language plpgsql security definer set search_path = ''`, `grant execute ... to authenticated`, `revoke ... from anon, public`. Errores con `raise exception 'CODIGO'` y el cliente traduce el código a un mensaje.

| Función | Quién | Hace | Errores |
|---|---|---|---|
| `create_room(nickname)` → `code` | cualquiera | Genera código único (reintenta si choca), crea sala `waiting`, agrega al anfitrión a `players`. | `BAD_NICKNAME` |
| `join_room(code, nickname)` → `room_id` | cualquiera | Si ya soy jugador de esa sala, devuelve la sala (reconexión). Si no, valida y me agrega. | `ROOM_NOT_FOUND`, `NICKNAME_TAKEN`, `ROOM_FULL` |
| `start_round(room_id, with_bot bool)` | anfitrión | Estado `waiting`/`finished` → `round+1`, baraja mazo en `room_decks`, crea un board distinto por jugador (R2), resetea `blocked_until_draw`, `winner=null`, `draw_index=0`, `last_draw_at = now() - 4s`, `status='playing'`. Si `with_bot` y no hay bot, lo agrega. | `NOT_HOST`, `BAD_STATE` |
| `draw_card(room_id)` | anfitrión | `select ... for update` de la sala. Si no está `playing` → nada. Si `now()-last_draw_at < 3.5s` → nada. *(Extra: si el bot tiene línea → gana el bot.)* Si `draw_index < 24` → inserta `called_cards` con `deck[draw_index+1]`, `draw_index+1`, `last_draw_at=now()`. Si `draw_index = 24` y pasaron 30 s → `finished` sin ganador (R9). | `NOT_HOST` |
| `claim_loteria(room_id)` → json | jugador con board | `select ... for update` de la sala (serializa cantos → R8). Si no está `playing` → `{result:'too_late'}`. Si `draw_index < blocked_until_draw` → `{result:'cooldown'}`. Revisa las 8 líneas de mi board contra `called_cards` de la ronda. Hay línea → `finished`, `winner_player_id`, `winning_line`, `{result:'win'}`. No hay → `blocked_until_draw = draw_index + 2`, `{result:'invalid'}`. | — |

> ⚠️ `claim_loteria` **no** debe usar `raise exception` para el canto inválido: el error haría rollback del castigo. Devolvé json.

Generar boards distintos (en `start_round`): para cada jugador, tomar 9 ids al azar (`order by random() limit 9`), calcular la firma ordenada y repetir si ya existe en la ronda. C(24,9) ≈ 1.3 M, casi nunca repite.

Revisar línea (pseudocódigo):
```
lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
called = array_agg(card_id) de called_cards (room, round)
for line in lines: if {cards[i] for i in line} ⊆ called → gana con line
```
(Ojo: los arrays de Postgres empiezan en 1 → `cards[i+1]`.)

## 6. Realtime
Un canal por sala: `supabase.channel('room:' + roomId)`
- `postgres_changes` **UPDATE** en `rooms` filtro `id=eq.{roomId}` → estado, ganador, ronda.
- `postgres_changes` **INSERT** en `players` filtro `room_id=eq.{roomId}` → lista de espera.
- `postgres_changes` **INSERT** en `called_cards` filtro `room_id=eq.{roomId}` → carta nueva (ignorar si `round` ≠ ronda actual).
- **Presence** con `{ user_id, nickname }` → quién está conectado; si el anfitrión no está y `status='playing'` → mostrar "Pausada".

Requisito: `alter publication supabase_realtime add table rooms, players, called_cards;` (RLS se respeta en postgres_changes).

Cuando `rooms.round` cambia → refetch completo (nuevo board, historial vacío).

### Reconexión (regla de oro)
Realtime avisa cambios, **no** te da el estado. Hacé `loadRoomState()` (4 selects en paralelo: room, players, mi board de la ronda, called_cards de la ronda) en:
1. el primer render de la sala,
2. cada vez que el canal pasa a `SUBSCRIBED` (incluye re-suscripciones),
3. `window` `online` y `visibilitychange` → visible.

## 7. Frontend
```
src/
  lib/supabase.ts        createClient con las env vars
  data/cards.ts          24 cartas {id, name, chant, emoji}
  lib/lines.ts           LINES + hasLine(board, calledIds) (para habilitar el botón, solo UX)
  hooks/useSession.ts    getSession() || signInAnonymously()
  hooks/useRoom.ts       loadRoomState + canal realtime + presence + reconexión
  screens/Home.tsx       apodo + crear / unirse con código
  screens/Lobby.tsx      código grande, link, lista de jugadores, botón Iniciar (host)
  screens/Game.tsx       carta actual + canto, cartón 3×3, historial, botón ¡Lotería!
  screens/Result.tsx     ganador + línea resaltada, botón Otra ronda (host)
  App.tsx                si no hay ?sala → Home; si hay → según rooms.status
```
- Apodo en `localStorage` para prellenar.
- Marcas en `localStorage` con clave `marks:{roomId}:{round}`.
- El host corre el `setInterval(draw_card, 4000)` solo mientras está en `Game` y la pestaña existe.
- Barra de progreso de 4 s basada en `called_at` de la última carta (cosmético).

## 8. Diseño visual
- Mobile-first, una columna, botones ≥ 48 px.
- Paleta inspirada en la bandera: azul `#0F47AF`, blanco, acentos maíz `#F2B705` y rosado maquilishuat `#E86A9E`.
- Cartas estilo lotería: borde grueso, número arriba, nombre abajo, emoji/ilustración al centro.
- "¡Lotería!" es el botón más grande de la pantalla; deshabilitado y con cuenta de cartas durante el castigo.
- La portada debe explicarse sola en 3 s: título, frase, botón "Crear sala" / campo "Unirme".

## 9. Riesgos y recortes
| Riesgo | Mitigación |
|---|---|
| Límite de inicios anónimos por IP (todos en el mismo Wi-Fi del evento) | Subir el límite en Authentication → Rate Limits. |
| Pestaña del host en segundo plano en el celular (timers se frenan) | Aceptado; la DB queda consistente. Para la demo, host en laptop. |
| Se acaba el tiempo | Recortar en este orden: bot → sonidos → pausa visible → animaciones. Nunca recortar validación del ganador. |
| RLS mal escrito bloquea lecturas | Probar cada SELECT desde el cliente apenas exista la tabla. |
