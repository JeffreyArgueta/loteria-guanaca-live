import { cardById } from '../data/cards'

type Props = {
  cards: number[]
  marks?: number[]
  highlight?: number[] | null
  onToggle?: (cardId: number) => void
}

export default function BoardGrid({ cards, marks = [], highlight, onToggle }: Props) {
  return (
    <div className="board">
      {cards.map((id, i) => {
        const card = cardById(id)
        const cls = ['tile', marks.includes(id) && 'marked', highlight?.includes(i) && 'win'].filter(Boolean).join(' ')
        return (
          <button key={id} className={cls} disabled={!onToggle} onClick={() => onToggle?.(id)}>
            <span className="tile-emoji">{card.emoji}</span>
            <span className="tile-name">{card.name}</span>
          </button>
        )
      })}
    </div>
  )
}
