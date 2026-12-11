import { cardById } from '../data/cards'
import CardArt from './CardArt'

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
        const cls = ['cell', marks.includes(id) && 'marked', highlight?.includes(i) && 'win'].filter(Boolean).join(' ')
        return (
          <button key={id} className={cls} disabled={!onToggle} aria-pressed={marks.includes(id)} onClick={() => onToggle?.(id)}>
            <CardArt id={id} className="cell-art" />
            <span className="cell-name">{cardById(id).name}</span>
          </button>
        )
      })}
    </div>
  )
}
