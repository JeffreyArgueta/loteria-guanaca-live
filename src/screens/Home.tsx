import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'

type Props = { initialCode: string; notice: string; onEntered: (roomId: string, code: string) => void }

export default function Home({ initialCode, notice, onEntered }: Props) {
  const [nick, setNick] = useState(() => localStorage.getItem('nick') ?? '')
  const [code, setCode] = useState(initialCode)
  const [error, setError] = useState(notice)
  const [busy, setBusy] = useState(false)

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

  const fail = (msg: string) => {
    setError(errorMessage(msg))
    setBusy(false)
  }

  return (
    <main className="screen">
      <h1 className="title">🎴 Lotería Guanaca</h1>
      <p className="tagline">La lotería de siempre, con cartas bien salvadoreñas, en vivo desde el celular.</p>

      <ol className="howto">
        <li>Creá una sala o unite con el código de 4 letras.</li>
        <li>Cada quien recibe un cartón de 9 cartas.</li>
        <li>Cada 4 segundos sale una carta. Si la tenés, <b>tocala</b> para marcarla.</li>
        <li>Con <b>3 en línea</b> (fila, columna o diagonal), presioná <b>¡LOTERÍA!</b> antes que los demás.</li>
      </ol>

      <label className="field">
        Tu apodo
        <input value={nick} maxLength={20} placeholder="Ej: Chucho" onChange={(e) => setNick(e.target.value)} />
      </label>

      <button className="btn primary" disabled={busy} onClick={() => run(true)}>
        Crear sala
      </button>

      <div className="divider">o unite con un código</div>

      <div className="row">
        <input
          className="code-input"
          value={code}
          maxLength={4}
          placeholder="ABCD"
          autoCapitalize="characters"
          autoComplete="off"
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />
        <button className="btn" disabled={busy} onClick={() => run(false)}>
          Unirme
        </button>
      </div>

      {error && <p className="error">{error}</p>}
    </main>
  )
}
