import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { checkPin, listChildren } from '../../accounts'
import { img } from '../../assets'
import { ArrowRight, Backspace } from '../../components/Icons'
import { Avatar, Cta, Phone, Wordmark } from '../../components/ui'
import { initialOf, useSession } from '../../session'

const avatarTints = ['var(--tint-peach)', 'var(--tint-yellow)', 'var(--tint-blue)', 'var(--tint-green)']

const keyStyle: React.CSSProperties = {
  width: 64,
  height: 64,
  justifySelf: 'center',
  borderRadius: 22,
  border: '1.5px solid var(--line)',
  background: 'var(--paper)',
  fontWeight: 600,
  fontSize: 22,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

const minutesLeft = (until: number) => Math.max(1, Math.ceil((until - Date.now()) / 60_000))

export default function Login() {
  const session = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const justRegistered = (location.state as { justRegistered?: string } | null)?.justRegistered

  const [players] = useState(listChildren)
  const [selected, setSelected] = useState(() => {
    const want = justRegistered ?? session.player?.nickname
    return Math.max(0, players.findIndex((p) => p.nickname === want))
  })
  const [pin, setPin] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)

  const child = players[selected]

  const choose = (i: number) => {
    setSelected(i)
    setPin('')
    setMessage(null)
  }

  const press = (d: string) => {
    setMessage(null)
    setPin((p) => (p.length < 4 ? p + d : p))
  }

  const submit = async () => {
    if (!child || pin.length !== 4 || checking) return
    setChecking(true)
    const result = await checkPin(child.id, pin)
    setChecking(false)
    setPin('')
    if (result.ok) {
      const c = result.child
      session.setPlayer({ childId: c.id, nickname: c.nickname, firstName: c.firstName, group: c.group })
      navigate('/home')
    } else if (result.reason === 'locked') {
      setMessage(`Too many tries. Ask a parent, or try again in ${minutesLeft(result.until)} min.`)
    } else if (result.reason === 'wrong') {
      setMessage(
        result.attemptsLeft === 1
          ? 'That PIN isn’t right. 1 try left before a short break.'
          : 'That PIN isn’t right. Try again.',
      )
    } else {
      setMessage('We couldn’t find that player. Ask a parent to register again.')
    }
  }

  // Let children (and testers on a computer) type the PIN with a keyboard too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (/^\d$/.test(e.key)) press(e.key)
      else if (e.key === 'Backspace') setPin((p) => p.slice(0, -1))
      else if (e.key === 'Enter') submit()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (players.length === 0) {
    return (
      <Phone>
        <div style={{ textAlign: 'center', paddingTop: 34 }}>
          <Wordmark />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '40px 32px 0' }}>
          <img src={img.rabbitReading} alt="" width={180} height={180} />
          <h1 className="title" style={{ marginTop: 16 }}>
            No players
            <br />
            <span>on this device yet</span>
          </h1>
          <p className="muted" style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.55 }}>
            A parent or guardian needs to register first. It takes about two minutes.
          </p>
        </div>
        <div className="push-bottom" style={{ padding: '24px 28px 36px' }}>
          <Cta to="/register" icon={<ArrowRight />}>
            Register a child
          </Cta>
        </div>
      </Phone>
    )
  }

  return (
    <Phone>
      <div style={{ textAlign: 'center', paddingTop: 34 }}>
        <Wordmark />
      </div>
      <div className="hero-row" style={{ paddingTop: 18 }}>
        <img src={img.rabbitReading} alt="" width={96} height={96} />
        <h1 className="title">
          Who's
          <br />
          <span>playing today?</span>
          <span className="muted" style={{ display: 'block', marginTop: 6, fontSize: 14 }}>
            Tap your name
          </span>
        </h1>
      </div>

      {justRegistered && (
        <p
          role="status"
          className="bg-tint-green"
          style={{ margin: '16px 22px 0', padding: '12px 16px', borderRadius: 20, fontSize: 13, lineHeight: 1.45 }}
        >
          Account created! {justRegistered}, enter the PIN your parent chose.
        </p>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, padding: '18px 22px 0' }}>
        {players.map((p, i) => {
          const on = i === selected
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              onClick={() => choose(i)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                flex: '1 1 150px',
                minWidth: 0,
                padding: 12,
                borderRadius: 24,
                background: on ? 'var(--orange)' : 'var(--paper)',
                border: `1.5px solid ${on ? 'var(--orange)' : 'var(--line)'}`,
                textAlign: 'left',
              }}
            >
              <Avatar letter={initialOf(p)} bg={on ? 'var(--paper)' : avatarTints[i % avatarTints.length]} fontSize={18} />
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontWeight: 600, fontSize: 14, overflowWrap: 'anywhere' }}>{p.nickname}</span>
                <span style={{ fontSize: 11 }}>{p.group}</span>
              </span>
            </button>
          )
        })}
      </div>

      <p style={{ margin: '24px 0 10px', textAlign: 'center', fontWeight: 600, fontSize: 15 }}>Enter your secret PIN</p>
      <div
        style={{ display: 'flex', justifyContent: 'center', gap: 14 }}
        role="img"
        aria-label={`${pin.length} of 4 digits entered`}
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: i < pin.length ? 'var(--ink)' : message ? 'var(--tint-orange)' : 'var(--line)',
            }}
          />
        ))}
      </div>
      <p
        role="alert"
        style={{ minHeight: 20, margin: '10px 28px 0', textAlign: 'center', fontSize: 13, fontWeight: 500, color: 'var(--warn-text)' }}
      >
        {message}
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          rowGap: 12,
          width: 270,
          margin: '10px auto 0',
        }}
      >
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <button key={d} type="button" style={keyStyle} onClick={() => press(d)}>
            {d}
          </button>
        ))}
        <button
          type="button"
          aria-label="Delete"
          style={{ ...keyStyle, borderColor: 'transparent' }}
          onClick={() => setPin((p) => p.slice(0, -1))}
        >
          <Backspace />
        </button>
        <button type="button" style={keyStyle} onClick={() => press('0')}>
          0
        </button>
        <button
          type="button"
          aria-label="Go"
          disabled={pin.length !== 4 || checking}
          style={{
            ...keyStyle,
            background: 'var(--ink)',
            borderColor: 'var(--ink)',
            color: 'var(--paper)',
            opacity: pin.length === 4 && !checking ? 1 : 0.35,
            cursor: pin.length === 4 ? 'pointer' : 'not-allowed',
          }}
          onClick={submit}
        >
          <ArrowRight />
        </button>
      </div>

      <div
        className="push-bottom"
        style={{ padding: '24px 0 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, fontSize: 13 }}
      >
        <span className="muted">Forgot your PIN? Ask a parent.</span>
        <Link to="/register" style={{ fontWeight: 600 }}>
          Register another child
        </Link>
      </div>
    </Phone>
  )
}
