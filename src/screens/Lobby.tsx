import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'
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
    <main className="screen">
      <p className="tagline">Código de la sala</p>
      <div className="room-code">{room.code}</div>
      <button className="btn" onClick={copy}>
        {copied ? '¡Copiado!' : 'Copiar enlace'}
      </button>

      <p className="tagline">Pasales el código o el enlace a tus amigos para que entren desde su celular.</p>

      <h2 className="section">Jugadores ({players.length}/10)</h2>
      <ul className="players">
        {players.map((p) => (
          <li key={p.id}>
            {p.nickname}
            {p.user_id === room.host_id && <span className="badge">anfitrión</span>}
            {p.is_bot && <span className="badge">bot</span>}
          </li>
        ))}
      </ul>

      {isHost ? (
        <>
          <button className="btn primary" onClick={() => start(false)}>
            Iniciar ronda
          </button>
          {players.length === 1 && (
            <button className="btn" onClick={() => start(true)}>
              Jugar solo con el Cipitío
            </button>
          )}
        </>
      ) : (
        <p className="tagline">Esperando a que el anfitrión inicie la ronda…</p>
      )}
      {error && <p className="error">{error}</p>}
      <button className="link" onClick={onLeave}>
        Salir
      </button>
    </main>
  )
}
