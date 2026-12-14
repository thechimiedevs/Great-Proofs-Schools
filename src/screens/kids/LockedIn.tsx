import { img } from '../../assets'
import { ArrowRight } from '../../components/Icons'
import { Cta, Phone, Title } from '../../components/ui'
import { useSession } from '../../session'

export default function LockedIn() {
  const { player } = useSession()
  return (
    <Phone>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '44px 28px 0', textAlign: 'center' }}>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div
            className="bg-tint-orange"
            style={{ position: 'absolute', top: 24, width: 200, height: 200, borderRadius: '50%' }}
          />
          <img
            src={img.rabbitCheering}
            alt="The Brain Boost rabbit cheering"
            style={{ position: 'relative', width: 240, height: 240 }}
          />
        </div>
        <Title bold="All 5 answers" light="locked in!" style={{ marginTop: 16, lineHeight: 1.25 }} />
        <p className="muted" style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.55 }}>
          Well done{player ? `, ${player.nickname}` : ''}. You earned 2 fun stars just for playing.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, padding: '24px 22px 0' }}>
        <div className="bg-tint-yellow" style={{ padding: 18, borderRadius: 28 }}>
          <img src={img.star} alt="" width={40} height={40} />
          <div style={{ marginTop: 10, fontWeight: 700, fontSize: 22 }}>+2</div>
          <div style={{ fontSize: 12 }}>fun stars today</div>
        </div>
        <div className="bg-tint-blue" style={{ padding: 18, borderRadius: 28 }}>
          <img src={img.clock} alt="" width={40} height={40} />
          <div style={{ marginTop: 10, fontWeight: 700, fontSize: 22 }}>Tomorrow</div>
          <div style={{ fontSize: 12 }}>your results arrive</div>
        </div>
      </div>

      <div className="push-bottom" style={{ padding: '24px 28px 34px' }}>
        <Cta to="/home" icon={<ArrowRight />}>
          Back to home
        </Cta>
      </div>
    </Phone>
  )
}
