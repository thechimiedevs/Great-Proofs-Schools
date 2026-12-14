import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { img } from '../../assets'
import { ArrowRight, Backspace } from '../../components/Icons'
import { Avatar, Phone, Wordmark } from '../../components/ui'

const players = [
  { letter: 'C', nick: 'StarDera', group: 'Shining Star', bg: 'var(--paper)' },
  { letter: 'T', nick: 'TobiBee', group: 'Rising Star', bg: 'var(--tint-yellow)' },
]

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

export default function Login() {
  const [player, setPlayer] = useState(0)
  const [pin, setPin] = useState('')
  const navigate = useNavigate()

  const press = (d: string) => setPin((p) => (p.length < 4 ? p + d : p))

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

      <div style={{ display: 'flex', gap: 10, padding: '18px 22px 0' }}>
        {players.map((p, i) => {
          const on = i === player
          return (
            <button
              key={p.nick}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setPlayer(i)
                setPin('')
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                flex: 1,
                minWidth: 0,
                padding: 12,
                borderRadius: 24,
                background: on ? 'var(--orange)' : 'var(--paper)',
                border: `1.5px solid ${on ? 'var(--orange)' : 'var(--line)'}`,
                textAlign: 'left',
              }}
            >
              <Avatar letter={p.letter} bg={on ? 'var(--paper)' : p.bg} fontSize={18} />
              <span>
                <span style={{ display: 'block', fontWeight: 600, fontSize: 14 }}>{p.nick}</span>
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
              background: i < pin.length ? 'var(--ink)' : 'var(--line)',
            }}
          />
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          rowGap: 12,
          width: 270,
          margin: '20px auto 0',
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
          style={{ ...keyStyle, background: 'var(--ink)', borderColor: 'var(--ink)', color: 'var(--paper)' }}
          onClick={() => navigate('/home')}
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
          Parent log in
        </Link>
      </div>
    </Phone>
  )
}
