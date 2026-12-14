import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminHeader } from '../../components/AdminLayout'

const threads = [
  { name: 'Amina', nick: 'AminaReads', group: '7–12', time: '8:32 AM', text: 'How many bones are in the human body?' },
  { name: 'Tobi', nick: 'TobiBee', group: '3–6', time: '8:15 AM', text: "Can I play yesterday's quiz again?" },
  { name: 'Ifeoma', nick: 'IfyStar', group: '7–12', time: 'Yesterday', text: 'I think question 2 had two right answers' },
  { name: 'David', nick: 'DaveTheBrave', group: '3–6', time: 'Yesterday', text: 'My mummy says hello!' },
]

const audiences = ['Everyone', 'Rising Stars (3–6)', 'Shining Stars (7–12)', 'Children who missed today']

export default function Inbox() {
  const [tab, setTab] = useState<'waiting' | 'answered'>('waiting')
  const [open, setOpen] = useState(0)
  const [audience, setAudience] = useState(audiences[0])
  const thread = threads[open]

  return (
    <>
      <AdminHeader bold="Inbox" light="& announcements" />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <section
          className="card"
          aria-label="Questions from children"
          style={{ flex: '1 1 260px', maxWidth: 340, minWidth: 0, padding: 14, display: 'flex', flexDirection: 'column', gap: 4 }}
        >
          <div style={{ display: 'flex', gap: 6, padding: '4px 4px 10px' }}>
            <button
              type="button"
              aria-pressed={tab === 'waiting'}
              onClick={() => setTab('waiting')}
              className={`pill${tab === 'waiting' ? ' pill--strong bg-orange' : ''}`}
              style={{ border: 'none', padding: '6px 12px' }}
            >
              Waiting · 7
            </button>
            <button
              type="button"
              aria-pressed={tab === 'answered'}
              onClick={() => setTab('answered')}
              className={`pill${tab === 'answered' ? ' pill--strong bg-orange' : ''}`}
              style={{ border: 'none', padding: '6px 12px' }}
            >
              Answered
            </button>
          </div>
          {threads.map((t, i) => {
            const on = i === open
            return (
              <button
                key={t.nick}
                type="button"
                aria-current={on ? 'true' : undefined}
                onClick={() => setOpen(i)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  padding: '14px 16px',
                  borderRadius: 20,
                  border: 'none',
                  background: on ? 'var(--ink)' : 'transparent',
                  color: on ? 'var(--paper)' : 'var(--ink)',
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: 14 }}>
                  <b>
                    {t.name} · {t.group}
                  </b>
                  <span style={{ fontSize: 12, color: on ? 'var(--ink-muted)' : 'var(--ink-soft)' }}>{t.time}</span>
                </span>
                <span style={{ fontSize: 13 }}>{t.text}</span>
              </button>
            )
          })}
        </section>

        <section className="card" style={{ flex: '2 1 380px', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              padding: '18px 22px',
              borderBottom: '1.5px solid var(--line-soft)',
            }}
          >
            <span style={{ fontSize: 15 }}>
              <b>
                {thread.name} · {thread.nick}
              </b>{' '}
              <span className="muted">· {thread.group === '3–6' ? 'Rising Star' : 'Shining Star'}</span>
            </span>
            <Link to="/admin/children" style={{ fontSize: 13, fontWeight: 600 }}>
              Open portal
            </Link>
          </div>
          <div style={{ flex: 1, padding: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div
              style={{
                alignSelf: 'flex-start',
                maxWidth: '75%',
                padding: '14px 16px',
                borderRadius: '8px 24px 24px 24px',
                background: 'var(--fill)',
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              {thread.text}
            </div>
            <span className="muted" style={{ fontSize: 11 }}>
              {thread.name} · {thread.time.includes('M') ? `today ${thread.time}` : thread.time.toLowerCase()}
            </span>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ padding: '16px 22px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <label className="field" style={{ fontWeight: 400 }}>
              Reply as Great Proof Team
              <textarea
                key={open}
                rows={3}
                defaultValue={
                  open === 0
                    ? 'Great question, Amina! An adult has 206 bones. Babies are born with about 300 – some join together as they grow.'
                    : ''
                }
              />
            </label>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="btn">
                Mark as done
              </button>
              <button type="submit" className="btn btn--dark">
                Send reply
              </button>
            </div>
          </form>
        </section>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="bg-orange"
        style={{ padding: 24, borderRadius: 30, display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <h2 style={{ margin: 0, fontWeight: 700, fontSize: 20 }}>Send an announcement</h2>
        <div role="group" aria-label="Send to" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Send to:</span>
          {audiences.map((a) => (
            <button key={a} type="button" className="chip" aria-pressed={audience === a} onClick={() => setAudience(a)}>
              {a}
            </button>
          ))}
        </div>
        <label className="field" style={{ color: 'var(--ink)', fontWeight: 600 }}>
          Message
          <textarea
            rows={2}
            style={{ background: 'var(--paper)' }}
            defaultValue="New questions are ready! Today's fun question is all about Christmas food. Good luck, thinkers!"
          />
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12 }}>
            Shows on every child's Messages page. "Copy for WhatsApp" gives you the same text for the parents' group.
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn">
              Copy for WhatsApp
            </button>
            <button type="submit" className="btn btn--dark">
              Send announcement
            </button>
          </div>
        </div>
      </form>
    </>
  )
}
