import { img } from '../../assets'
import { Cta, Phone, ProgressRing, Title, TopBar } from '../../components/ui'

const pastDays = [
  { day: 2, name: 'Tuesday 15', note: 'Done · 4 stars', done: true },
  { day: 1, name: 'Monday 14', note: 'Done · 5 stars', done: true },
  { day: 4, name: 'Thursday 17', note: 'Opens tomorrow at 7:00 AM', done: false },
]

export default function Days() {
  return (
    <Phone>
      <TopBar
        back="/home"
        right={
          <span className="muted" style={{ fontSize: 13, marginRight: -6 }}>
            14 – 23 Dec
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
          <ProgressRing size={78} value={0.4} track="rgba(255,255,255,0.45)" color="var(--paper)">
            3
          </ProgressRing>
          <span style={{ fontWeight: 600, fontSize: 19 }}>Wednesday 16 · Today</span>
          <span style={{ fontSize: 13 }}>2 of 5 answered</span>
        </div>

        {pastDays.map((d) => (
          <div
            key={d.day}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '16px 20px',
              borderRadius: 32,
              opacity: d.done ? 1 : 0.55,
            }}
          >
            <ProgressRing size={60} value={d.done ? 1 : 0} color="var(--green)">
              {d.day}
            </ProgressRing>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 16 }}>{d.name}</div>
              <div className="muted" style={{ fontSize: 12 }}>
                {d.note}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="muted" style={{ margin: '14px 28px 0', fontSize: 12, lineHeight: 1.5 }}>
        Missed a day? Any day that has opened can still be played. Sunday 20 is a rest day.
      </p>

      <div className="push-bottom" style={{ display: 'flex', justifyContent: 'center', padding: '24px 0 32px' }}>
        <Cta to="/quiz" center>
          Play Day 3
        </Cta>
      </div>
    </Phone>
  )
}
