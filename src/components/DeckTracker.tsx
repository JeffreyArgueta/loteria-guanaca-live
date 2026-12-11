import { CARDS } from '../data/cards'
import CardArt from './CardArt'

export default function DeckTracker({ called }: { called: number[] }) {
  const current = called[called.length - 1]
  return (
    <ol className="deck" aria-label="Cartas del mazo">
      {CARDS.map((c) => {
        const out = called.includes(c.id)
        return (
          <li key={c.id} className={out ? (c.id === current ? 'slot out now' : 'slot out') : 'slot'} title={out ? c.name : undefined}>
            {out ? <CardArt id={c.id} /> : <span>{String(c.id).padStart(2, '0')}</span>}
          </li>
        )
      })}
    </ol>
  )
}
