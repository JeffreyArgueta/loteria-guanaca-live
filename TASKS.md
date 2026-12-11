# TASKS · Lotería Guanaca (90 min)

Reloj: **min 0 = 5:45 pm**, min 60 = 6:45 pm (aparece el marcador), **min 90 = 7:15 pm** (cierra).
Regla de oro: **un commit por tarea** (`git commit` + `git push`). Repos con 2–3 commits se marcan.

---

## Antes de las 5:45 (solo cuentas, nada de código)
- [ ] Sesión abierta en supabase.com, github.com y vercel.com (Vercel conectado a GitHub).
- [ ] Node 20+ y `git` funcionando: `node -v && git --version`.
- [ ] Check-in hecho (sin check-in no podés hacer submit).
- [ ] Tener a mano `SPEC.md` y `ARCHITECTURE.md`.

---

## Fase 0 · Arranque (min 0–10 · 5:45–5:55)
**Supabase (dashboard):**
- [ ] **New project** → nombre `loteria-guanaca`, región *East US*, generá y guardá la contraseña. (Tarda ~2 min; seguí con el código mientras.)
- [ ] **Authentication → Sign In / Providers →** activar **Allow anonymous sign-ins** → Save.
- [ ] **Authentication → Rate Limits →** subir *anonymous sign-ins per hour* (p. ej. 500). Todo el salón comparte IP.
- [ ] **Project Settings → API Keys / botón Connect:** copiar *Project URL* y *publishable key*.

**Código:**
- [ ] `npm create vite@latest . -- --template react-ts && npm i && npm i @supabase/supabase-js` (si pregunta por la carpeta no vacía, elegí *Ignore files and continue* para no borrar los .md)
- [ ] `.env` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`; confirmar que `.env` está en `.gitignore`.
- [ ] `index.html`: `<title>Lotería Guanaca</title>`, `<meta name="description" content="La lotería de siempre con cartas salvadoreñas, en vivo desde el celular.">`, favicon 🎴 (SVG con emoji), `og:title`/`og:description`.
- [ ] Portada mínima: título + frase + "Próximamente".
- [ ] Repo **público** en GitHub, primer commit y push.

**Vercel:**
- [ ] vercel.com/new → importar repo → agregar las 2 env vars → Deploy. Abrir `*.vercel.app` en el celular.

✅ *Listo cuando:* la URL pública muestra la portada en tu celular.

---

## Fase 1 · Base de datos (min 10–25 · 5:55–6:10)
- [ ] Crear `supabase/migrations/001_init.sql` con todo lo de `ARCHITECTURE.md §3–5` (tablas, RLS, helper, 5 RPC, grants, publication). Commit.
- [ ] Pegarlo en **SQL Editor → Run**. Si falla, corregir el archivo (no solo el editor) y volver a correr.
- [ ] **Database → Publications → supabase_realtime:** verificar que `rooms`, `players`, `called_cards` estén activadas.
- [ ] **Table Editor:** confirmar que las 5 tablas existen y tienen el candado de RLS.

> Prompt sugerido para tu agente: *"Leé ARCHITECTURE.md secciones 3 a 6 y escribí supabase/migrations/001_init.sql con las tablas, RLS solo SELECT, is_room_member, create_room, join_room, start_round, draw_card y claim_loteria como security definer con search_path vacío, grants a authenticated y la publication de realtime. Nada más."*

✅ *Listo cuando:* el SQL corre sin errores.

---

## Fase 2 · Entrar y sala de espera (min 25–40 · 6:10–6:25)
- [ ] `lib/supabase.ts` + `hooks/useSession.ts` (`getSession()` o `signInAnonymously()`). Commit.
- [ ] `data/cards.ts` con las 24 cartas de `SPEC.md §9` (+ emoji). Commit.
- [ ] `Home`: apodo + **Crear sala** (`create_room`) + **Unirme** (`join_room`). Mensajes para `ROOM_NOT_FOUND`, `NICKNAME_TAKEN`, `ROOM_FULL`. Al entrar → `?sala=CODE`. Commit.
- [ ] `hooks/useRoom.ts`: `loadRoomState()` + canal con `postgres_changes` (rooms, players, called_cards). Commit.
- [ ] `Lobby`: código grande, botón copiar link, lista de jugadores en vivo, botón **Iniciar** solo para el anfitrión. Commit + push.

✅ *Listo cuando:* laptop crea sala, celular se une con el código y la laptop lo ve aparecer sin recargar. **Probalo en la URL de Vercel**, no en localhost.

---

## Fase 3 · Jugar (min 40–55 · 6:25–6:40) — la función principal
- [ ] Botón **Iniciar** → `start_round(room_id, false)`. Todos pasan a `Game`. Commit.
- [ ] `Game`: cartón 3×3 con mi board; tocar para marcar (localStorage). Commit.
- [ ] Host: `setInterval(() => rpc('draw_card'), 4000)`. Todos: carta actual grande + canto + historial. Commit.
- [ ] Botón **¡Lotería!** → `claim_loteria`. Manejar `win` / `invalid` (bloqueo 2 cartas) / `cooldown` / `too_late`. Commit.
- [ ] `Result`: "¡Ganó X!", línea resaltada, **Otra ronda** (host). Commit + push.

✅ *Listo cuando:* partida completa de punta a punta con 2 dispositivos, 3 veces seguidas. Un canto falso queda bloqueado.

---

## Fase 4 · SUBMIT (min 55–65 · 6:40–6:50)
- [ ] Revisar título, descripción e ícono en la URL pública (son la vista previa, no cambian después).
- [ ] La portada se entiende en 3 s y se ve bien en celular.
- [ ] Push final, Vercel en verde.
- [ ] supabase.com/builderday → submit: URL de Vercel + repo público + proyecto de Supabase conectado.
- [ ] Si te marcan: buscá un host y mostrá el Table Editor con salas, jugadores y cartas cantadas.

---

## Fase 5 · Pulir (min 65–90 · 6:50–7:15) — en este orden, commit por cada uno
1. [ ] Reconexión: refetch en `SUBSCRIBED`, `online`, `visibilitychange`. Probá recargar a media ronda y modo avión.
2. [ ] Pausa: Presence; si el host no está y `playing` → banner "Pausada: esperando al anfitrión".
3. [ ] Fin del mazo: cuenta regresiva de 30 s visible.
4. [ ] Rival automático: botón "Jugar con el Cipitío" cuando el host está solo (`start_round(room_id, true)`).
5. [ ] Voz del canto con `speechSynthesis` (es-ES) + sonido al ganar.
6. [ ] Animación al salir la carta, confeti al ganar.
7. [ ] Votar por otros proyectos (hasta 10).

**Si a las 7:10 algo está roto:** revertí al último commit que funcionaba y hacé push. Nunca demo roto.

---

## Pruebas manuales (repetir antes del submit)
| Caso | Esperado |
|---|---|
| Código `ZZZZ` | "No encontramos esa sala" |
| Mismo apodo en la misma sala | "Ese apodo ya está" |
| Recargar a media ronda | Mismo cartón, mismas cartas cantadas, marcas intactas |
| Cantar sin línea | Aviso + botón bloqueado 2 cartas |
| Dos cantan a la vez con línea | Gana uno solo |
| Entrar con la ronda empezada | "Esperá la siguiente ronda" |
| Desde la consola: `supabase.from('rooms').update({status:'finished'})` | Sin efecto (RLS) |

## Demo de 3 min (si quedás en el top 3)
1. Proyector con la laptop (anfitrión) → crear sala → código grande en pantalla.
2. Invitar al público/jueces a unirse desde su celular.
3. Iniciar, dejar correr cartas con voz, alguien canta.
4. Remate: mostrar que intentar declararse ganador desde la consola falla (RLS + RPC).
