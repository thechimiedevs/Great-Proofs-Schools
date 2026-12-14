import { Link } from 'react-router-dom'
import { AdminHeader } from '../../components/AdminLayout'

const stats = [
  { value: '214', label: 'Registered children', sub: '88 Rising Stars · 126 Shining Stars', className: 'bg-ink' },
  { value: '162', label: 'Checked in today', sub: '76% of children', className: 'bg-orange' },
  { value: '131', label: 'Finished Day 3', sub: 'Average 2.4 / 3 correct', className: 'bg-blue' },
  { value: '7', label: 'Questions waiting', sub: 'from children', className: 'bg-tint-green' },
]

// Quiz days (Sunday 20 is a rest day). Values only for days already played.
const checkIns: { day: number; count?: number; today?: boolean }[] = [
  { day: 14, count: 178 },
  { day: 15, count: 171 },
  { day: 16, count: 162, today: true },
  { day: 17 },
  { day: 18 },
  { day: 19 },
  { day: 21 },
  { day: 22 },
  { day: 23 },
]
const maxBar = 150
const maxCount = 178

const attention = [
  { strong: '12 children', text: " haven't played since Day 1", action: 'Remind', to: '#' },
  { strong: '3', text: ' PIN reset requests', action: 'Review', to: '#' },
  { strong: 'Day 4', text: ' questions not approved', action: 'Approve', to: '/admin/questions' },
  { strong: '7', text: ' questions from children', action: 'Reply', to: '/admin/inbox' },
]

export default function Dashboard() {
  return (
    <>
      <AdminHeader bold="Wednesday 16 Dec" light="Day 3 is live">
        <span className="pill pill--strong bg-tint-yellow" style={{ padding: '0 14px' }}>
          Sample data
        </span>
        <Link to="/admin/questions" className="btn">
          Preview tomorrow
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
            Check-ins by day
          </h2>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            {checkIns.map((d) => (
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
                <span style={{ fontSize: 12, fontWeight: 600 }}>{d.count ?? ''}</span>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 34,
                    height: d.count ? Math.round((d.count / maxCount) * maxBar) : 6,
                    borderRadius: 12,
                    background: d.count ? (d.today ? 'var(--orange)' : 'var(--ink)') : 'var(--line)',
                  }}
                  title={d.count ? `${d.count} check-ins on Dec ${d.day}` : `Dec ${d.day}: not yet open`}
                />
                <span className="muted" style={{ fontSize: 12 }}>
                  {d.day}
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
