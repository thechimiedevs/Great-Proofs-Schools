import { startDateOf } from './accounts'
import { useSession } from './session'

/**
 * Each child runs their own programme: Day 1 is the day their account was
 * created, and one new day opens each calendar day after that.
 */
export const PROGRAMME_DAYS = 9

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

/** 1 on the day the account was created, 2 the next day, and so on (not capped). */
export function dayNumber(startedAt: string | Date, now = new Date()) {
  const ms = startOfDay(now).getTime() - startOfDay(new Date(startedAt)).getTime()
  return Math.max(1, Math.round(ms / 86_400_000) + 1)
}

export type Programme = {
  /** Today's programme day, 1 – PROGRAMME_DAYS. */
  day: number
  /** True once every day has opened (the child can still catch up). */
  allOpen: boolean
  /** True after the last day has passed. */
  finished: boolean
  totalDays: number
}

export function programmeFor(startedAt: string | Date, now = new Date()): Programme {
  const raw = dayNumber(startedAt, now)
  return {
    day: Math.min(raw, PROGRAMME_DAYS),
    allOpen: raw >= PROGRAMME_DAYS,
    finished: raw > PROGRAMME_DAYS,
    totalDays: PROGRAMME_DAYS,
  }
}

/** The logged-in child's programme, or null when nobody is logged in. */
export function useProgramme(): Programme | null {
  const { player } = useSession()
  if (!player) return null
  return programmeFor(startDateOf(player.childId) ?? new Date())
}
