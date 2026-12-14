import { createContext, useCallback, useContext, useState } from 'react'

/** The child currently playing on this device. */
export type Player = {
  childId: string
  nickname: string
  firstName?: string
  group: 'Rising Star' | 'Shining Star'
}

const STORAGE_KEY = 'brainboost.player'

type Session = {
  player: Player | null
  setPlayer: (p: Player | null) => void
}

const SessionContext = createContext<Session | null>(null)

function load(): Player | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const p = raw ? (JSON.parse(raw) as Player) : null
    // Sessions from before accounts existed have no childId: make them log in again.
    return p?.childId ? p : null
  } catch {
    return null
  }
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [player, setPlayerState] = useState<Player | null>(load)

  const setPlayer = useCallback((p: Player | null) => {
    setPlayerState(p)
    try {
      if (p) localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* storage unavailable: keep it in memory only */
    }
  }, [])

  return <SessionContext.Provider value={{ player, setPlayer }}>{children}</SessionContext.Provider>
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>')
  return ctx
}

/** Initial shown in the child's avatar circle. */
export function initialOf(p: { nickname: string } | null) {
  return (p?.nickname.trim()[0] ?? '?').toUpperCase()
}
