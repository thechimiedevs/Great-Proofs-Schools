import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { initialOf, useSession } from '../session'
import { Avatar } from './ui'

/** The child's avatar; tapping it opens a small menu with Log out. */
export default function ProfileMenu() {
  const { player, setPlayer } = useSession()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  // Close on a tap outside or Escape, returning focus to the avatar.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!player) return null

  const logOut = () => {
    setPlayer(null)
    navigate('/login', { replace: true })
  }

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${player.nickname}: open profile menu`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((o) => !o)}
        style={{ padding: 0, border: 'none', background: 'none', borderRadius: '50%', display: 'flex' }}
      >
        <Avatar letter={initialOf(player)} />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Profile"
          className="card"
          style={{
            position: 'absolute',
            top: 54,
            left: 0,
            zIndex: 10,
            minWidth: 220,
            padding: 8,
            borderRadius: 22,
            boxShadow: '0 12px 32px rgba(21, 23, 28, 0.16)',
          }}
        >
          <div style={{ padding: '10px 12px 12px', borderBottom: '1.5px solid var(--line-soft)', marginBottom: 6 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{player.nickname}</div>
            <div className="muted" style={{ fontSize: 12 }}>
              {player.firstName ? `${player.firstName} · ` : ''}
              {player.group}
            </div>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={logOut}
            autoFocus
            style={{
              width: '100%',
              minHeight: 44,
              padding: '0 12px',
              border: 'none',
              borderRadius: 14,
              background: 'var(--fill)',
              fontWeight: 600,
              fontSize: 14,
              textAlign: 'left',
            }}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
