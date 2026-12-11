import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'
import BoardGrid from '../components/BoardGrid'
import Brand from '../components/Brand'
import { GuillocheBand, Rosette } from '../components/Guilloche'

type Props = { initialCode: string; notice: string; onEntered: (roomId: string, code: string) => void }

const SAMPLE = [1, 7, 11, 14, 3, 12, 19, 23, 24]
const STEPS = [
  ['Creá una sala', 'o entrá con el código de 4 letras.'],
  ['Recibí tu cartón', 'nueve cartas, 3 por 3.'],
  ['Marcá lo que salga', 'cada 4 segundos canta una carta nueva.'],
  ['Cantá ¡Lotería!', 'con 3 en línea: fila, columna o diagonal.'],
]

export default function Home({ initialCode, notice, onEntered }: Props) {
  const [nick, setNick] = useState(() => localStorage.getItem('nick') ?? '')
  const [code, setCode] = useState(initialCode)
  const [error, setError] = useState(notice)
  const [busy, setBusy] = useState(false)

  const fail = (msg: string) => {
    setError(errorMessage(msg))
    setBusy(false)
  }

  const run = async (create: boolean) => {
    setError('')
    if (!nick.trim()) return setError(errorMessage('BAD_NICKNAME'))
    if (!create && code.length !== 4) return setError(errorMessage('ROOM_NOT_FOUND'))
    setBusy(true)
    localStorage.setItem('nick', nick.trim())
    let roomCode = code
    if (create) {
      const r = await supabase.rpc('create_room', { p_nickname: nick })
      if (r.error) return fail(r.error.message)
      roomCode = r.data as string
    }
    const j = await supabase.rpc('join_room', { p_code: roomCode, p_nickname: nick })
    if (j.error) return fail(j.error.message)
    onEntered(j.data as string, roomCode)
  }

  return (
    <div className="page">
      <Brand />
      <main className="home">
        <section className="hero">
          <Rosette className="hero-rosette" />
          <h1 className="wordmark">
            <span>Lotería</span>
            <span className="pink">Guanaca</span>
          </h1>
          <p className="lede">La de siempre, con cartas bien salvadoreñas. Cada quien en su celular, todos cantando al mismo tiempo.</p>
          <div className="ticket-wrap tilt">
            <div className="ticket sample" style={{ ['--cut' as string]: '88%' }}>
              <GuillocheBand className="guil" />
              <div className="ticket-head">
                <span>Cartón de muestra</span>
                <span className="serial">Nº 0024</span>
              </div>
              <BoardGrid cards={SAMPLE} marks={[11, 12]} />
              <GuillocheBand className="guil" />
            </div>
          </div>
        </section>

        <section className="entry">
          <div className="ticket-wrap">
            <div className="ticket entry-ticket" style={{ ['--cut' as string]: '52%' }}>
              <GuillocheBand className="guil" />
              <form
                className="entry-body"
                onSubmit={(e) => {
                  e.preventDefault()
                  run(false)
                }}
              >
                <label className="field">
                  <span>Tu apodo</span>
                  <input value={nick} maxLength={20} placeholder="Ej: Chucho" autoComplete="nickname" onChange={(e) => setNick(e.target.value)} />
                </label>
                <button type="button" className="btn solid" disabled={busy} onClick={() => run(true)}>
                  Crear sala
                </button>
                <div className="perf-gap" aria-hidden="true" />
                <label className="field">
                  <span>Código de sala</span>
                  <div className="join-row">
                    <input
                      className="code-input"
                      value={code}
                      maxLength={4}
                      placeholder="ABCD"
                      autoCapitalize="characters"
                      autoComplete="off"
                      onChange={(e) => setCode(e.target.value.toUpperCase())}
                    />
                    <button type="submit" className="btn line" disabled={busy}>
                      Unirme
                    </button>
                  </div>
                </label>
                {error && <p className="error" role="alert">{error}</p>}
              </form>
              <GuillocheBand className="guil" />
            </div>
          </div>

          <ol className="steps">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="step-n">{i + 1}</span>
                <span>
                  <b>{title}</b> {text}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  )
}
