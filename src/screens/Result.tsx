import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'
import BoardGrid from '../components/BoardGrid'
import type { Board, Player, Room } from '../lib/types'

type Props = { room: Room; players: Player[]; boards: Board[]; me?: Player; isHost: boolean; onLeave: () => void }

export default function Result({ room, players, boards, me, isHost, onLeave }: Props) {
  const [error, setError] = useState('')
  const winner = players.find((p) => p.id === room.winner_player_id)
  const winnerBoard = boards.find((b) => b.player_id === room.winner_player_id)

  const again = async () => {
    setError('')
    const { error } = await supabase.rpc('start_round', { p_room_id: room.id, p_with_bot: false })
    if (error) setError(errorMessage(error.message))
  }

  return (
    <main className="screen">
      {winner ? (
        <>
          <h1 className="title">{winner.id === me?.id ? '🎉 ¡Ganaste!' : `🏆 ¡Ganó ${winner.nickname}!`}</h1>
          <p className="tagline">¡Lotería!</p>
          {winnerBoard && <BoardGrid cards={winnerBoard.cards} highlight={room.winning_line} />}
        </>
      ) : (
        <>
          <h1 className="title">Se acabó el mazo</h1>
          <p className="tagline">Nadie cantó a tiempo. La ronda termina sin ganador.</p>
        </>
      )}

      {isHost ? (
        <button className="btn primary" onClick={again}>Otra ronda</button>
      ) : (
        <p className="tagline">Esperando a que el anfitrión inicie otra ronda…</p>
      )}
      {error && <p className="error">{error}</p>}
      <button className="link" onClick={onLeave}>Salir</button>
    </main>
  )
}
