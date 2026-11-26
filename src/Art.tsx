import type { ReactNode } from 'react'
import type { Category } from './types'

const TINT: Record<Category, string> = {
  swallow: 'var(--t-swallow)',
  beans: 'var(--t-beans)',
  grain: 'var(--t-grain)',
  tuber: 'var(--t-tuber)',
  fish: 'var(--t-fish)',
  special: 'var(--t-special)',
}
const SOUP = ['#d9531e', '#4c9a4f', '#f3ead2', '#8c4a26', '#e08a1e']
const RICE = ['#f6f1e4', '#e2672b', '#e9c45a']
const FISH = ['#9fb7c4', '#e0a56b', '#b8c9a3']
const BEANS = ['#a8532e', '#7a3b1f', '#c9772e']
const SAUCE = ['#d9531e', '#c23b22', '#e08a1e']

function pick(a: string[], seed: string) {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  return a[h % a.length]
}

function Bowl() {
  return (
    <>
      <ellipse cx="60" cy="81" rx="40" ry="5" fill="#000" opacity=".1" />
      <path d="M16 46H104Q104 78 60 78Q16 78 16 46Z" style={{ fill: 'var(--bowl)' }} />
      <ellipse cx="60" cy="46" rx="44" ry="9" strokeWidth="1.5" style={{ fill: 'var(--bowl)', stroke: 'var(--bowl-edge)' }} />
    </>
  )
}

function Plate() {
  return (
    <>
      <ellipse cx="60" cy="80" rx="46" ry="5" fill="#000" opacity=".1" />
      <ellipse cx="60" cy="62" rx="50" ry="16" strokeWidth="1.5" style={{ fill: 'var(--bowl)', stroke: 'var(--bowl-edge)' }} />
      <ellipse cx="60" cy="62" rx="40" ry="11" style={{ fill: 'var(--bowl-in)' }} />
    </>
  )
}

const BEAN_POS: [number, number][] = [[36, 45], [46, 48], [56, 44], [66, 48], [76, 44], [84, 47], [50, 42], [70, 42]]
const SPECKS: [number, number][] = [[46, 36], [58, 28], [70, 34], [52, 42], [66, 41], [78, 42], [40, 43], [60, 38]]
const SOUP_BITS: [number, number][] = [[40, 45], [52, 48], [68, 44], [78, 47], [48, 43]]

function scene(cat: Category, seed: string): ReactNode {
  switch (cat) {
    case 'swallow': {
      const c = pick(SOUP, seed)
      return (
        <>
          <Bowl />
          <ellipse cx="60" cy="46" rx="38" ry="6.5" fill={c} />
          {SOUP_BITS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" fill="#000" opacity=".18" />)}
          <circle cx="84" cy="34" r="14" fill="#f7f0dc" />
          <ellipse cx="79" cy="29" rx="5" ry="3" fill="#fff" opacity=".7" />
          <path d="M40 28q-5-6 0-12M54 24q-5-6 0-12" stroke="#b8a98a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".6" />
        </>
      )
    }
    case 'beans': {
      const c = pick(BEANS, seed)
      return (
        <>
          <Bowl />
          <ellipse cx="60" cy="46" rx="38" ry="6.5" fill={c} />
          {BEAN_POS.map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="4.2" ry="2.6" fill={i % 3 === 0 ? '#3b1d0e' : '#f0e0c0'} transform={`rotate(${i * 25} ${x} ${y})`} />
          ))}
        </>
      )
    }
    case 'grain': {
      const c = pick(RICE, seed)
      return (
        <>
          <Bowl />
          <path d="M22 46Q60 -4 98 46Z" fill={c} />
          {SPECKS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.5" fill="#000" opacity=".15" />)}
          <ellipse cx="60" cy="16" rx="6" ry="3" fill="#4c9a4f" transform="rotate(-30 60 16)" />
          <ellipse cx="68" cy="14" rx="6" ry="3" fill="#6bb36b" transform="rotate(25 68 14)" />
        </>
      )
    }
    case 'tuber':
      return (
        <>
          <Plate />
          {[40, 60, 80].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="56" rx="13" ry="9" fill="#f3e3a0" stroke="#e0c868" strokeWidth="1.5" />
              <ellipse cx={x} cy="56" rx="6" ry="4" fill="#ecd480" />
            </g>
          ))}
          <ellipse cx="60" cy="48" rx="18" ry="6" fill={pick(SAUCE, seed)} opacity=".92" />
          <ellipse cx="55" cy="46" rx="6" ry="2" fill="#fff" opacity=".3" />
        </>
      )
    case 'fish': {
      const f = pick(FISH, seed)
      return (
        <>
          <Plate />
          <path d="M84 54L104 40L100 54L104 68Z" fill={f} />
          <path d="M28 54Q56 30 86 54Q56 78 28 54Z" fill={f} />
          <path d="M58 40V68M68 42V66M78 46V62" stroke="#000" strokeWidth="1.5" opacity=".12" fill="none" />
          <path d="M47 43Q42 54 47 65" stroke="#000" strokeWidth="1.5" opacity=".25" fill="none" />
          <circle cx="39" cy="51" r="2.4" fill="#1d2b21" />
          <circle cx="24" cy="70" r="7" fill="#f2c744" />
          <circle cx="24" cy="70" r="3.5" fill="#f8e08a" />
        </>
      )
    }
    default:
      return (
        <>
          <Plate />
          <path d="M60 62L96 74" stroke="#f6efdc" strokeWidth="8" strokeLinecap="round" />
          <circle cx="98" cy="70" r="5" fill="#f6efdc" />
          <circle cx="96" cy="80" r="5" fill="#f6efdc" />
          <ellipse cx="46" cy="52" rx="25" ry="20" fill="#b5651d" />
          <ellipse cx="38" cy="43" rx="10" ry="5" fill="#d58a3c" opacity=".75" />
        </>
      )
  }
}

export default function Art({ cat, seed, className = '' }: { cat: Category; seed: string; className?: string }) {
  return (
    <div className={`art ${className}`} style={{ background: TINT[cat] }}>
      <svg viewBox="0 0 120 90" aria-hidden="true">{scene(cat, seed)}</svg>
    </div>
  )
}
