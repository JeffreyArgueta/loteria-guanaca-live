import { useEffect, useState } from 'react'
import { useSession } from './hooks/useSession'
import { supabase } from './lib/supabase'
import { errorMessage } from './lib/errors'
import Home from './screens/Home'
import RoomView from './screens/RoomView'

const readCode = () => (new URLSearchParams(location.search).get('sala') ?? '').toUpperCase().slice(0, 4)

export default function App() {
  const { userId, error } = useSession()
  const [code, setCode] = useState(readCode)
  const [roomId, setRoomId] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const [resolving, setResolving] = useState(!!code)

  useEffect(() => {
    if (!userId || !code || roomId || !resolving) return
    supabase
      .rpc('join_room', { p_code: code, p_nickname: localStorage.getItem('nick') ?? '' })
      .then(({ data, error }) => {
        if (error) setNotice(error.message === 'BAD_NICKNAME' ? '' : errorMessage(error.message))
        else setRoomId(data as string)
        setResolving(false)
      })
  }, [userId, code, roomId, resolving])

  const entered = (id: string, roomCode: string) => {
    history.replaceState(null, '', `?sala=${roomCode}`)
    setCode(roomCode)
    setRoomId(id)
  }

  const leave = () => {
    history.replaceState(null, '', location.pathname)
    setRoomId(null)
    setCode('')
    setNotice('')
  }

  if (error) return <main className="screen"><p className="error">No pudimos iniciar sesión: {error}</p></main>
  if (!userId || resolving) return <main className="screen"><p className="tagline">Cargando…</p></main>
  if (roomId) return <RoomView roomId={roomId} userId={userId} onLeave={leave} />
  return <Home initialCode={code} notice={notice} onEntered={entered} />
}
