import type { ReactNode } from 'react'
import { cardById } from '../data/cards'

const I = '#14105C'
const Y = '#FFB703'
const P = '#FF5C8A'
const B = '#1546C0'
const G = '#1FA35B'
const W = '#FFFFFF'
const O = '#F2620F'
const N = '#8B4A1F'
const C = '#FFF1C9'
const SW = 2.5

const ART: Record<number, ReactNode> = {
  1: (
    <>
      <ellipse cx="32" cy="55" rx="22" ry="4.5" fill={I} opacity=".16" />
      <circle cx="32" cy="34" r="21" fill="#F6C96B" />
      <circle cx="24" cy="29" r="2.6" fill={N} />
      <circle cx="39" cy="27" r="2.2" fill={N} />
      <circle cx="41" cy="39" r="2.8" fill={N} />
      <circle cx="26" cy="41" r="2.2" fill={N} />
      <circle cx="33" cy="34" r="1.8" fill={N} />
      <path d="M24 6c-3 3 3 5 0 8M34 4c-3 3 3 5 0 8M44 6c-3 3 3 5 0 8" fill="none" />
    </>
  ),
  2: (
    <>
      <path d="M12 38c0-13 8-22 20-22s20 9 20 22z" fill={G} />
      <path d="M22 36c2-8 6-12 10-12M34 36c0-6 4-10 8-12" fill="none" strokeWidth="1.8" />
      <rect x="24" y="22" width="4" height="9" rx="2" fill={P} transform="rotate(-28 26 26)" />
      <rect x="38" y="24" width="4" height="9" rx="2" fill={O} transform="rotate(30 40 28)" />
      <path d="M6 38h52c0 12-10 20-26 20S6 50 6 38z" fill={B} />
      <path d="M14 46h36" fill="none" stroke={W} strokeWidth="2" />
    </>
  ),
  3: (
    <>
      <path d="M16 12c-3 3 3 5 0 8M24 10c-3 3 3 5 0 8" fill="none" />
      <path d="M8 26h30v18a10 10 0 0 1-10 10H18A10 10 0 0 1 8 44z" fill={W} />
      <path d="M8 34h30" fill="none" stroke={B} strokeWidth="5" />
      <path d="M38 30h4a6 6 0 0 1 0 14h-4" fill="none" />
      <g transform="rotate(28 48 40)">
        <path d="M42 30c-4 8-4 18 0 26 4 2 8 2 12 0 4-8 4-18 0-26z" fill={Y} />
        <path d="M44 38h8M44 44h8M44 50h8M48 30v26" fill="none" strokeWidth="1.5" />
        <path d="M40 58c2-10 4-14 8-18-4 2-8 4-12 10z" fill={G} />
        <path d="M58 58c-2-10-4-14-8-18 4 2 8 4 12 10z" fill={G} />
      </g>
    </>
  ),
  4: (
    <>
      <path d="M18 32h28L32 59z" fill="#E7B773" />
      <path d="M24 38l8 16M32 34l0 20M40 38l-8 16" fill="none" strokeWidth="1.5" />
      <path d="M10 34c0-14 10-24 22-24s22 10 22 24z" fill={P} />
      <path d="M20 28c0-6 4-10 8-10" fill="none" stroke={W} strokeWidth="2.5" />
      <path d="M42 34v6a3 3 0 0 0 6 0v-6" fill={P} />
    </>
  ),
  5: (
    <>
      <rect x="6" y="18" width="52" height="30" rx="9" fill="#E8A94E" />
      <path d="M12 18l16 30M24 18l16 30M36 18l16 30M52 18L38 48M40 18L26 48M28 18L14 48" fill="none" stroke={P} strokeWidth="3" />
      <rect x="6" y="18" width="52" height="30" rx="9" fill="none" />
      <circle cx="18" cy="12" r="1.6" fill={I} stroke="none" />
      <circle cx="32" cy="9" r="1.6" fill={I} stroke="none" />
      <circle cx="46" cy="12" r="1.6" fill={I} stroke="none" />
      <ellipse cx="32" cy="55" rx="22" ry="3.5" fill={I} opacity=".16" stroke="none" />
    </>
  ),
  6: (
    <>
      <path d="M17 12h30l-4 42a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4z" fill={W} />
      <path d="M19 22h26l-2.4 30a2 2 0 0 1-2 2H23.400a2 2 0 0 1-2-2z" fill="#F1DDB1" stroke="none" />
      <circle cx="28" cy="32" r="1.5" fill={N} stroke="none" />
      <circle cx="36" cy="38" r="1.5" fill={N} stroke="none" />
      <circle cx="31" cy="46" r="1.5" fill={N} stroke="none" />
      <path d="M40 4L33 30" fill="none" stroke={P} strokeWidth="5" />
      <path d="M19 22h26" fill="none" />
    </>
  ),
  7: (
    <>
      <circle cx="32" cy="40" r="12" fill="#F2B38C" />
      <path d="M20 52a12 8 0 0 0 24 0v-3H20z" fill={B} />
      <ellipse cx="32" cy="30" rx="25" ry="5.5" fill="#D8A24A" />
      <path d="M17 30c0-15 6-23 15-23s15 8 15 23z" fill="#D8A24A" />
      <path d="M17 26h30" fill="none" stroke={I} strokeWidth="3" />
      <circle cx="27.500" cy="40" r="1.8" fill={I} stroke="none" />
      <circle cx="36.500" cy="40" r="1.8" fill={I} stroke="none" />
      <path d="M28 46c2 2 6 2 8 0" fill="none" strokeWidth="2" />
    </>
  ),
  8: (
    <>
      <path d="M32 5C17 5 11 16 11 31c0 11 3 21 6 27h30c3-6 6-16 6-27C53 16 47 5 32 5z" fill={I} />
      <ellipse cx="32" cy="29" rx="9.500" ry="12.500" fill="#FFE9D6" />
      <path d="M26 28h4M34 28h4" fill="none" strokeWidth="2" />
      <path d="M28.500 37c2 1.600 5 1.600 7 0" fill="none" stroke={P} strokeWidth="2.500" />
      <path d="M15 40c2 8 3 14 5 18M49 40c-2 8-3 14-5 18" fill="none" stroke="#5B54C4" strokeWidth="1.500" />
      <path d="M20 58l4-8h16l4 8z" fill={W} />
    </>
  ),
  9: (
    <>
      <path d="M14 14l6 14-10 6C8 24 10 16 14 14zM50 14l-6 14 10 6c2-10 0-18-4-20z" fill={I} />
      <ellipse cx="32" cy="34" rx="17" ry="19" fill={I} />
      <circle cx="25" cy="30" r="4.500" fill={Y} stroke="none" />
      <circle cx="39" cy="30" r="4.500" fill={Y} stroke="none" />
      <circle cx="25" cy="30" r="1.600" fill={I} stroke="none" />
      <circle cx="39" cy="30" r="1.600" fill={I} stroke="none" />
      <ellipse cx="32" cy="44" rx="9" ry="7" fill="#3B35A0" />
      <ellipse cx="32" cy="41" rx="3.500" ry="2.500" fill={P} stroke="none" />
      <path d="M27 49c3 3 7 3 10 0" fill="none" stroke={W} strokeWidth="2" />
    </>
  ),
  10: (
    <>
      <rect x="22" y="14" width="34" height="10" rx="3" fill={N} />
      <path d="M22 18L4 30" fill="none" strokeWidth="3" />
      <circle cx="26" cy="42" r="15" fill="#C98B4F" />
      <circle cx="26" cy="42" r="15" fill="none" strokeWidth="4" />
      <path d="M26 27v30M11 42h30M15.400 31.400l21.200 21.200M36.600 31.400L15.400 52.600" fill="none" strokeWidth="2" />
      <circle cx="26" cy="42" r="3.500" fill={Y} />
      <path d="M40 24v8" fill="none" strokeWidth="3" />
    </>
  ),
  11: (
    <>
      <path d="M6 54h52" fill="none" stroke={N} strokeWidth="3" />
      <path d="M26 34C20 42 14 50 12 58" fill="none" strokeWidth="2" />
      <ellipse cx="11" cy="58" rx="3" ry="4.500" fill={B} transform="rotate(22 11 58)" />
      <ellipse cx="34" cy="30" rx="16" ry="10" fill={G} transform="rotate(-24 34 30)" />
      <ellipse cx="38" cy="36" rx="8" ry="5" fill={C} transform="rotate(-24 38 36)" stroke="none" />
      <circle cx="47" cy="19" r="8" fill="#22C1B0" />
      <path d="M54 18l8 3-8 3z" fill={Y} />
      <circle cx="49" cy="17" r="1.800" fill={I} stroke="none" />
      <path d="M30 24l10-4" fill="none" stroke={N} strokeWidth="3" />
    </>
  ),
  12: (
    <>
      <path d="M32 36v22" fill="none" stroke={G} strokeWidth="3" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="32" cy="17" rx="9" ry="12.500" fill={P} transform={`rotate(${r} 32 30)`} />
      ))}
      <circle cx="32" cy="30" r="6" fill={Y} />
      <path d="M32 24v-3M27 28l-3-2M37 28l3-2" fill="none" strokeWidth="1.500" />
    </>
  ),
  13: (
    <>
      <path d="M32 60V30" fill="none" stroke={G} strokeWidth="4" />
      <path d="M32 58L8 44l14 6zM32 58L56 44l-14 6zM32 58L14 54l16 0zM32 58L50 54l-16 0z" fill={G} />
      {[[32, 12], [22, 20], [42, 20], [27, 28], [37, 28], [32, 22], [20, 30], [44, 30]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6.500" fill={W} />
          <circle cx={x} cy={y} r="2" fill={Y} stroke="none" />
        </g>
      ))}
    </>
  ),
  14: (
    <>
      <circle cx="49" cy="14" r="6" fill={Y} />
      <path d="M4 58L25 20h14l21 38z" fill="#7A4A2A" />
      <path d="M25 20h14l-2 5H27z" fill="#3A2415" />
      <path d="M32 26l-4 10 6 6-3 12" fill="none" stroke={O} strokeWidth="3" />
      <path d="M40 38l3 10" fill="none" stroke={Y} strokeWidth="2.500" />
      <circle cx="30" cy="12" r="5" fill={W} />
      <circle cx="37" cy="9" r="6" fill={W} />
      <circle cx="43" cy="13" r="4" fill={W} />
    </>
  ),
  15: (
    <>
      <rect x="4" y="46" width="56" height="10" fill="#D9B26F" />
      <rect x="10" y="36" width="44" height="10" fill="#D9B26F" />
      <rect x="16" y="26" width="32" height="10" fill="#D9B26F" />
      <rect x="22" y="16" width="20" height="10" fill="#D9B26F" />
      <rect x="27" y="8" width="10" height="8" fill="#C79A55" />
      <path d="M28 56V8M36 56V8" fill="none" strokeWidth="1.800" />
      <path d="M28 46h8M28 36h8M28 26h8M28 16h8" fill="none" strokeWidth="1.800" />
    </>
  ),
  16: (
    <>
      <circle cx="50" cy="14" r="6" fill={Y} />
      <path d="M0 44L14 24l10 12 8-12 10 14 10-8 12 14z" fill={G} />
      <rect x="2" y="42" width="60" height="18" rx="2" fill={B} />
      <path d="M8 49c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0M14 55c4-3 8-3 12 0s8 3 12 0" fill="none" stroke={W} strokeWidth="2" />
      <path d="M30 42l4-5 5 5z" fill="#0E7C43" />
    </>
  ),
  17: (
    <>
      <rect x="22" y="48" width="20" height="10" rx="1.500" fill="#C7C2E8" />
      <rect x="26" y="40" width="12" height="9" fill="#C7C2E8" />
      <circle cx="32" cy="34" r="10" fill={B} />
      <path d="M26 30c3-3 6-2 8 1s-1 5 0 8M30 38c-2 0-4-1-5-3" fill="none" stroke={G} strokeWidth="3" />
      <path d="M32 24c-3 0-3-3-3-5v-4h6v4c0 2 0 5-3 5z" fill={W} />
      <circle cx="32" cy="10" r="3.200" fill={W} />
      <path d="M29 17L22 8M35 17l7-9" fill="none" stroke={W} strokeWidth="3.500" />
      <path d="M29 17L22 8M35 17l7-9" fill="none" strokeWidth="1" />
    </>
  ),
  18: (
    <>
      <circle cx="32" cy="26" r="6" fill={Y} />
      <path d="M2 58L8 24l10-12 12 10-2 36z" fill="#A98463" />
      <path d="M36 58l-2-36 12-10 14 14 4 32z" fill="#8F6A4A" />
      <path d="M14 20l6 10-4 12M46 22l-5 10 5 12" fill="none" strokeWidth="1.800" />
      <path d="M10 44h10M44 40h12" fill="none" strokeWidth="1.800" />
    </>
  ),
  19: (
    <>
      <path d="M32 4l20 22-20 22L12 26z" fill={W} />
      <path d="M32 4l20 22H32z" fill={P} />
      <path d="M32 26h20L32 48z" fill={Y} />
      <path d="M32 26H12l20 22z" fill={B} />
      <path d="M12 26h40M32 4v44" fill="none" strokeWidth="2" />
      <path d="M32 48c-8 4 6 6-2 10M32 48c8 4-6 6 2 10" fill="none" strokeWidth="2" />
      <path d="M28 52l-5-2v5zM36 54l5-2v5z" fill={P} />
    </>
  ),
  20: (
    <>
      <path d="M33 38C48 42 54 34 50 31" fill="none" strokeWidth="2" />
      <circle cx="49" cy="22" r="9" fill={P} />
      <circle cx="49" cy="22" r="3" fill={C} />
      <path d="M30 24h6l-1 22h-4z" fill={N} />
      <path d="M31 24l1-14 1 14z" fill={N} />
      <ellipse cx="33" cy="52" rx="8" ry="6.500" fill="#C98B4F" />
      <path d="M26 52h14" fill="none" strokeWidth="2" />
    </>
  ),
  21: (
    <>
      <path d="M8 18c6-3 42-3 48 0" fill="none" strokeWidth="2" />
      <path d="M10 22h44c0 14-12 26-20 32h-4C22 48 10 36 10 22z" fill={B} />
      <path d="M12 30h40M17 38h30" fill="none" stroke={Y} strokeWidth="4" />
      <rect x="29" y="10" width="6" height="12" rx="2" fill={P} />
      <path d="M32 54v6" fill="none" strokeWidth="3" />
      <path d="M12 8c4-3 6-3 8 0M44 8c4-3 6-3 8 0" fill="none" strokeWidth="1.800" />
    </>
  ),
  22: (
    <>
      <path d="M6 58h52" fill="none" stroke={G} strokeWidth="4" />
      <rect x="6" y="14" width="5" height="44" rx="2" fill={N} />
      <rect x="53" y="14" width="5" height="44" rx="2" fill={N} />
      <path d="M11 20C20 56 44 56 53 20z" fill={P} />
      <path d="M17 30c6 14 24 14 30 0M23 22c3 12 15 12 18 0" fill="none" stroke={W} strokeWidth="2" />
      <path d="M11 20l9-3M53 20l-9-3" fill="none" strokeWidth="2" />
    </>
  ),
  23: (
    <>
      <path d="M14 54c4-8 8-8 10-18 2 6 6 6 4 12 4-4 8-8 6-16 6 6 10 10 8 18 4-2 6-6 6-10 4 6 4 10 0 14z" fill={O} />
      <path d="M24 54c2-5 5-6 8-6s6 1 8 6z" fill={Y} stroke="none" />
      <ellipse cx="32" cy="30" rx="27" ry="12" fill="#4B4B7A" />
      <ellipse cx="32" cy="28" rx="21" ry="8" fill="#6A6AA0" stroke="none" />
      <circle cx="26" cy="27" r="6.500" fill={Y} />
      <circle cx="40" cy="29" r="6.500" fill="#F6C96B" />
    </>
  ),
  24: (
    <>
      <path d="M32 58V20" fill="none" stroke={G} strokeWidth="3" />
      {[[26, 14, -35], [38, 14, 35], [24, 26, -35], [40, 26, 35], [26, 38, -35], [38, 38, 35]].map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="6" ry="9" fill="#2D4BB5" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <ellipse cx="32" cy="10" rx="4" ry="7" fill="#2D4BB5" />
      <path d="M10 58h44" fill="none" strokeWidth="3" />
      <circle cx="49" cy="51" r="6.500" fill="#1D2A8C" />
      <circle cx="46.500" cy="48.500" r="1.800" fill="#7B8CF0" stroke="none" />
    </>
  ),
}

export default function CardArt({ id, className }: { id: number; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-label={cardById(id).name}
      fill="none"
      stroke={I}
      strokeWidth={SW}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {ART[id]}
    </svg>
  )
}
