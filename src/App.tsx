import { useEffect, useRef, useState } from 'react'
import { CATS, DISHES } from './data/dishes'
import Art from './Art'
import type { Category, Dish } from './types'

type Tab = 'home' | 'week' | 'all'
type Slot = Category | 'new'
type Theme = 'auto' | 'light' | 'dark'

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
const cats = Object.keys(CATS) as Category[]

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

function Card({ d, isCooked, onOpen, onMark }: { d: Dish; isCooked: boolean; onOpen: () => void; onMark: () => void }) {
  const timer = useRef<number | undefined>(undefined)
  const fired = useRef(false)
  const start = () => {
    fired.current = false
    timer.current = window.setTimeout(() => {
      fired.current = true
      navigator.vibrate?.(30)
      onMark()
    }, 500)
  }
  const cancel = () => window.clearTimeout(timer.current)
  return (
    <button
      className="card"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onContextMenu={(e) => e.preventDefault()}
      onClick={() => {
        if (!fired.current) onOpen()
      }}
    >
      <Art cat={d.category} seed={d.id} />
      {isCooked && <span className="badge" aria-label="Cooked">✓</span>}
      <span className="cn">{d.name}</span>
      <span className="cr">{d.region}</span>
    </button>
  )
}

function Sheet({ d, isCooked, onClose, onToday, onMark }: { d: Dish; isCooked: boolean; onClose: () => void; onToday: () => void; onMark: () => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = prev
    }
  }, [onClose])
  return (
    <div className="scrim" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={d.name} onClick={(e) => e.stopPropagation()}>
        <button className="x" aria-label="Close" onClick={onClose}>✕</button>
        <Art cat={d.category} seed={d.id} className="sheet-art" />
        <span className="tag">{CATS[d.category]}</span>
        <h2>{d.name}</h2>
        <p className="muted">{d.region}, {d.country}</p>
        <p>{d.blurb}</p>
        <h3>You will need</h3>
        <div className="ings">{d.ingredients.map((i) => <span key={i}>{i}</span>)}</div>
        <div className="actions">
          <button className="btn" onClick={onToday}>Cook this today</button>
          <button className="btn ghost" onClick={onMark}>{isCooked ? 'Cooked ✓ (tap to undo)' : 'Mark as cooked'}</button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [query, setQuery] = useState('')
  const [onlyNew, setOnlyNew] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [toast, setToast] = useState('')
  const [settings, setSettings] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const v = localStorage.getItem('plateful:theme')
      return v === 'light' || v === 'dark' ? v : 'auto'
    } catch {
      return 'auto'
    }
  })
  const chooseTheme = (v: Theme) => {
    setTheme(v)
    if (v === 'auto') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = v
    try {
      if (v === 'auto') localStorage.removeItem('plateful:theme')
      else localStorage.setItem('plateful:theme', v)
    } catch {
      /* storage unavailable */
    }
  }
  const toastTimer = useRef<number | undefined>(undefined)
  const { cooked, toggle } = useCooked()
  const t = todayIndex()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])

  const flash = (m: string) => {
    setToast(m)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 1800)
  }
  const mark = (d: Dish) => {
    const was = !!cooked[d.id]
    toggle(d.id)
    flash(was ? `Unmarked ${d.name}` : `Marked ${d.name} as cooked`)
  }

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
  const goCategory = (k: Category) => {
    setFilter(k)
    setQuery('')
    setOnlyNew(false)
    setTab('all')
  }

  const q = query.trim().toLowerCase()
  const shown = DISHES.filter(
    (d) =>
      (filter === 'all' || d.category === filter) &&
      (!onlyNew || !cooked[d.id]) &&
      (!q || d.name.toLowerCase().includes(q) || d.ingredients.some((i) => i.toLowerCase().includes(q))),
  )
  const openDish = open ? DISHES.find((d) => d.id === open) : undefined

  return (
    <main>
      <header className="top">
        <h1>Plateful</h1>
        <button className="gear" aria-label="Settings" onClick={() => setSettings(true)}>⚙</button>
      </header>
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
            <Art cat={pick.category} seed={pick.id} className="today-art" />
            <p className="eyebrow">{FULL[t]} · {CATS[pick.category]}</p>
            <h2>{pick.name}</h2>
            <p className="muted">{pick.blurb}</p>
            <p className="ing"><b>You will need:</b> {pick.ingredients.join(', ')}</p>
            <div className="actions">
              <button className="btn" onClick={() => { toggle(pick.id); flash(cooked[pick.id] ? 'Unmarked' : 'Enjoy the meal!') }}>
                {cooked[pick.id] ? 'Cooked ✓ (tap to undo)' : 'We are cooking this'}
              </button>
              <button className="btn ghost" onClick={another}>Another one</button>
            </div>
          </div>

          <h3 className="sec">Browse by type</h3>
          <div className="cards">
            {cats.map((k) => (
              <button key={k} className="card" onClick={() => goCategory(k)}>
                <Art cat={k} seed={k} />
                <span className="cn">{CATS[k]}</span>
                <span className="cr">{DISHES.filter((d) => d.category === k).length} dishes</span>
              </button>
            ))}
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
                <button className="link" onClick={() => setOpen(d.id)}>{d.name}</button>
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
            <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
            {cats.map((k) => (
              <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{CATS[k]}</button>
            ))}
            <button aria-pressed={onlyNew} onClick={() => setOnlyNew(!onlyNew)}>Not cooked yet</button>
          </div>
          <p className="prog">{shown.length} dishes <span className="hint">· hold a card to mark it cooked</span></p>
          <div className="cards">
            {shown.map((d) => (
              <Card key={d.id} d={d} isCooked={!!cooked[d.id]} onOpen={() => setOpen(d.id)} onMark={() => mark(d)} />
            ))}
          </div>
          {shown.length === 0 && <p className="muted">Nothing matches. Try a different word.</p>}
        </section>
      )}

      <div className="plate">
        <b>Balanced plate:</b> base + soup or sauce + protein + vegetable. Add fruit or a salad on the side when you can.
      </div>

      {openDish && (
        <Sheet
          d={openDish}
          isCooked={!!cooked[openDish.id]}
          onClose={() => setOpen(null)}
          onMark={() => mark(openDish)}
          onToday={() => { setPick(openDish); setOpen(null); setTab('home') }}
        />
      )}
      {settings && (
        <div className="scrim" onClick={() => setSettings(false)}>
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Settings" onClick={(e) => e.stopPropagation()}>
            <button className="x" aria-label="Close" onClick={() => setSettings(false)}>✕</button>
            <h2>Settings</h2>
            <h3>Theme</h3>
            <div className="seg">
              {(['auto', 'light', 'dark'] as Theme[]).map((v) => (
                <button key={v} aria-pressed={theme === v} onClick={() => chooseTheme(v)}>
                  {v === 'auto' ? 'Auto' : v === 'light' ? 'Light' : 'Dark'}
                </button>
              ))}
            </div>
            <p className="muted">Auto follows your phone. Your choice is saved on this device.</p>
          </div>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  )
}
