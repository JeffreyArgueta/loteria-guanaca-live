export type Room = {
  id: string
  code: string
  host_id: string
  status: 'waiting' | 'playing' | 'finished'
  round: number
  draw_index: number
  last_draw_at: string | null
  winner_player_id: string | null
  winning_line: number[] | null
}

export type Player = {
  id: string
  room_id: string
  user_id: string | null
  nickname: string
  is_bot: boolean
  blocked_until_draw: number
}

export type Board = { room_id: string; round: number; player_id: string; cards: number[] }

export type CalledCard = { round: number; position: number; card_id: number }
