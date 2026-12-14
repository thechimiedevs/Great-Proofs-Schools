import { img } from '../../assets'
import { Wordmark } from '../../components/ui'

/** A4-landscape certificate (1123 × 794 px at 96 dpi). Prints on one page. */
export default function Certificate() {
  return (
    <div className="certificate-page">
      <div className="certificate">
        <div className="certificate__side bg-orange">
          <Wordmark />
          <img src={img.rabbitCheering} alt="The Brain Boost rabbit in a graduation cap" width={290} height={290} />
          <div style={{ textAlign: 'center', fontWeight: 600, fontSize: 15, lineHeight: 1.4 }}>
            Holiday Brain Boost
            <br />
            <span style={{ fontWeight: 400 }}>14 – 23 December 2026</span>
          </div>
        </div>

        <div className="certificate__body">
          <img src={img.logo} alt="Great Proof Schools" style={{ height: 62, width: 'auto', alignSelf: 'flex-start' }} />
          <h1 className="title" style={{ marginTop: 34, fontSize: 46, lineHeight: 1.1 }}>
            Certificate
            <br />
            <span>of Achievement</span>
          </h1>
          <p className="muted" style={{ margin: '26px 0 0', fontSize: 16 }}>
            Proudly presented to
          </p>
          <div style={{ marginTop: 4, fontWeight: 700, fontSize: 54, lineHeight: 1.1 }}>Chidera</div>
          <p className="muted" style={{ margin: '12px 0 0', maxWidth: 520, fontSize: 15, lineHeight: 1.6 }}>
            for taking part in the Great Proof Schools Holiday Brain Boost and showing curiosity, effort and great
            thinking every day.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <div className="stat bg-ink" style={{ flex: 1 }}>
              <div className="stat__value">38</div>
              <div className="stat__label">stars earned</div>
            </div>
            <div className="stat bg-blue" style={{ flex: 1 }}>
              <div className="stat__value">9 / 9</div>
              <div className="stat__label">days played</div>
            </div>
            <div className="stat bg-tint-green" style={{ flex: 1 }}>
              <div className="stat__value">Shining Star</div>
              <div className="stat__label">ages 7 – 12</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto', gap: 24 }}>
            <div className="signature">Head of School</div>
            <div className="signature">Programme Coordinator</div>
            <div className="muted" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>
              24 Dec 2026
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
