import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { img } from '../../assets'
import { ArrowRight } from '../../components/Icons'
import { Phone, Title, TopBar } from '../../components/ui'
import { useSession } from '../../session'

type AgeGroup = 'rising' | 'shining'

const sectionTitle: React.CSSProperties = { margin: '0 0 12px', fontWeight: 600, fontSize: 17 }
const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12, padding: '0 24px' }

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

export default function Register() {
  const [age, setAge] = useState<AgeGroup>('shining')
  const { setPlayer } = useSession()
  const navigate = useNavigate()

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const firstName = String(form.get('childName') ?? '').trim()
    const nickname = String(form.get('nickname') ?? '').trim() || firstName
    setPlayer({
      nickname,
      firstName: firstName || undefined,
      group: age === 'rising' ? 'Rising Star' : 'Shining Star',
    })
    navigate('/login')
  }

  return (
    <Phone>
      <TopBar back="/" right={<span className="muted" style={{ fontSize: 13 }}>For parents</span>} />
      <div className="hero-row" style={{ paddingTop: 10 }}>
        <img src={img.rabbitReading} alt="" width={92} height={92} />
        <Title bold="Register" light="your child" />
      </div>
      <p className="muted" style={{ margin: '8px 28px 0', fontSize: 13 }}>
        Only a parent or guardian can create an account.
      </p>

      <form onSubmit={submit} style={{ display: 'contents' }}>
        <fieldset style={{ border: 0, margin: '24px 0 0', padding: 0 }}>
          <legend style={{ ...sectionTitle, padding: '0 28px' }}>Parent or guardian</legend>
          <div style={stack}>
            <label className="field">
              Full name
              <input type="text" name="parentName" autoComplete="name" placeholder="Mrs Adaeze Okafor" />
            </label>
            <label className="field">
              WhatsApp number
              <input type="tel" name="whatsapp" autoComplete="tel" placeholder="+234 803 000 0000" />
            </label>
            <label className="field">
              Email (optional)
              <input type="email" name="email" autoComplete="email" placeholder="name@email.com" />
            </label>
            <label className="field">
              Parent password
              <input type="password" name="password" autoComplete="new-password" />
            </label>
          </div>
        </fieldset>

        <fieldset style={{ border: 0, margin: '26px 0 0', padding: 0 }}>
          <legend style={{ ...sectionTitle, padding: '0 28px' }}>Your child</legend>
          <div style={stack}>
            <label className="field">
              First name (for the certificate)
              <input type="text" name="childName" placeholder="Chidera" />
            </label>
            <span className="field" id="age-group">
              Age group
            </span>
            <div
              role="group"
              aria-labelledby="age-group"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}
            >
              <AgeButton
                active={age === 'rising'}
                onClick={() => setAge('rising')}
                icon={img.fun}
                name="Rising Stars"
                ages="3 – 6 years"
              />
              <AgeButton
                active={age === 'shining'}
                onClick={() => setAge('shining')}
                icon={img.maths}
                name="Shining Stars"
                ages="7 – 12 years"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <label className="field">
                Nickname
                <input type="text" name="nickname" placeholder="StarDera" required />
              </label>
              <label className="field">
                4-digit PIN
                <input type="password" name="pin" inputMode="numeric" maxLength={4} pattern="\d{4}" />
              </label>
            </div>
            <span className="muted" style={{ fontSize: 12 }}>
              Your child logs in with the nickname and PIN – no email needed.
            </span>
            <button
              type="button"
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
        </fieldset>

        <div
          className="bg-tint-blue"
          style={{ display: 'flex', flexDirection: 'column', gap: 12, margin: '24px 22px 0', padding: 20, borderRadius: 28 }}
        >
          <h2 style={{ margin: 0, fontWeight: 600, fontSize: 17 }}>Consent</h2>
          <label className="check">
            <input type="checkbox" name="consent" required defaultChecked />
            <span>
              I am this child's parent or guardian and agree to Great Proof Schools storing their first name, age
              group and quiz answers for this programme.{' '}
              <Link to="#" style={{ fontWeight: 600 }}>
                Privacy notice
              </Link>
            </span>
          </label>
          <label className="check">
            <input type="checkbox" name="champions" />
            Optional: my child's first name may appear on the Champions list.
          </label>
          <label className="check">
            <input type="checkbox" name="news" />
            Optional: send me news about Great Proof Schools and admissions.
          </label>
        </div>

        <div style={{ padding: '24px 28px 34px' }}>
          <button type="submit" className="cta" style={{ width: '100%' }}>
            Create account
            <ArrowRight />
          </button>
        </div>
      </form>
    </Phone>
  )
}
