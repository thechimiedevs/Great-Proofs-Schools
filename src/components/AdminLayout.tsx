import { NavLink, Outlet } from 'react-router-dom'
import { img } from '../assets'
import { Avatar, Wordmark } from './ui'

const links = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/questions', label: 'Daily questions' },
  { to: '/admin/children', label: 'Children & parents' },
  { to: '/admin/inbox', label: 'Inbox', badge: 7 },
  { to: '/admin/certificates', label: 'Certificates' },
  { to: '/admin/staff', label: 'Staff & activity log' },
]

export default function AdminLayout() {
  return (
    <div className="admin">
      <nav className="admin-nav" aria-label="Admin">
        <img src={img.logo} alt="Great Proof Schools" className="admin-nav__logo" />
        <div className="admin-nav__name">
          <Wordmark suffix="admin" />
        </div>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className="admin-nav__link">
            {l.label}
            {l.badge ? (
              <span className="badge" aria-label={`${l.badge} waiting`}>
                {l.badge}
              </span>
            ) : null}
          </NavLink>
        ))}
        <div className="admin-user">
          <Avatar letter="B" size={38} bg="var(--tint-orange)" />
          <span>
            <b>Mrs Bello</b>
            <br />
            Programme admin
          </span>
        </div>
      </nav>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}

/** Page heading + action buttons row shared by admin pages. */
export function AdminHeader({
  bold,
  light,
  children,
}: {
  bold: string
  light: string
  children?: React.ReactNode
}) {
  return (
    <div className="admin-head">
      <h1 className="title">
        {bold}
        <br />
        <span>{light}</span>
      </h1>
      {children && <div className="actions">{children}</div>}
    </div>
  )
}
