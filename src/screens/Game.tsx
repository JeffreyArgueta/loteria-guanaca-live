import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'
import { cardById } from '../data/cards'
import BoardGrid from '../components/BoardGrid'
import Brand from '../components/Brand'
import CardArt from '../components/CardArt'
import DeckTracker from '../components/DeckTracker'
import FlapText from '../components/FlapText'
import { GuillocheBand } from '../components/Guilloche'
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

const pad = (n: number) => String(n).padStart(2, '0')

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
    <div className="page">
      <Brand right={`Sala ${room.code} · Ronda ${room.round}`} />
      {paused && (
        <p className="notice" role="status">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor" /></svg>
          Pausada: esperando que vuelva el anfitrión
        </p>
      )}
      <main className="game">
        <section className="called">
          <div className="ticket-wrap">
            <div className="ticket stub" style={{ ['--stock' as string]: 'var(--maiz)', ['--cut' as string]: '100%' }}>
              <GuillocheBand className="guil" />
              <div className="stub-body">
                <div className="stub-art" key={lastId ?? 0}>
                  {current ? <CardArt id={current.id} /> : <span className="wait-dots" aria-hidden="true">···</span>}
                </div>
                <div className="stub-info">
                  <p className="micro">
                    {current ? `Carta ${pad(called.length)} de 24` : 'Preparando la primera carta'}
                  </p>
                  {current ? (
                    <h2 className="called-name" key={current.id} aria-live="polite">
                      <FlapText text={current.name} />
                    </h2>
                  ) : (
                    <h2 className="called-name quiet">Ya casi…</h2>
                  )}
                  {current && <p className="chant">“{current.chant}”</p>}
                </div>
              </div>
              <div className="timer" key={called.length} aria-hidden="true">
                <i />
              </div>
              <GuillocheBand className="guil" />
            </div>
          </div>
        </section>

        <section className="deck-area">
          <DeckTracker called={called} />
        </section>

        <section className="mine">
          {myBoard ? (
            <>
              <div className="ticket-wrap">
                <div className="ticket carton" style={{ ['--cut' as string]: '100%' }}>
                  <GuillocheBand className="guil" />
                  <div className="ticket-head">
                    <span>Tu cartón · {me?.nickname}</span>
                    <span className="serial">Nº {room.code}-{pad(room.round)}</span>
                  </div>
                  <BoardGrid cards={myBoard.cards} marks={marks} onToggle={toggle} />
                  <p className="microprint" aria-hidden="true">
                    {'LOTERÍA GUANACA · LOTERÍA GUANACA · LOTERÍA GUANACA · LOTERÍA GUANACA · LOTERÍA GUANACA · '}
                  </p>
                  <GuillocheBand className="guil" />
                </div>
              </div>
              <p className="hint">
                Tocá las cartas que vayan saliendo. Ganás con <b>3 en línea</b>: fila, columna o diagonal.
              </p>
              <button className="tear" disabled={wait > 0} onClick={claim}>
                {wait > 0 ? `Esperá ${wait} carta${wait > 1 ? 's' : ''}` : '¡Lotería!'}
              </button>
            </>
          ) : (
            <p className="waiting">Entraste con la ronda empezada. Mirá cómo va y jugás en la siguiente.</p>
          )}
          {msg && <p className="error" role="alert">{msg}</p>}
        </section>
      </main>
    </div>
  )
}
