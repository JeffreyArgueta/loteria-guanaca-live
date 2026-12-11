import { useRoom } from '../hooks/useRoom'
import Lobby from './Lobby'
import Game from './Game'
import Result from './Result'

type Props = { roomId: string; userId: string; onLeave: () => void }

export default function RoomView({ roomId, userId, onLeave }: Props) {
  const { room, players, called, boards, me, myBoard, isHost, hostOffline, reload } = useRoom(roomId, userId)

  if (!room || !players || !called || !boards) return <main className="screen"><p className="waiting">Cargando sala…</p></main>
  if (room.status === 'waiting') return <Lobby room={room} players={players} isHost={isHost} onLeave={onLeave} />
  if (room.status === 'finished') {
    return <Result room={room} players={players} boards={boards} me={me} isHost={isHost} onLeave={onLeave} />
  }
  return <Game key={room.round} room={room} called={called} me={me} myBoard={myBoard} isHost={isHost} paused={hostOffline} reload={reload} />
}
