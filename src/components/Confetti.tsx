import { useMemo } from 'react'

const COLORS = ['#FFB703', '#FF7AA8', '#FFE7A3', '#1546C0', '#7DD3FC']

const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453
  return x - Math.floor(x)
}

export default function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: rnd(i, 1) * 100,
        delay: rnd(i, 2) * 2.5,
        dur: 3 + rnd(i, 3) * 3,
        size: 6 + rnd(i, 4) * 8,
        color: COLORS[i % COLORS.length],
        rot: rnd(i, 5) * 360,
      })),
    [],
  )
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.45,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            transform: `rotate(${p.rot}deg)`,
          }}
        />
      ))}
    </div>
  )
}
