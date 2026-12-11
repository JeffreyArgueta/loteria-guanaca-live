import { useId } from 'react'

export function GuillocheBand({ height = 14, className }: { height?: number; className?: string }) {
  const id = useId()
  return (
    <svg className={className} width="100%" height={height} aria-hidden="true">
      <defs>
        <pattern id={id} width="28" height={height} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.9">
            <path d={`M0 ${height / 2}Q7 -2 14 ${height / 2}T28 ${height / 2}`} />
            <path d={`M0 ${height / 2}Q7 ${height + 2} 14 ${height / 2}T28 ${height / 2}`} />
            <path d={`M0 ${height / 2}Q3.500 ${height / 2 - 4} 7 ${height / 2}T14 ${height / 2}T21 ${height / 2}T28 ${height / 2}`} opacity=".6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  )
}

const rosettePath = (R: number, r: number, d: number, turns: number, steps: number) => {
  const pts: string[] = []
  const total = Math.PI * 2 * turns
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * total
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t)
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t)
    pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join('')
}

const LAYERS = [rosettePath(100, 17, 70, 17, 1800), rosettePath(100, 23, 55, 23, 2200), rosettePath(100, 13, 38, 13, 1300)]

export function Rosette({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-160 -160 320 320" aria-hidden="true" fill="none" strokeWidth="0.35">
      <path d={LAYERS[0]} stroke="currentColor" opacity=".9" />
      <path d={LAYERS[1]} stroke="currentColor" opacity=".55" />
      <path d={LAYERS[2]} stroke="currentColor" opacity=".8" />
      <circle r="6" fill="currentColor" />
    </svg>
  )
}
