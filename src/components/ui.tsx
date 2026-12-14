import { Link, type LinkProps } from 'react-router-dom'
import { ChevronLeft } from './Icons'

/** Fixed-width phone column used by every child/parent screen. */
export function Phone({ children }: { children: React.ReactNode }) {
  return <div className="phone">{children}</div>
}

/** Bold first line + regular second line, the signature Option B heading. */
export function Title({
  bold,
  light,
  as: Tag = 'h1',
  className = '',
  style,
}: {
  bold: string
  light?: string
  as?: 'h1' | 'h2'
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <Tag className={`title ${className}`} style={style}>
      {bold}
      {light && (
        <>
          <br />
          <span>{light}</span>
        </>
      )}
    </Tag>
  )
}

export function Wordmark({ suffix }: { suffix?: string }) {
  return (
    <span className="wordmark">
      <b>Brain</b>Boost{suffix ? ` ${suffix}` : ''}
    </span>
  )
}

export function TopBar({ back, right }: { back: string; right?: React.ReactNode }) {
  return (
    <div className="topbar">
      <Link to={back} aria-label="Back" className="icon-link">
        <ChevronLeft />
      </Link>
      {right}
    </div>
  )
}

/** Large black call-to-action used at the foot of most phone screens. */
export function Cta({
  children,
  icon,
  center,
  ...rest
}: LinkProps & { icon?: React.ReactNode; center?: boolean }) {
  return (
    <Link className={`cta${center ? ' cta--center' : ''}`} {...rest}>
      {children}
      {icon}
    </Link>
  )
}

export function ProgressRing({
  size,
  value,
  track = 'var(--line)',
  color = 'var(--ink)',
  children,
  fontSize = 20,
}: {
  size: number
  /** 0 – 1 */
  value: number
  track?: string
  color?: string
  children?: React.ReactNode
  fontSize?: number
}) {
  const c = size / 2
  const r = c - 4
  const circ = 2 * Math.PI * r
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={c} cy={c} r={r} fill="none" stroke={track} strokeWidth={4} />
        {value > 0 && (
          <circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={`${circ * value} ${circ}`}
            transform={`rotate(-90 ${c} ${c})`}
          />
        )}
      </svg>
      <div className="ring__core" style={{ fontSize }}>
        {children}
      </div>
    </div>
  )
}

export function Avatar({
  letter,
  size = 44,
  bg = 'var(--tint-peach)',
  fontSize,
}: {
  letter: string
  size?: number
  bg?: string
  fontSize?: number
}) {
  return (
    <span className="avatar" style={{ width: size, height: size, background: bg, fontSize }} aria-hidden="true">
      {letter}
    </span>
  )
}
