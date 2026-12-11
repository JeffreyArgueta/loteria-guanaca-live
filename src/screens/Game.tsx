import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'
import { cardById } from '../data/cards'
import BoardGrid from '../components/BoardGrid'
import type { Board, Player, Room } from '../lib/types'

type Props = {
  room: Room
  called: number[]
  me?: Player
  myBoard?: Board
  isHost: boolean
  paused: boolean
  reload: () => void
}

const CLAIM_MESSAGES: Record<string, string> = {
  invalid: '¡Esa no es línea! Esperá 2 cartas para volver a cantar.',
  cooldown: 'Todavía no podés cantar, esperá unas cartas.',
  too_late: 'Llegaste tarde, la ronda ya terminó.',
  no_board: 'Entraste con la ronda empezada. Esperá la siguiente.',
}

export default function Game({ room, called, me, myBoard, isHost, paused, reload }: Props) {
  const marksKey = `marks:${room.id}:${room.round}`
  const [marks, setMarks] = useState<number[]>(() => JSON.parse(localStorage.getItem(marksKey) ?? '[]'))
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if (!isHost) return
    const draw = () => void supabase.rpc('draw_card', { p_room_id: room.id }).then(() => {})
    draw()
    const timer = setInterval(draw, 4000)
    return () => clearInterval(timer)
  }, [isHost, room.id])

  const toggle = (id: number) => {
    const next = marks.includes(id) ? marks.filter((m) => m !== id) : [...marks, id]
    setMarks(next)
    localStorage.setItem(marksKey, JSON.stringify(next))
  }

  const claim = async () => {
    setMsg('')
    const { data, error } = await supabase.rpc('claim_loteria', { p_room_id: room.id })
    if (error) setMsg(errorMessage(error.message))
    else setMsg(CLAIM_MESSAGES[data.result] ?? '')
    reload()
  }

  const wait = Math.max(0, (me?.blocked_until_draw ?? 0) - room.draw_index)
  const lastId = called[called.length - 1]
  const current = lastId ? cardById(lastId) : null

  return (
    <main className="screen">
      {paused && <p className="error">⏸️ Pausada: esperando que vuelva el anfitrión…</p>}
      <div className="current">
        {current ? (
          <>
            <div className="current-emoji">{current.emoji}</div>
            <div className="current-name">{current.name}</div>
            <div className="current-chant">“{current.chant}”</div>
          </>
        ) : (
          <div className="current-name">Preparando la primera carta…</div>
        )}
        <div className="bar" key={called.length} />
      </div>
      <p className="tagline">Carta {called.length} de 24 · Si salió una carta que tenés, tocala en tu cartón</p>

      {myBoard ? (
        <>
          <h2 className="section">Tu cartón</h2>
          <BoardGrid cards={myBoard.cards} marks={marks} onToggle={toggle} />
          <p className="hint">Ganás con <b>3 marcadas en línea</b>: una fila, una columna o una diagonal. Solo cuentan cartas que ya salieron.</p>
          <button className="btn primary big" disabled={wait > 0} onClick={claim}>
            {wait > 0 ? `Esperá ${wait} carta${wait > 1 ? 's' : ''}` : '¡LOTERÍA!'}
          </button>
        </>
      ) : (
        <p className="tagline">Entraste con la ronda empezada. Esperá la siguiente.</p>
      )}
      {msg && <p className="error">{msg}</p>}

      {called.length > 1 && (
        <>
          <h2 className="section">Ya salieron</h2>
          <div className="history">
            {called.slice(0, -1).reverse().map((id) => (
              <span key={id} className="chip">{cardById(id).emoji} {cardById(id).name}</span>
            ))}
          </div>
        </>
      )}
    </main>
  )
}
