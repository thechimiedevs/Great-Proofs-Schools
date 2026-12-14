import { Link } from 'react-router-dom'
import { img, subjects, type Subject } from '../../assets'
import { Phone, ProgressRing, Title, TopBar } from '../../components/ui'

const results: { subject: Subject; correct: boolean; question: string; detail: string }[] = [
  { subject: 'maths', correct: true, question: 'What is 7 × 8?', detail: 'Your answer: 56' },
  {
    subject: 'english',
    correct: false,
    question: 'Which word is spelt correctly?',
    detail: 'You chose Recieve · Answer: Receive',
  },
  {
    subject: 'science',
    correct: true,
    question: 'Which part of a plant takes in water?',
    detail: 'Your answer: the roots',
  },
  {
    subject: 'fun',
    correct: true,
    question: 'Most Shining Stars picked jollof rice!',
    detail: '+2 stars for playing',
  },
]

export default function Results() {
  return (
    <Phone>
      <TopBar back="/home" right={<span className="muted" style={{ fontSize: 13 }}>Tue 15 Dec</span>} />
      <Title bold="Day 2" light="results" style={{ margin: '12px 28px 0' }} />

      <div
        className="bg-orange"
        style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '20px 22px 0', padding: '20px 22px', borderRadius: 34 }}
      >
        <ProgressRing size={84} value={2 / 3} track="rgba(255,255,255,0.5)" color="var(--ink)" fontSize={18}>
          2/3
        </ProgressRing>
        <div>
          <div style={{ fontWeight: 700, fontSize: 22 }}>4 stars</div>
          <div style={{ fontSize: 13, lineHeight: 1.45 }}>
            2 learning questions right
            <br />+ 2 fun stars
          </div>
        </div>
      </div>

      <ul style={{ listStyle: 'none', margin: 0, display: 'flex', flexDirection: 'column', gap: 10, padding: '16px 22px 24px' }}>
        {results.map((r) => (
          <li key={r.question} className="card" style={{ display: 'flex', gap: 14, padding: 16 }}>
            <div
              className={subjects[r.subject].tint}
              style={{ width: 52, height: 52, flex: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <img src={subjects[r.subject].icon} alt="" width={32} height={32} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="muted" style={{ fontSize: 12 }}>
                  {subjects[r.subject].label}
                </span>
                <span
                  style={{ fontSize: 12, fontWeight: 600, color: r.correct ? 'var(--green-text)' : 'var(--warn-text)' }}
                >
                  {r.correct ? 'Correct' : 'Not quite'}
                </span>
              </div>
              <span style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.4 }}>{r.question}</span>
              <span className="muted" style={{ fontSize: 13 }}>
                {r.detail}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="dock push-bottom">
        <img src={img.rabbitQuiz} alt="" width={48} height={48} />
        <div className="dock__text">
          <div className="dock__title">Day 3 is open</div>
          <div className="dock__sub">5 new questions</div>
        </div>
        <Link
          to="/quiz"
          className="btn"
          style={{ height: 44, padding: '0 18px', background: 'var(--orange)', borderColor: 'var(--orange)' }}
        >
          Play
        </Link>
      </div>
    </Phone>
  )
}
