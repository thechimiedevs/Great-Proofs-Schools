import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  DuplicateAccountError,
  emailTaken,
  isValidEmail,
  isValidPhone,
  isValidPin,
  phoneTaken,
  rememberPhone,
  registerFamily,
  type AgeGroup,
} from '../../accounts'
import { img } from '../../assets'
import { ArrowRight } from '../../components/Icons'
import { Phone, Title, TopBar } from '../../components/ui'
import { useSession } from '../../session'

const sectionTitle: React.CSSProperties = { margin: '0 0 12px', fontWeight: 600, fontSize: 17 }
const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12, padding: '0 24px' }
const errorText: React.CSSProperties = { fontSize: 12, fontWeight: 500, color: 'var(--warn-text)' }

type ChildDraft = { key: number; firstName: string; nickname: string; group: AgeGroup; pin: string }
type Errors = Record<string, string>

let nextKey = 1
const blankChild = (): ChildDraft => ({ key: nextKey++, firstName: '', nickname: '', group: 'Shining Star', pin: '' })

function AgeButton({
  active,
  onClick,
  icon,
  name,
  ages,
}: {
  active: boolean
  onClick: () => void
  icon: string
  name: string
  ages: string
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
        padding: 16,
        borderRadius: 26,
        border: `1.5px solid ${active ? 'var(--orange)' : 'var(--line)'}`,
        background: active ? 'var(--orange)' : 'var(--paper)',
        textAlign: 'left',
      }}
    >
      <img src={icon} alt="" width={40} height={40} />
      <span>
        <span style={{ display: 'block', fontWeight: 600, fontSize: 15 }}>{name}</span>
        <span style={{ fontSize: 12, color: active ? 'var(--ink)' : 'var(--ink-soft)' }}>{ages}</span>
      </span>
    </button>
  )
}

/** Shows a field's error under it and links it for screen readers. */
function FieldError({ id, errors }: { id: string; errors: Errors }) {
  return errors[id] ? (
    <span id={`${id}-error`} role="alert" style={errorText}>
      {errors[id]}
    </span>
  ) : null
}

function validate(form: FormData, children: ChildDraft[]): Errors {
  const e: Errors = {}
  if (!String(form.get('parentName')).trim()) e.parentName = 'Enter your full name.'
  const phone = String(form.get('whatsapp'))
  if (!isValidPhone(phone)) e.whatsapp = 'Enter a WhatsApp number we can reach you on.'
  else if (phoneTaken(phone)) e.whatsapp = 'An account already uses this number. Log in instead.'
  const email = String(form.get('email') ?? '').trim()
  if (email && !isValidEmail(email)) e.email = 'Check the email address, or leave it empty.'
  else if (email && emailTaken(email)) e.email = 'An account already uses this email.'
  if (String(form.get('password')).length < 6) e.password = 'Use at least 6 characters.'

  const nicknames = new Set<string>()
  const pins = new Set<string>()
  children.forEach((c, i) => {
    if (!c.firstName.trim()) e[`firstName${i}`] = "Enter your child's first name."
    const nick = c.nickname.trim().toLowerCase()
    if (!nick) e[`nickname${i}`] = 'Choose a nickname.'
    else if (nicknames.has(nick)) e[`nickname${i}`] = 'Each child needs a different nickname.'
    nicknames.add(nick)
    // Log in is phone + PIN, so the PIN is what tells siblings apart.
    if (!isValidPin(c.pin)) e[`pin${i}`] = 'The PIN must be exactly 4 numbers.'
    else if (pins.has(c.pin)) e[`pin${i}`] = 'Each child needs a different PIN.'
    pins.add(c.pin)
  })
  if (!form.get('consent')) e.consent = 'Please tick this box so we can register your child.'
  return e
}

export default function Register() {
  const [children, setChildren] = useState<ChildDraft[]>(() => [blankChild()])
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)
  const { setPlayer } = useSession()
  const navigate = useNavigate()

  const update = (i: number, patch: Partial<ChildDraft>) =>
    setChildren((list) => list.map((c, j) => (j === i ? { ...c, ...patch } : c)))

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const found = validate(form, children)
    setErrors(found)
    if (Object.keys(found).length) {
      // Move to the first problem so it isn't missed on a long form.
      const first = Object.keys(found)[0]
      document.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
      return
    }

    setSaving(true)
    try {
      await registerFamily({
        parentName: String(form.get('parentName')),
        whatsapp: String(form.get('whatsapp')),
        email: String(form.get('email') ?? ''),
        password: String(form.get('password')),
        championsList: form.get('champions') === 'on',
        news: form.get('news') === 'on',
        children: children.map(({ firstName, nickname, group, pin }) => ({ firstName, nickname, group, pin })),
      })
      // Nobody is logged in yet: the child still enters their PIN on the next screen.
      setPlayer(null)
      rememberPhone(String(form.get('whatsapp')))
      navigate('/login', { state: { justRegistered: true } })
    } catch (err) {
      if (err instanceof DuplicateAccountError) setErrors({ [err.field]: err.message + ' Log in instead.' })
      else setErrors({ form: 'Something went wrong saving your account. Please try again.' })
    } finally {
      setSaving(false)
    }
  }

  const describedBy = (id: string) => (errors[id] ? `${id}-error` : undefined)

  return (
    <Phone>
      <TopBar back="/" right={<span className="muted" style={{ fontSize: 13 }}>For parents</span>} />
      <div className="hero-row" style={{ paddingTop: 10 }}>
        <img src={img.rabbitReading} alt="" width={92} height={92} />
        <Title bold="Register" light="your child" />
      </div>
      <p className="muted" style={{ margin: '8px 28px 0', fontSize: 13 }}>
        Only a parent or guardian can create an account. Already registered?{' '}
        <Link to="/login" style={{ fontWeight: 600 }}>
          Log in
        </Link>
      </p>

      <form onSubmit={submit} noValidate style={{ display: 'contents' }}>
        <fieldset style={{ border: 0, margin: '24px 0 0', padding: 0 }}>
          <legend style={{ ...sectionTitle, padding: '0 28px' }}>Parent or guardian</legend>
          <div style={stack}>
            <label className="field">
              Full name
              <input
                type="text"
                name="parentName"
                data-field="parentName"
                autoComplete="name"
                placeholder="Mrs Adaeze Okafor"
                aria-invalid={!!errors.parentName}
                aria-describedby={describedBy('parentName')}
              />
              <FieldError id="parentName" errors={errors} />
            </label>
            <label className="field">
              WhatsApp number
              <input
                type="tel"
                name="whatsapp"
                data-field="whatsapp"
                autoComplete="tel"
                placeholder="+234 803 000 0000"
                aria-invalid={!!errors.whatsapp}
                aria-describedby={describedBy('whatsapp')}
              />
              <FieldError id="whatsapp" errors={errors} />
            </label>
            <label className="field">
              Email (optional)
              <input
                type="email"
                name="email"
                data-field="email"
                autoComplete="email"
                placeholder="name@email.com"
                aria-invalid={!!errors.email}
                aria-describedby={describedBy('email')}
              />
              <FieldError id="email" errors={errors} />
            </label>
            <label className="field">
              Parent password
              <input
                type="password"
                name="password"
                data-field="password"
                autoComplete="new-password"
                aria-invalid={!!errors.password}
                aria-describedby={describedBy('password')}
              />
              <FieldError id="password" errors={errors} />
            </label>
          </div>
        </fieldset>

        {children.map((c, i) => (
          <fieldset key={c.key} style={{ border: 0, margin: '26px 0 0', padding: 0 }}>
            <legend
              style={{
                ...sectionTitle,
                padding: '0 28px',
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              {children.length > 1 ? `Child ${i + 1}` : 'Your child'}
            </legend>
            <div style={stack}>
              {i > 0 && (
                <button
                  type="button"
                  onClick={() => setChildren((list) => list.filter((_, j) => j !== i))}
                  aria-label={`Remove child ${i + 1}`}
                  style={{ alignSelf: 'flex-end', marginTop: -12, border: 'none', background: 'none', fontWeight: 600, fontSize: 13, textDecoration: 'underline', minHeight: 44 }}
                >
                  Remove
                </button>
              )}
              <label className="field">
                First name (for the certificate)
                <input
                  type="text"
                  data-field={`firstName${i}`}
                  value={c.firstName}
                  onChange={(e) => update(i, { firstName: e.target.value })}
                  placeholder="Chidera"
                  aria-invalid={!!errors[`firstName${i}`]}
                  aria-describedby={describedBy(`firstName${i}`)}
                />
                <FieldError id={`firstName${i}`} errors={errors} />
              </label>
              <span className="field" id={`age-group-${c.key}`}>
                Age group
              </span>
              <div
                role="group"
                aria-labelledby={`age-group-${c.key}`}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}
              >
                <AgeButton
                  active={c.group === 'Rising Star'}
                  onClick={() => update(i, { group: 'Rising Star' })}
                  icon={img.fun}
                  name="Rising Stars"
                  ages="3 – 6 years"
                />
                <AgeButton
                  active={c.group === 'Shining Star'}
                  onClick={() => update(i, { group: 'Shining Star' })}
                  icon={img.maths}
                  name="Shining Stars"
                  ages="7 – 12 years"
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, alignItems: 'start' }}>
                <label className="field">
                  Nickname
                  <input
                    type="text"
                    data-field={`nickname${i}`}
                    value={c.nickname}
                    onChange={(e) => update(i, { nickname: e.target.value })}
                    placeholder="StarDera"
                    autoComplete="off"
                    aria-invalid={!!errors[`nickname${i}`]}
                    aria-describedby={describedBy(`nickname${i}`)}
                  />
                  <FieldError id={`nickname${i}`} errors={errors} />
                </label>
                <label className="field">
                  4-digit PIN
                  <input
                    type="password"
                    data-field={`pin${i}`}
                    value={c.pin}
                    onChange={(e) => update(i, { pin: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                    inputMode="numeric"
                    autoComplete="new-password"
                    maxLength={4}
                    aria-invalid={!!errors[`pin${i}`]}
                    aria-describedby={describedBy(`pin${i}`)}
                  />
                  <FieldError id={`pin${i}`} errors={errors} />
                </label>
              </div>
            </div>
          </fieldset>
        ))}

        <div style={{ ...stack, marginTop: 12 }}>
          <span className="muted" style={{ fontSize: 12 }}>
            To play, your child enters your WhatsApp number and their own PIN – no email needed.
          </span>
          <button
            type="button"
            onClick={() => setChildren((list) => [...list, blankChild()])}
            style={{
              height: 52,
              borderRadius: 18,
              border: '1.5px dashed var(--line-dashed)',
              background: 'var(--paper)',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            + Add another child
          </button>
        </div>

        <div
          className="bg-tint-blue"
          style={{ display: 'flex', flexDirection: 'column', gap: 12, margin: '24px 22px 0', padding: 20, borderRadius: 28 }}
        >
          <h2 style={{ margin: 0, fontWeight: 600, fontSize: 17 }}>Consent</h2>
          <label className="check">
            <input
              type="checkbox"
              name="consent"
              data-field="consent"
              aria-invalid={!!errors.consent}
              aria-describedby={describedBy('consent')}
            />
            <span>
              I am this child's parent or guardian and agree to Great Proof Schools storing their first name, age
              group and quiz answers for this programme.{' '}
              <Link to="#" style={{ fontWeight: 600 }}>
                Privacy notice
              </Link>
            </span>
          </label>
          <FieldError id="consent" errors={errors} />
          <label className="check">
            <input type="checkbox" name="champions" />
            Optional: my child's first name may appear on the Champions list.
          </label>
          <label className="check">
            <input type="checkbox" name="news" />
            Optional: send me news about Great Proof Schools and admissions.
          </label>
        </div>

        <div style={{ padding: '24px 28px 34px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <FieldError id="form" errors={errors} />
          <button type="submit" className="cta" style={{ width: '100%' }} disabled={saving}>
            {saving ? 'Creating account…' : 'Create account'}
            <ArrowRight />
          </button>
        </div>
      </form>
    </Phone>
  )
}
