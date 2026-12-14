import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { isValidPhone, lastPhone, logIn, rememberPhone } from '../../accounts'
import { img } from '../../assets'
import { ArrowRight, Backspace } from '../../components/Icons'
import { Phone, Wordmark } from '../../components/ui'
import { useSession } from '../../session'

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
  const justRegistered = (location.state as { justRegistered?: boolean } | null)?.justRegistered

  const [phone, setPhone] = useState(lastPhone)
  const [pin, setPin] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [phoneError, setPhoneError] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)
  const phoneRef = useRef<HTMLInputElement>(null)

  const press = (d: string) => {
    setMessage(null)
    setPin((p) => (p.length < 4 ? p + d : p))
  }

  const submit = async () => {
    if (pin.length !== 4 || checking) return
    if (!isValidPhone(phone)) {
      setPhoneError("Enter your parent's WhatsApp number.")
      phoneRef.current?.focus()
      return
    }
    setChecking(true)
    const result = await logIn(phone, pin)
    setChecking(false)
    setPin('')
    if (result.ok) {
      const c = result.child
      rememberPhone(phone)
      session.setPlayer({ childId: c.id, nickname: c.nickname, firstName: c.firstName, group: c.group })
      navigate('/home')
    } else if (result.reason === 'locked') {
      setMessage(`Too many tries. Ask a parent, or try again in ${minutesLeft(result.until)} min.`)
    } else {
      setMessage(
        result.attemptsLeft === 1
          ? 'That number and PIN don’t match. 1 try left before a short break.'
          : 'That number and PIN don’t match. Try again.',
      )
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
        </h1>
      </div>

      {justRegistered && (
        <p
          role="status"
          className="bg-tint-green"
          style={{ margin: '16px 22px 0', padding: '12px 16px', borderRadius: 20, fontSize: 13, lineHeight: 1.45 }}
        >
          Account created! Each child logs in with this number and their own PIN.
        </p>
      )}

      <div style={{ padding: '18px 24px 0' }}>
        <label className="field">
          Parent's WhatsApp number
          <input
            ref={phoneRef}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0803 000 0000"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              setPhoneError(null)
              setMessage(null)
            }}
            onKeyDown={(e) => {
              // Done with the number: put the keyboard away and use the keypad.
              if (e.key === 'Enter') e.currentTarget.blur()
            }}
            aria-invalid={!!phoneError}
            aria-describedby={phoneError ? 'phone-error' : undefined}
          />
          {phoneError && (
            <span id="phone-error" role="alert" style={{ fontSize: 12, fontWeight: 500, color: 'var(--warn-text)' }}>
              {phoneError}
            </span>
          )}
        </label>
      </div>

      <p style={{ margin: '22px 0 10px', textAlign: 'center', fontWeight: 600, fontSize: 15 }}>Enter your secret PIN</p>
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
          aria-label="Log in"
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
        <span className="muted">
          New here?{' '}
          <Link to="/register" style={{ fontWeight: 600 }}>
            Create an account
          </Link>
        </span>
      </div>
    </Phone>
  )
}
