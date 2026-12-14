import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { img, subjects, type Subject } from '../../assets'
import { ArrowRight, Check } from '../../components/Icons'
import ProfileMenu from '../../components/ProfileMenu'
import { Phone } from '../../components/ui'
import { useProgramme } from '../../programme'
import { useSession } from '../../session'

const today: { subject: Subject; label: string }[] = [
  { subject: 'maths', label: 'Maths' },
  { subject: 'english', label: 'English' },
  { subject: 'science', label: 'Science' },
  { subject: 'fun', label: 'Fun ×2' },
]

export default function Home() {
  const [checkedIn, setCheckedIn] = useState(false)
  const { player } = useSession()
  const programme = useProgramme()

  // Home belongs to a logged-in child; send anyone else to log in first.
  if (!player || !programme) return <Navigate to="/login" replace />
  const { day, finished, totalDays } = programme

  return (
    <Phone>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 28px 0' }}>
        <ProfileMenu />
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 999,
            background: 'var(--fill)',
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          <img src={img.star} alt="" width={20} height={20} />0 stars
        </span>
      </div>

      <h1 className="title" style={{ margin: '26px 28px 0', fontSize: 24, lineHeight: 1.3 }}>
        Hi {player.nickname},
        <br />
        <span>{finished ? `you've opened all ${totalDays} days!` : `ready for Day ${day}?`}</span>
      </h1>

      <button
        type="button"
        onClick={() => setCheckedIn(true)}
        aria-pressed={checkedIn}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          margin: '20px 24px 0',
          height: 52,
          padding: '0 18px',
          border: 'none',
          borderRadius: 18,
          background: checkedIn ? 'var(--tint-green)' : 'var(--fill)',
          fontSize: 14,
          color: checkedIn ? 'var(--green-text)' : 'var(--ink-soft)',
          fontWeight: checkedIn ? 600 : 400,
        }}
      >
        <Check stroke={checkedIn ? 'var(--green-text)' : 'var(--ink)'} />
        {checkedIn ? 'Checked in for today' : 'Tap to check in for today'}
      </button>

      <h2 style={{ margin: '26px 28px 14px', fontWeight: 600, fontSize: 17 }}>Today's questions</h2>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 28px' }}>
        {today.map(({ subject, label }) => (
          <div key={subject} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div
              className={subjects[subject].tint}
              style={{ width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <img src={subjects[subject].icon} alt="" width={38} height={38} />
            </div>
            <span className="muted" style={{ fontSize: 13 }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      <h2 style={{ margin: '28px 28px 14px', fontWeight: 600, fontSize: 17 }}>My Brain Boost</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gridTemplateRows: '150px 150px',
          gap: 14,
          padding: '0 24px',
        }}
      >
        <Link to="/quiz" className="bg-orange tile" style={{ gridRow: 'span 2' }}>
          <img src={img.rabbitQuiz} alt="" style={{ width: 150, height: 150, alignSelf: 'center', maxWidth: '100%' }} />
          <div>
            <div style={{ fontWeight: 600, fontSize: 17 }}>Day {day} quiz</div>
            <div style={{ fontSize: 12 }}>5 questions</div>
          </div>
        </Link>
        <Link to="/results" className="bg-blue tile">
          <img src={img.trophy} alt="" width={56} height={56} />
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{day > 1 ? `Day ${day - 1} results` : 'Results'}</div>
            <div style={{ fontSize: 12 }}>{day > 1 ? 'See how you did' : 'First ones tomorrow'}</div>
          </div>
        </Link>
        <Link to="/days" className="bg-green tile">
          <img src={img.calendar} alt="" width={52} height={52} />
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>All days</div>
            <div style={{ fontSize: 12 }}>Catch up here</div>
          </div>
        </Link>
      </div>

      <Link to="/messages" style={{ margin: '18px 28px 24px', fontSize: 13, fontWeight: 600, alignSelf: 'flex-start' }}>
        Messages from your school
      </Link>

      <div className="dock dock--sticky push-bottom">
        <img src={img.maths} alt="" width={44} height={44} />
        <div className="dock__text">
          <div className="dock__title">Day {day} quiz</div>
          <div className="dock__sub">5 questions</div>
        </div>
        <Link
          to="/quiz"
          className="btn"
          style={{ height: 52, padding: '0 20px', gap: 8, background: 'var(--orange)', borderColor: 'var(--orange)', fontSize: 15 }}
        >
          Start quiz
          <ArrowRight size={20} />
        </Link>
      </div>
    </Phone>
  )
}
