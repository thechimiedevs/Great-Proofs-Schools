import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminHeader } from '../../components/AdminLayout'
import { Avatar } from '../../components/ui'

const children = [
  { name: 'Chidera', nick: 'StarDera', ages: '7–12', stars: 9, status: 'played today' },
  { name: 'Tobi', nick: 'TobiBee', ages: '3–6', stars: 7, status: 'played today' },
  { name: 'Amina', nick: 'AminaReads', ages: '7–12', stars: 10, status: 'not yet today' },
  { name: 'David', nick: 'DaveTheBrave', ages: '3–6', stars: 2, status: 'missed Day 2', warn: true },
  { name: 'Ifeoma', nick: 'IfyStar', ages: '7–12', stars: 8, status: 'played today' },
]

const filters = ['All 214', '3–6', '7–12'] as const

const stats = [
  { value: '9', label: 'total stars', className: 'bg-ink' },
  { value: '2 / 3', label: 'days completed', className: 'bg-blue' },
  { value: '5 / 6', label: 'learning score', className: 'bg-tint-green' },
  { value: '1', label: 'questions sent', className: 'bg-tint-yellow' },
]

const days = [
  { n: 1, date: 'Mon 14', checkIn: '7:42 AM', learning: '3 / 3', fun: '2', finished: '7:51 AM', done: true },
  { n: 2, date: 'Tue 15', checkIn: '9:05 AM', learning: '2 / 3', fun: '2', finished: '9:14 AM', done: true },
  { n: 3, date: 'Wed 16', checkIn: '8:10 AM', learning: 'In progress', fun: '–', finished: '–', done: false },
]

const cell: React.CSSProperties = { padding: '12px 10px', borderBottom: '1.5px solid var(--line-soft)' }

export default function Children() {
  const [selected, setSelected] = useState(0)
  const [filter, setFilter] = useState<(typeof filters)[number]>('All 214')
  const visible = children.filter((c) => filter === 'All 214' || c.ages === filter)

  return (
    <>
      <AdminHeader bold="Children" light="& parents">
        <label style={{ display: 'flex' }}>
          <span className="sr-only">Search children</span>
          <input
            type="search"
            placeholder="Search name, nickname or parent"
            style={{
              width: 280,
              maxWidth: '100%',
              height: 46,
              border: '1.5px solid var(--line)',
              borderRadius: 16,
              padding: '0 16px',
              fontSize: 14,
              background: 'var(--paper)',
            }}
          />
        </label>
      </AdminHeader>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        <section
          className="card"
          aria-label="Children"
          style={{ flex: '1 1 240px', maxWidth: 290, minWidth: 0, padding: 14, display: 'flex', flexDirection: 'column', gap: 4 }}
        >
          <div style={{ display: 'flex', gap: 6, padding: '4px 4px 10px' }}>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`pill${filter === f ? ' pill--strong bg-ink' : ''}`}
                style={{ border: 'none' }}
              >
                {f}
              </button>
            ))}
          </div>
          {visible.map((c) => {
            const i = children.indexOf(c)
            const on = i === selected
            return (
              <button
                key={c.nick}
                type="button"
                aria-current={on ? 'true' : undefined}
                onClick={() => setSelected(i)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '12px 14px',
                  borderRadius: 18,
                  border: 'none',
                  background: on ? 'var(--ink)' : 'transparent',
                  color: on ? 'var(--paper)' : 'var(--ink)',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 14 }}>
                  {c.name} · {c.nick}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: on ? 'var(--ink-muted)' : c.warn ? 'var(--warn-text)' : 'var(--ink-soft)',
                  }}
                >
                  {c.ages} · {c.stars} stars · {c.status}
                </span>
              </button>
            )
          })}
        </section>

        <section style={{ flex: '3 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            className="bg-orange"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18, padding: 22, borderRadius: 30 }}
          >
            <Avatar letter="C" size={64} bg="var(--paper)" fontSize={26} />
            <div style={{ flex: '1 1 240px', fontSize: 14, lineHeight: 1.5 }}>
              <h2 style={{ margin: 0, fontWeight: 700, fontSize: 24 }}>
                Chidera <span style={{ fontWeight: 400 }}>· StarDera</span>
              </h2>
              Shining Star (7–12) · Registered 12 Dec
              <br />
              Parent: Mrs Adaeze Okafor · +234 803 ••• 0000
              <br />
              <b>Consent given</b> · OK to show on Champions list
            </div>
            <div className="actions" style={{ gap: 8 }}>
              <Link to="/home" className="btn btn--dark">
                View as child
              </Link>
              <button type="button" className="btn">
                Reset PIN
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
            {stats.map((s) => (
              <div key={s.label} className={`stat ${s.className}`}>
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 22, overflowX: 'auto' }}>
            <h2 className="section-title" style={{ marginBottom: 10 }}>
              Day by day
            </h2>
            <table style={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr className="muted" style={{ textAlign: 'left', fontSize: 12 }}>
                  {['Day', 'Checked in', 'Learning', 'Fun stars', 'Finished'].map((h) => (
                    <th key={h} style={{ ...cell, fontWeight: 500 }}>
                      {h}
                    </th>
                  ))}
                  <th style={cell}>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {days.map((d) => (
                  <tr key={d.n}>
                    <td style={cell}>
                      <b>{d.n}</b> · {d.date}
                    </td>
                    <td style={cell}>{d.checkIn}</td>
                    <td style={cell}>{d.done ? d.learning : <span className="muted">{d.learning}</span>}</td>
                    <td style={cell}>{d.fun}</td>
                    <td style={cell}>{d.finished}</td>
                    <td style={cell}>
                      {d.done && (
                        <Link to="/results" style={{ fontWeight: 600 }}>
                          Answers
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            className="card"
            onSubmit={(e) => e.preventDefault()}
            style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <h2 className="section-title">Message Chidera</h2>
            <label className="field">
              Message
              <textarea rows={3} defaultValue="Two days in a row – you're on a streak! Keep it up." />
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span className="muted" style={{ fontSize: 12 }}>
                Signed "Great Proof Team". Her parent can see it too. Opening this page is logged.
              </span>
              <button type="submit" className="btn btn--dark">
                Send
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
