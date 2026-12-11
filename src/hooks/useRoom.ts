import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Board, CalledCard, Player, Room } from '../lib/types'

type State = { room: Room; players: Player[]; called: number[]; boards: Board[] }

export function useRoom(roomId: string, userId: string) {
  const [state, setState] = useState<State | null>(null)
  const seq = useRef(0)

  const load = useCallback(async () => {
    const id = ++seq.current
    const { data: room } = await supabase.from('rooms').select('*').eq('id', roomId).maybeSingle()
    if (!room) return
    const [players, called, boards] = await Promise.all([
      supabase.from('players').select('*').eq('room_id', roomId).order('joined_at'),
      supabase.from('called_cards').select('*').eq('room_id', roomId).eq('round', room.round).order('position'),
      supabase.from('boards').select('*').eq('room_id', roomId).eq('round', room.round),
    ])
    if (id !== seq.current) return
    setState({
      room: room as Room,
      players: (players.data ?? []) as Player[],
      called: ((called.data ?? []) as CalledCard[]).map((c) => c.card_id),
      boards: (boards.data ?? []) as Board[],
    })
  }, [roomId])

  useEffect(() => {
    const onChange = () => load()
    const channel = supabase
      .channel(`room:${roomId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rooms', filter: `id=eq.${roomId}` }, onChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'players', filter: `room_id=eq.${roomId}` }, onChange)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'called_cards', filter: `room_id=eq.${roomId}` }, onChange)
      .subscribe((status) => status === 'SUBSCRIBED' && load())

    const onVisible = () => document.visibilityState === 'visible' && load()
    window.addEventListener('online', onChange)
    document.addEventListener('visibilitychange', onVisible)
    load()
    const poll = setInterval(load, 3000)

    return () => {
      clearInterval(poll)
      window.removeEventListener('online', onChange)
      document.removeEventListener('visibilitychange', onVisible)
      supabase.removeChannel(channel)
    }
  }, [roomId, load])

  const me = state?.players.find((p) => p.user_id === userId)
  const myBoard = state?.boards.find((b) => b.player_id === me?.id)

  return { ...state, me, myBoard, isHost: state?.room.host_id === userId, reload: load }
}
