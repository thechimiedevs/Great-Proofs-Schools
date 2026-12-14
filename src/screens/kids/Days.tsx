import { Navigate } from 'react-router-dom'
import { img } from '../../assets'
import { Cta, Phone, ProgressRing, Title, TopBar } from '../../components/ui'
import { useProgramme } from '../../programme'

export default function Days() {
  const programme = useProgramme()
  if (!programme) return <Navigate to="/login" replace />
  const { day, totalDays } = programme

  // Earlier days (newest first), then tomorrow's day if there is one.
  const earlier = Array.from({ length: day - 1 }, (_, i) => day - 1 - i)
  const next = day < totalDays ? day + 1 : null

  return (
    <Phone>
      <TopBar
        back="/home"
        right={
          <span className="muted" style={{ fontSize: 13, marginRight: -6 }}>
            Day {day} of {totalDays}
          </span>
        }
      />
      <div className="hero-row">
        <img src={img.rabbitDays} alt="" width={90} height={90} />
        <Title bold="Choose" light="a day to play" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '18px 22px 0' }}>
        <div
          className="bg-orange"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            padding: '22px 16px',
            borderRadius: 36,
          }}
        >
          <ProgressRing size={78} value={day / totalDays} track="rgba(255,255,255,0.45)" color="var(--paper)">
            {day}
          </ProgressRing>
          <span style={{ fontWeight: 600, fontSize: 19 }}>Day {day} · Today</span>
          <span style={{ fontSize: 13 }}>5 new questions</span>
        </div>

        {earlier.map((d) => (
          <DayRow key={d} day={d} note="Open · catch up any time" />
        ))}
        {next && <DayRow day={next} note="Opens tomorrow" locked />}
      </div>

      <p className="muted" style={{ margin: '14px 28px 0', fontSize: 12, lineHeight: 1.5 }}>
        Missed a day? Any day that has opened can still be played. A new day opens each day until Day {totalDays}.
      </p>

      <div className="push-bottom" style={{ display: 'flex', justifyContent: 'center', padding: '24px 0 32px' }}>
        <Cta to="/quiz" center>
          Play Day {day}
        </Cta>
      </div>
    </Phone>
  )
}

function DayRow({ day, note, locked }: { day: number; note: string; locked?: boolean }) {
  return (
    <div
      className="card"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '16px 20px',
        borderRadius: 32,
        opacity: locked ? 0.55 : 1,
      }}
    >
      <ProgressRing size={60} value={0}>
        {day}
      </ProgressRing>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 16 }}>Day {day}</div>
        <div className="muted" style={{ fontSize: 12 }}>
          {note}
        </div>
      </div>
    </div>
  )
}
