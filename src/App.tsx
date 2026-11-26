import { useState } from 'react'
import { CATS, DISHES } from './data/dishes'
import type { Category, Dish } from './types'

type Tab = 'pick' | 'week' | 'all'

const DAYS: { d: string; c: Category | 'new' }[] = [
  { d: 'Mon', c: 'swallow' },
  { d: 'Tue', c: 'beans' },
  { d: 'Wed', c: 'grain' },
  { d: 'Thu', c: 'tuber' },
  { d: 'Fri', c: 'fish' },
  { d: 'Sat', c: 'new' },
  { d: 'Sun', c: 'special' },
]

const rnd = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)]

function useCooked() {
  const [cooked, setCooked] = useState<Record<string, true>>(() => {
    try {
      return JSON.parse(localStorage.getItem('plateful:cooked') || '{}')
    } catch {
      return {}
    }
  })
  const toggle = (id: string) =>
    setCooked((prev) => {
      const next = { ...prev }
      if (next[id]) delete next[id]
      else next[id] = true
      try {
        localStorage.setItem('plateful:cooked', JSON.stringify(next))
      } catch {
        /* storage unavailable */
      }
      return next
    })
  return { cooked, toggle }
}

export default function App() {
  const [tab, setTab] = useState<Tab>('pick')
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [cur, setCur] = useState<Dish | null>(null)
  const { cooked, toggle } = useCooked()

  const pool = (list: Dish[]) => {
    const fresh = list.filter((d) => !cooked[d.id])
    return rnd(fresh.length ? fresh : list)
  }
  const forDay = (i: number) => {
    const c = DAYS[i].c
    return pool(c === 'new' ? DISHES : DISHES.filter((d) => d.category === c))
  }
  const [plan, setPlan] = useState<Dish[]>(() => DAYS.map((_, i) => forDay(i)))

  const spin = () => {
    let n = pool(DISHES)
    for (let t = 0; t < 10 && cur && n.id === cur.id; t++) n = pool(DISHES)
    setCur(n)
  }
  const swap = (i: number) => {
    let n = forDay(i)
    for (let t = 0; t < 10 && n.id === plan[i].id; t++) n = forDay(i)
    setPlan((p) => p.map((x, j) => (j === i ? n : x)))
  }

  const done = DISHES.filter((d) => cooked[d.id]).length
  const shown = DISHES.filter((d) => filter === 'all' || d.category === filter)

  return (
    <main>
      <h1>Plateful</h1>
      <p className="sub">Stop guessing. Let the day decide, and try something new.</p>

      <div className="tabs" role="tablist">
        {([['pick', 'Pick one'], ['week', 'This week'], ['all', 'All dishes']] as [Tab, string][]).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'pick' && (
        <section>
          <button className="btn" onClick={spin}>{cur ? 'Pick another' : 'Pick a dish for me'}</button>
          {cur ? (
            <div className="pick">
              <span className="tag">{CATS[cur.category]}</span>
              <h2>{cur.name}</h2>
              <p className="muted">{cur.blurb}</p>
              <p className="muted">{cooked[cur.id] ? 'You have cooked this before.' : 'New to you. Good choice.'}</p>
              <button className="btn ghost" onClick={() => toggle(cur.id)}>
                {cooked[cur.id] ? 'Unmark as cooked' : 'Mark as cooked'}
              </button>
            </div>
          ) : (
            <p className="muted">Dishes you have not cooked yet come up first.</p>
          )}
        </section>
      )}

      {tab === 'week' && (
        <section>
          <button className="btn" onClick={() => setPlan(DAYS.map((_, i) => forDay(i)))}>Make a new week</button>
          <div style={{ height: 12 }} />
          {plan.map((d, i) => (
            <div className="row" key={DAYS[i].d}>
              <div className="day">{DAYS[i].d}</div>
              <div className="body">
                <div className="name">{d.name}</div>
                <div className="theme">{DAYS[i].c === 'new' ? 'Try something new' : CATS[DAYS[i].c as Category]}</div>
              </div>
              <button className="sw" aria-label={`Swap ${DAYS[i].d}`} onClick={() => swap(i)}>↻</button>
            </div>
          ))}
        </section>
      )}

      {tab === 'all' && (
        <section>
          <p className="prog">{done} of {DISHES.length} cooked</p>
          <div className="bar"><i style={{ width: `${(done / DISHES.length) * 100}%` }} /></div>
          <div className="chips">
            {(['all', ...Object.keys(CATS)] as (Category | 'all')[]).map((k) => (
              <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {k === 'all' ? 'All' : CATS[k]}
              </button>
            ))}
          </div>
          {shown.map((d) => (
            <label key={d.id} className={`dish${cooked[d.id] ? ' done' : ''}`}>
              <input type="checkbox" checked={!!cooked[d.id]} onChange={() => toggle(d.id)} />
              <span>
                <span className="name">{d.name}</span>
                <br />
                <span className="muted">{d.blurb}</span>
              </span>
            </label>
          ))}
        </section>
      )}

      <div className="plate">
        <b>Balanced plate:</b> base + soup or sauce + protein + vegetable. Add fruit or a salad on the side when you can.
      </div>
    </main>
  )
}
