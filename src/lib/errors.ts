const MESSAGES: Record<string, string> = {
  ROOM_NOT_FOUND: 'No encontramos esa sala. Revisá el código e intentá de nuevo.',
  NICKNAME_TAKEN: 'Ese apodo ya está en la sala, elegí otro.',
  ROOM_FULL: 'La sala está llena (máximo 10 jugadores).',
  BAD_NICKNAME: 'Escribí un apodo de 1 a 20 caracteres.',
  NOT_HOST: 'Solo el anfitrión puede hacer eso.',
  BAD_STATE: 'La ronda ya está en marcha.',
}

export const errorMessage = (code?: string) =>
  (code && MESSAGES[code]) || 'Algo salió mal. Probá de nuevo.'
