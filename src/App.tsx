import { useState } from 'react'
import { CATS, ICONS, DISHES } from './data/dishes'
import type { Category, Dish } from './types'

type Tab = 'home' | 'week' | 'all'
type Slot = Category | 'new'

const DAYS: { d: string; c: Slot }[] = [
  { d: 'Mon', c: 'swallow' },
  { d: 'Tue', c: 'beans' },
  { d: 'Wed', c: 'grain' },
  { d: 'Thu', c: 'tuber' },
  { d: 'Fri', c: 'fish' },
  { d: 'Sat', c: 'new' },
  { d: 'Sun', c: 'special' },
]
const FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const slotLabel = (c: Slot) => (c === 'new' ? 'Try something new' : CATS[c])
const todayIndex = () => (new Date().getDay() + 6) % 7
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
  const [tab, setTab] = useState<Tab>('home')
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [query, setQuery] = useState('')
  const [onlyNew, setOnlyNew] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const { cooked, toggle } = useCooked()
  const t = todayIndex()

  const pool = (list: Dish[]) => {
    const fresh = list.filter((d) => !cooked[d.id])
    return rnd(fresh.length ? fresh : list)
  }
  const forSlot = (c: Slot) => pool(c === 'new' ? DISHES : DISHES.filter((d) => d.category === c))

  const [pick, setPick] = useState<Dish>(() => forSlot(DAYS[t].c))
  const [plan, setPlan] = useState<Dish[]>(() => DAYS.map((x) => forSlot(x.c)))

  const another = () => {
    let n = forSlot(DAYS[t].c)
    for (let k = 0; k < 10 && n.id === pick.id; k++) n = forSlot(DAYS[t].c)
    setPick(n)
  }
  const swap = (i: number) => {
    let n = forSlot(DAYS[i].c)
    for (let k = 0; k < 10 && n.id === plan[i].id; k++) n = forSlot(DAYS[i].c)
    setPlan((p) => p.map((x, j) => (j === i ? n : x)))
  }

  const done = DISHES.filter((d) => cooked[d.id]).length
  const q = query.trim().toLowerCase()
  const shown = DISHES.filter(
    (d) =>
      (filter === 'all' || d.category === filter) &&
      (!onlyNew || !cooked[d.id]) &&
      (!q || d.name.toLowerCase().includes(q) || d.ingredients.some((i) => i.toLowerCase().includes(q))),
  )
  const cats = Object.keys(CATS) as Category[]

  return (
    <main>
      <h1>Plateful</h1>
      <p className="sub">Stop guessing. Let the day decide, and try something new.</p>

      <div className="tabs" role="tablist">
        {([['home', 'Home'], ['week', 'This week'], ['all', 'All dishes']] as [Tab, string][]).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'home' && (
        <section>
          <div className="today">
            <p className="eyebrow">{FULL[t]} · {slotLabel(DAYS[t].c)}</p>
            <h2>{pick.name}</h2>
            <p className="muted">{pick.blurb}</p>
            <p className="ing"><b>You will need:</b> {pick.ingredients.join(', ')}</p>
            <div className="actions">
              <button className="btn" onClick={() => toggle(pick.id)}>
                {cooked[pick.id] ? 'Cooked ✓ (tap to undo)' : 'We are cooking this'}
              </button>
              <button className="btn ghost" onClick={another}>Another one</button>
            </div>
          </div>

          <div className="stat">
            <div><b>{done}</b> of {DISHES.length} dishes cooked</div>
            <div className="bar"><i style={{ width: `${(done / DISHES.length) * 100}%` }} /></div>
          </div>

          <h3>Browse by type</h3>
          <div className="grid">
            {cats.map((k) => {
              const all = DISHES.filter((d) => d.category === k)
              const tried = all.filter((d) => cooked[d.id]).length
              return (
                <button key={k} className="cat" onClick={() => { setFilter(k); setTab('all') }}>
                  <span className="ic" aria-hidden="true">{ICONS[k]}</span>
                  <span className="cn">{CATS[k]}</span>
                  <span className="cc">{tried} of {all.length} cooked</span>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {tab === 'week' && (
        <section>
          <button className="btn" onClick={() => setPlan(DAYS.map((x) => forSlot(x.c)))}>Make a new week</button>
          <div style={{ height: 12 }} />
          {plan.map((d, i) => (
            <div className={`row${i === t ? ' now' : ''}`} key={DAYS[i].d}>
              <div className="day">{DAYS[i].d}</div>
              <div className="body">
                <div className="name">{d.name}</div>
                <div className="theme">{slotLabel(DAYS[i].c)}</div>
              </div>
              <button className="sw" aria-label={`Swap ${DAYS[i].d}`} onClick={() => swap(i)}>↻</button>
            </div>
          ))}
        </section>
      )}

      {tab === 'all' && (
        <section>
          <input
            className="search"
            type="search"
            placeholder="Search a dish or an ingredient, e.g. ugu"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="chips">
            <button aria-pressed={onlyNew} onClick={() => setOnlyNew(!onlyNew)}>Not cooked yet</button>
            <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
            {cats.map((k) => (
              <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{CATS[k]}</button>
            ))}
          </div>
          <p className="prog">{shown.length} dishes · {done} of {DISHES.length} cooked</p>
          {shown.map((d) => (
            <div key={d.id} className={`dish${cooked[d.id] ? ' done' : ''}`}>
              <input type="checkbox" aria-label={`Cooked ${d.name}`} checked={!!cooked[d.id]} onChange={() => toggle(d.id)} />
              <button className="dish-main" aria-expanded={open === d.id} onClick={() => setOpen(open === d.id ? null : d.id)}>
                <span className="name">{d.name}</span>
                <span className="meta">{CATS[d.category]} · {d.region}</span>
                {open === d.id && (
                  <span className="more">
                    {d.blurb}
                    <br />
                    <b>You will need:</b> {d.ingredients.join(', ')}
                  </span>
                )}
              </button>
            </div>
          ))}
          {shown.length === 0 && <p className="muted">Nothing matches. Try a different word.</p>}
        </section>
      )}

      <div className="plate">
        <b>Balanced plate:</b> base + soup or sauce + protein + vegetable. Add fruit or a salad on the side when you can.
      </div>
    </main>
  )
}
