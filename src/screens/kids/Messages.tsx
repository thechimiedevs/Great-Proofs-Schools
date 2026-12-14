import { useState } from 'react'
import { img } from '../../assets'
import { Lock, Send } from '../../components/Icons'
import { Phone, Title, TopBar } from '../../components/ui'
import { useSession } from '../../session'

type Msg =
  | { kind: 'date'; text: string }
  | { kind: 'school'; from: string; text: string; highlight?: boolean }
  | { kind: 'me'; text: string }

const sample = (nickname: string): Msg[] => [
  { kind: 'date', text: 'Mon 14 Dec' },
  {
    kind: 'school',
    from: 'Great Proof Team · to everyone',
    text: 'Welcome to Holiday Brain Boost! A new quiz opens every morning at 7:00 AM.',
  },
  { kind: 'date', text: 'Tue 15 Dec' },
  { kind: 'me', text: 'Why do plants need sunlight?' },
  {
    kind: 'school',
    from: 'Great Proof Team',
    text: `Great question, ${nickname}! Plants use sunlight to make their own food. It's called photosynthesis.`,
  },
  { kind: 'date', text: 'Today' },
  {
    kind: 'school',
    from: 'Great Proof Team · to you',
    text: "Two days in a row – you're on a streak! Keep it up.",
    highlight: true,
  },
]

const meta: React.CSSProperties = { fontSize: 11, fontWeight: 600, color: 'var(--ink-soft)' }
const bubble: React.CSSProperties = { padding: '14px 16px', fontSize: 14, lineHeight: 1.5 }

export default function Messages() {
  const { player } = useSession()
  const [messages, setMessages] = useState(() => sample(player?.nickname ?? 'friend'))
  const [draft, setDraft] = useState('')

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setMessages((m) => [...m, { kind: 'me', text: draft.trim() }])
    setDraft('')
  }

  return (
    <Phone>
      <TopBar back="/home" right={<img src={img.messages} alt="" width={40} height={40} />} />
      <Title bold="Messages" light="from your school" style={{ margin: '8px 28px 0' }} />

      <div
        className="bg-tint-green"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          margin: '14px 22px 0',
          padding: '12px 16px',
          borderRadius: 20,
          fontSize: 12,
          lineHeight: 1.4,
        }}
      >
        <Lock stroke="var(--green-text)" />
        Only your parent and the Great Proof team can see these.
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, padding: '18px 22px' }}>
        {messages.map((m, i) => {
          if (m.kind === 'date')
            return (
              <span key={i} className="muted" style={{ alignSelf: 'center', fontSize: 11 }}>
                {m.text}
              </span>
            )
          if (m.kind === 'me')
            return (
              <div
                key={i}
                style={{ alignSelf: 'flex-end', maxWidth: '78%', display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}
              >
                <span style={meta}>You</span>
                <div className="bg-ink" style={{ ...bubble, borderRadius: '24px 8px 24px 24px' }}>
                  {m.text}
                </div>
              </div>
            )
          return (
            <div key={i} style={{ alignSelf: 'flex-start', maxWidth: '84%', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={meta}>{m.from}</span>
              <div
                style={{
                  ...bubble,
                  borderRadius: '8px 24px 24px 24px',
                  background: m.highlight ? 'var(--tint-orange)' : 'var(--fill)',
                }}
              >
                {m.text}
              </div>
            </div>
          )
        })}
      </div>

      <form
        onSubmit={send}
        className="bg-ink"
        style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '14px 22px 26px', borderRadius: '30px 30px 0 0' }}
      >
        <label style={{ flex: 1, display: 'flex' }}>
          <span className="sr-only">Your question</span>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask the school a question…"
            style={{
              flex: 1,
              minWidth: 0,
              height: 50,
              border: 'none',
              borderRadius: 18,
              padding: '0 16px',
              fontSize: 14,
              background: 'var(--ink-raised)',
              color: 'var(--paper)',
            }}
          />
        </label>
        <button
          type="submit"
          aria-label="Send"
          style={{
            width: 50,
            height: 50,
            flex: 'none',
            borderRadius: 18,
            border: 'none',
            background: 'var(--orange)',
            color: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Send />
        </button>
      </form>
    </Phone>
  )
}
