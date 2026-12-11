import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { errorMessage } from '../lib/errors'
import BoardGrid from '../components/BoardGrid'
import Brand from '../components/Brand'
import Confetti from '../components/Confetti'
import { GuillocheBand, Rosette } from '../components/Guilloche'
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
    <div className="page result-page">
      <Brand right={`Sala ${room.code} · Ronda ${room.round}`} />
      {winner && <Confetti />}
      <main className="result">
        <Rosette className="result-rosette" />
        <div className="ticket-wrap">
          <div className="ticket winner" style={{ ['--cut' as string]: '100%' }}>
            <GuillocheBand className="guil" />
            <div className="winner-body">
              {winner ? (
                <>
                  <p className="micro">{winner.id === me?.id ? 'Billete premiado · es tuyo' : 'Billete premiado'}</p>
                  <h1 className="shout">¡Lotería!</h1>
                  <p className="winner-name">
                    {winner.id === me?.id ? 'Ganaste vos' : <>Ganó <b>{winner.nickname}</b></>}
                  </p>
                  {winnerBoard && <BoardGrid cards={winnerBoard.cards} highlight={room.winning_line} />}
                </>
              ) : (
                <>
                  <p className="micro">Se acabó el mazo</p>
                  <h1 className="shout quiet">Sin ganador</h1>
                  <p className="winner-name">Nadie cantó a tiempo.</p>
                </>
              )}
            </div>
            <GuillocheBand className="guil" />
          </div>
        </div>

        <div className="actions">
          {isHost ? (
            <button className="tear" onClick={again}>Otra ronda</button>
          ) : (
            <p className="waiting"><span className="pulse" aria-hidden="true" /> Esperando que el anfitrión inicie otra ronda</p>
          )}
          {error && <p className="error" role="alert">{error}</p>}
          <button className="link" onClick={onLeave}>Salir de la sala</button>
        </div>
      </main>
    </div>
  )
}
