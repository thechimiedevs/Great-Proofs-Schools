import { Link } from 'react-router-dom'
import { img } from '../../assets'
import { Dots } from '../../components/Icons'
import { Cta, Phone, Wordmark } from '../../components/ui'

export default function Welcome() {
  return (
    <Phone>
      <div style={{ textAlign: 'center', paddingTop: 44 }}>
        <Wordmark />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
        <img src={img.logo} alt="Great Proof Schools" style={{ height: 55, width: 148 }} />
      </div>
      <h1 className="title" style={{ margin: '34px 24px 0', textAlign: 'center', fontSize: 26, lineHeight: 1.25 }}>
        Holiday quizzes
        <br />
        <span>for curious kids</span>
      </h1>
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', marginTop: 24 }}>
        <div
          style={{
            position: 'absolute',
            bottom: 6,
            width: 200,
            height: 28,
            borderRadius: '50%',
            background: 'var(--fill)',
          }}
        />
        <img
          src={img.rabbitReading}
          alt="The Brain Boost rabbit reading a book"
          style={{ position: 'relative', width: 250, height: 250 }}
        />
      </div>
      <p className="muted" style={{ margin: '26px 40px 0', textAlign: 'center', fontSize: 14, lineHeight: 1.55 }}>
        5 quick questions a day for 9 days,
        <br />
        starting the day you sign up.
        <br />
        Rising Stars (3&nbsp;–&nbsp;6) and Shining Stars (7&nbsp;–&nbsp;12).
      </p>
      <div
        className="push-bottom"
        style={{ padding: '24px 28px 36px', display: 'flex', flexDirection: 'column', gap: 14 }}
      >
        <Cta to="/register" icon={<Dots />}>
          Get started
        </Cta>
        <span className="muted" style={{ textAlign: 'center', fontSize: 13 }}>
          Already registered?{' '}
          <Link to="/login" style={{ fontWeight: 600 }}>
            Log in
          </Link>
        </span>
      </div>
    </Phone>
  )
}
