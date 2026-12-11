export type Card = { id: number; name: string; chant: string; emoji: string }

export const CARDS: Card[] = [
  { id: 1, name: 'Pupusa', chant: 'La que se infla en el comal', emoji: '🫓' },
  { id: 2, name: 'Curtido', chant: 'El que nunca la deja sola', emoji: '🥬' },
  { id: 3, name: 'Atol de elote', chant: 'Calientito y del maizal', emoji: '🌽' },
  { id: 4, name: 'Minuta', chant: 'El hielo que le gana al calor', emoji: '🍧' },
  { id: 5, name: 'Semita', chant: 'La dulce de la tarde', emoji: '🥐' },
  { id: 6, name: 'Horchata', chant: 'La que refresca con morro', emoji: '🥛' },
  { id: 7, name: 'Cipitío', chant: 'El de los pies al revés', emoji: '👦' },
  { id: 8, name: 'Siguanaba', chant: 'Bonita de espaldas, susto de frente', emoji: '👻' },
  { id: 9, name: 'Cadejo', chant: 'El que te sigue de noche', emoji: '🐕' },
  { id: 10, name: 'Carreta chillona', chant: 'La que rechina sin bueyes', emoji: '🛒' },
  { id: 11, name: 'Torogoz', chant: 'El de la cola de péndulo', emoji: '🐦' },
  { id: 12, name: 'Maquilishuat', chant: 'El que pinta de rosado', emoji: '🌸' },
  { id: 13, name: 'Flor de izote', chant: 'Blanca y también se come', emoji: '🌼' },
  { id: 14, name: 'Volcán de Izalco', chant: 'El Faro del Pacífico', emoji: '🌋' },
  { id: 15, name: 'Tazumal', chant: 'La pirámide de Chalchuapa', emoji: '🛕' },
  { id: 16, name: 'Lago de Coatepeque', chant: 'Azul dentro de una caldera', emoji: '🏞️' },
  { id: 17, name: 'El Salvador del Mundo', chant: 'El que mira la capital', emoji: '🗿' },
  { id: 18, name: 'Puerta del Diablo', chant: 'Las peñas de Panchimalco', emoji: '⛰️' },
  { id: 19, name: 'Piscucha', chant: 'La que pide viento', emoji: '🪁' },
  { id: 20, name: 'Capirucho', chant: 'El que se ensarta con maña', emoji: '🪀' },
  { id: 21, name: 'Trompo', chant: 'El que baila en una punta', emoji: '🌀' },
  { id: 22, name: 'Hamaca', chant: 'La de la siesta', emoji: '😴' },
  { id: 23, name: 'Comal', chant: 'El que aguanta el calor', emoji: '🍳' },
  { id: 24, name: 'Añil', chant: 'El azul de la tierra', emoji: '🔵' },
]

export const cardById = (id: number) => CARDS[id - 1]
