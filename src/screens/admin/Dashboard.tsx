import { Link } from 'react-router-dom'
import { AdminHeader } from '../../components/AdminLayout'

const stats = [
  { value: '214', label: 'Registered children', sub: '88 Rising Stars · 126 Shining Stars', className: 'bg-ink' },
  { value: '162', label: 'Checked in today', sub: '76% of children', className: 'bg-orange' },
  { value: '131', label: 'Finished today', sub: 'Average 2.4 / 3 correct', className: 'bg-blue' },
  { value: '7', label: 'Questions waiting', sub: 'from children', className: 'bg-tint-green' },
]

// Every child starts on the day they register, so children are spread across
// programme days rather than all on the same one. Sample counts.
const byDay: { day: number; count: number }[] = [
  { day: 1, count: 38 },
  { day: 2, count: 31 },
  { day: 3, count: 29 },
  { day: 4, count: 24 },
  { day: 5, count: 22 },
  { day: 6, count: 19 },
  { day: 7, count: 18 },
  { day: 8, count: 16 },
  { day: 9, count: 17 },
]
const maxBar = 150
const maxCount = Math.max(...byDay.map((d) => d.count))

const attention = [
  { strong: '12 children', text: " haven't played since Day 1", action: 'Remind', to: '#' },
  { strong: '3', text: ' PIN reset requests', action: 'Review', to: '#' },
  { strong: 'Day 4', text: ' questions not approved', action: 'Approve', to: '/admin/questions' },
  { strong: '7', text: ' questions from children', action: 'Reply', to: '/admin/inbox' },
]

export default function Dashboard() {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })
  return (
    <>
      <AdminHeader bold={today} light="Programme overview">
        <span className="pill pill--strong bg-tint-yellow" style={{ padding: '0 14px' }}>
          Sample data
        </span>
        <Link to="/admin/questions" className="btn">
          Preview questions
        </Link>
        <Link to="/admin/inbox" className="btn btn--dark">
          Send a message
        </Link>
      </AdminHeader>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {stats.map((s) => (
          <div key={s.label} className={s.className} style={{ padding: 22, borderRadius: 28 }}>
            <div style={{ fontWeight: 700, fontSize: 34, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 6 }}>{s.label}</div>
            <div style={{ fontSize: 12 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <section className="card" style={{ flex: '2 1 420px', minWidth: 0, padding: 24 }}>
          <h2 className="section-title" style={{ marginBottom: 14 }}>
            Children on each programme day
          </h2>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            {byDay.map((d) => (
              <div
                key={d.day}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: 6,
                  height: 190,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 600 }}>{d.count}</span>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 34,
                    height: Math.round((d.count / maxCount) * maxBar),
                    borderRadius: 12,
                    background: 'var(--ink)',
                  }}
                  title={`${d.count} children on Day ${d.day}`}
                />
                <span className="muted" style={{ fontSize: 12 }}>
                  Day {d.day}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          className="card"
          style={{ flex: '1 1 300px', minWidth: 0, padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          <h2 className="section-title" style={{ marginBottom: 4 }}>
            Needs attention
          </h2>
          {attention.map((a) => (
            <div
              key={a.action}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                padding: '14px 16px',
                borderRadius: 20,
                background: 'var(--paper-alt)',
                fontSize: 14,
              }}
            >
              <span>
                <b>{a.strong}</b>
                {a.text}
              </span>
              <Link to={a.to} style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                {a.action}
              </Link>
            </div>
          ))}
        </section>
      </div>
    </>
  )
}
