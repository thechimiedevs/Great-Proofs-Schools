import { useState } from 'react'
import { Link } from 'react-router-dom'
import { subjects, type Subject } from '../../assets'
import { AdminHeader } from '../../components/AdminLayout'

// Questions belong to a programme day, not a date: each child sees Day N's
// questions on the Nth day after they registered.
type DayChip = { label: string; tone?: 'live' | 'current' | 'rest' }
const days: DayChip[] = [
  { label: 'Day 1 · Approved', tone: 'live' },
  { label: 'Day 2 · Approved', tone: 'live' },
  { label: 'Day 3 · Approved', tone: 'live' },
  { label: 'Day 4 · Draft', tone: 'current' },
  { label: 'Day 5' },
  { label: 'Day 6' },
  { label: 'Day 7' },
  { label: 'Day 8' },
  { label: 'Day 9' },
]

const chipTone: Record<NonNullable<DayChip['tone']> | 'default', React.CSSProperties> = {
  default: { background: 'var(--paper)', borderColor: 'var(--line)' },
  live: { background: 'var(--tint-green)', borderColor: 'var(--tint-green)' },
  current: { background: 'var(--ink)', borderColor: 'var(--ink)', color: 'var(--paper)' },
  rest: { background: 'transparent', borderStyle: 'dashed', borderColor: 'var(--line-dashed)', color: 'var(--ink-soft)' },
}

type Question = {
  n: number
  subject: Subject
  tag: string
  text: string
  answers: React.ReactNode
  hint?: string
}

const questions: Question[] = [
  {
    n: 1,
    subject: 'maths',
    tag: 'Learning · Maths',
    text: 'A Christmas tree has 4 rows of lights with 12 bulbs in each row. How many bulbs?',
    answers: (
      <>
        <b>✓ 48</b> · 16 · 36 · 52
      </>
    ),
    hint: 'Hint: 4 groups of 12',
  },
  {
    n: 2,
    subject: 'english',
    tag: 'Learning · English',
    text: 'Which word means the opposite of "generous"?',
    answers: (
      <>
        <b>✓ Selfish</b> · Kind · Happy · Giving
      </>
    ),
    hint: "Hint: someone who doesn't share",
  },
  {
    n: 3,
    subject: 'science',
    tag: 'Learning · General knowledge',
    text: 'What is the capital city of Nigeria?',
    answers: (
      <>
        <b>✓ Abuja</b> · Lagos · Kano · Ibadan
      </>
    ),
    hint: 'Hint: where Great Proof Schools is!',
  },
  {
    n: 4,
    subject: 'fun',
    tag: 'Fun · star for playing',
    text: 'If you could have any pet, which would you choose?',
    answers: (
      <>
        Dog · Parrot · Tortoise · Cat <span className="muted">(no wrong answer)</span>
      </>
    ),
  },
  {
    n: 5,
    subject: 'fun',
    tag: 'Fun · star for playing',
    text: "Riddle: What has keys but can't open a door?",
    answers: (
      <>
        Answer shown the next day: <b>a piano</b>
      </>
    ),
  },
]

export default function Questions() {
  const [group, setGroup] = useState<'rising' | 'shining'>('shining')

  return (
    <>
      <AdminHeader bold="Daily questions" light="Day 4">
        <Link to="/quiz" className="btn">
          Preview as a child
        </Link>
        <button type="button" className="btn">
          + Add question
        </button>
        <button type="button" className="btn btn--dark">
          Approve Day 4
        </button>
      </AdminHeader>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {days.map((d) => (
          <span
            key={d.label}
            style={{
              padding: '9px 14px',
              borderRadius: 14,
              border: '1.5px solid',
              fontSize: 13,
              fontWeight: 500,
              ...chipTone[d.tone ?? 'default'],
            }}
          >
            {d.label}
          </span>
        ))}
      </div>

      <div
        className="card"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 14px 12px 12px',
          borderRadius: 22,
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="chip chip--fill chip--orange"
            aria-pressed={group === 'rising'}
            onClick={() => setGroup('rising')}
          >
            Rising Stars (3–6)
          </button>
          <button
            type="button"
            className="chip chip--fill chip--orange"
            aria-pressed={group === 'shining'}
            onClick={() => setGroup('shining')}
          >
            Shining Stars (7–12)
          </button>
        </div>
        <span style={{ fontSize: 13 }}>
          <b>Draft</b> · each child sees these on their Day 4 · 3 learning + 2 fun
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        {questions.map((q) => (
          <article key={q.n} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <img src={subjects[q.subject].icon} alt="" width={32} height={32} />
                <span className={`pill pill--strong ${subjects[q.subject].tint}`}>
                  {q.n} · {q.tag}
                </span>
              </div>
              <button type="button" className="btn btn--sm" aria-label={`Edit question ${q.n}`}>
                Edit
              </button>
            </div>
            <span style={{ fontWeight: 600, fontSize: 15, lineHeight: 1.45 }}>{q.text}</span>
            <span style={{ fontSize: 14 }}>{q.answers}</span>
            {q.hint && (
              <span className="muted" style={{ fontSize: 12 }}>
                {q.hint}
              </span>
            )}
          </article>
        ))}
      </div>
    </>
  )
}
