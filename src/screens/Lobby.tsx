import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'
import Brand from '../components/Brand'
import { GuillocheBand } from '../components/Guilloche'
import type { Player, Room } from '../lib/types'

type Props = { room: Room; players: Player[]; isHost: boolean; onLeave: () => void }

export default function Lobby({ room, players, isHost, onLeave }: Props) {
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const link = `${location.origin}/?sala=${room.code}`

  const copy = async () => {
    await navigator.clipboard?.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const start = async (withBot: boolean) => {
    setError('')
    const { error } = await supabase.rpc('start_round', { p_room_id: room.id, p_with_bot: withBot })
    if (error) setError(errorMessage(error.message))
  }

  return (
    <div className="page">
      <Brand right={`Sala ${room.code}`} />
      <main className="lobby">
        <div className="ticket-wrap">
          <div className="ticket room-ticket" style={{ ['--cut' as string]: '62%' }}>
            <GuillocheBand className="guil" />
            <div className="room-main">
              <p className="micro">Billete de sala · pasá este código</p>
              <div className="room-code" aria-label={`Código de sala ${room.code.split('').join(' ')}`}>
                {room.code.split('').map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </div>
            </div>
            <div className="room-stub">
              <button className="btn line ink" onClick={copy}>
                {copied ? '¡Enlace copiado!' : 'Copiar enlace'}
              </button>
              <p className="micro">Mandalo por WhatsApp y entran directo.</p>
            </div>
            <GuillocheBand className="guil" />
          </div>
        </div>

        <section className="roster">
          <h2 className="h-section">
            Jugadores <span className="count">{players.length}/10</span>
          </h2>
          <ul className="players">
            {players.map((p, i) => (
              <li key={p.id}>
                <span className="serial">{String(i + 1).padStart(2, '0')}</span>
                <span className="who">{p.nickname}</span>
                {p.user_id === room.host_id && <span className="badge">anfitrión</span>}
                {p.is_bot && <span className="badge alt">bot</span>}
              </li>
            ))}
          </ul>

          {isHost ? (
            <div className="actions">
              <button className="tear" onClick={() => start(false)}>
                Iniciar ronda
              </button>
              {players.length === 1 && (
                <button className="btn line" onClick={() => start(true)}>
                  Jugar solo contra el Cipitío
                </button>
              )}
            </div>
          ) : (
            <p className="waiting">
              <span className="pulse" aria-hidden="true" /> Esperando a que el anfitrión inicie la ronda
            </p>
          )}
          {error && <p className="error" role="alert">{error}</p>}
          <button className="link" onClick={onLeave}>
            Salir de la sala
          </button>
        </section>
      </main>
    </div>
  )
}
