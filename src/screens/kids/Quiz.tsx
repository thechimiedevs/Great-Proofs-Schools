import { useState } from 'react'
import { img } from '../../assets'
import { ArrowRight, Bulb } from '../../components/Icons'
import { Cta, Phone, Title, TopBar } from '../../components/ui'

const options = ['₦250', '₦350', '₦200', '₦300']
const letters = ['A', 'B', 'C', 'D']
const current = 2
const total = 5

export default function Quiz() {
  const [picked, setPicked] = useState(0)
  const [hint, setHint] = useState(false)

  return (
    <Phone>
      <TopBar
        back="/days"
        right={
          <div style={{ display: 'flex', gap: 6 }} role="img" aria-label={`Question ${current} of ${total}`}>
            {Array.from({ length: total }, (_, i) => {
              const n = i + 1
              const active = n === current
              return (
                <span
                  key={n}
                  style={{
                    width: active ? 22 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: active ? 'var(--orange)' : n < current ? 'var(--ink)' : 'var(--line)',
                  }}
                />
              )
            })}
          </div>
        }
      />

      <div className="hero-row" style={{ gap: 14, padding: '16px 28px 0' }}>
        <img src={img.maths} alt="" width={62} height={62} />
        <Title bold="Maths" light={`question ${current} of ${total}`} />
      </div>

      <div className="bg-orange" style={{ margin: '22px 22px 0', padding: '24px 22px', borderRadius: 34 }}>
        <p style={{ margin: 0, fontWeight: 600, fontSize: 19, lineHeight: 1.45 }}>
          Tolu has ₦500. She buys a pencil for ₦150 and an eraser for ₦100. How much money is left?
        </p>
        {hint && (
          <p style={{ margin: '10px 0 0', fontSize: 14 }}>Hint: take away both prices from ₦500.</p>
        )}
      </div>

      <div role="radiogroup" aria-label="Answers" style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '18px 22px 0' }}>
        {options.map((opt, i) => {
          const on = picked === i
          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setPicked(i)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                height: 64,
                padding: '0 18px',
                borderRadius: 24,
                background: on ? 'var(--blue)' : 'var(--paper)',
                border: `1.5px solid ${on ? 'var(--blue)' : 'var(--line)'}`,
                fontWeight: 600,
                fontSize: 18,
                textAlign: 'left',
              }}
            >
              <span
                className="avatar"
                style={{
                  width: 34,
                  height: 34,
                  fontSize: 14,
                  fontWeight: 600,
                  background: on ? 'var(--ink)' : 'var(--fill)',
                  color: on ? 'var(--paper)' : 'var(--ink)',
                }}
              >
                {letters[i]}
              </span>
              {opt}
            </button>
          )
        })}
      </div>

      <div className="push-bottom" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '24px 22px 32px' }}>
        <button
          type="button"
          aria-label="Get a hint"
          aria-pressed={hint}
          onClick={() => setHint((h) => !h)}
          style={{
            width: 64,
            height: 64,
            flex: 'none',
            borderRadius: 22,
            border: '1.5px solid var(--line)',
            background: hint ? 'var(--tint-yellow)' : 'var(--paper)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Bulb stroke="var(--ink)" />
        </button>
        <Cta to="/locked-in" icon={<ArrowRight />} style={{ flex: 1 }}>
          Lock in answer
        </Cta>
      </div>
    </Phone>
  )
}
