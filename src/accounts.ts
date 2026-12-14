/**
 * Family accounts: a parent plus the children they registered, each with a PIN.
 *
 * - One account per phone number, and per email when one is given.
 * - Log in = the parent's phone number + one child's 4-digit PIN. The PIN says
 *   which child is playing, so PINs must differ between children in a family.
 *
 * Stored in this browser's localStorage until the programme has a server, so
 * accounts (and the duplicate checks) only cover this device. PINs and the
 * parent password are salted PBKDF2 hashes, never plain text. Keep every
 * read/write behind these functions so a real API can replace them.
 */

export type AgeGroup = 'Rising Star' | 'Shining Star'

export type Child = {
  id: string
  firstName: string
  nickname: string
  group: AgeGroup
  pin: Secret
  /** Day 1 of this child's programme: the day the account was created. */
  startedAt: string
}

export type Family = {
  id: string
  parentName: string
  /** As the parent typed it, for display. Compare with normalizePhone(). */
  whatsapp: string
  email?: string
  password: Secret
  consent: { storeData: true; championsList: boolean; news: boolean }
  createdAt: string
  children: Child[]
  /** Failed log-ins since the last success, and when a lock-out ends. */
  failedAttempts?: number
  lockedUntil?: number
}

type Secret = { salt: string; hash: string }

export type NewChild = { firstName: string; nickname: string; group: AgeGroup; pin: string }
export type NewFamily = {
  parentName: string
  whatsapp: string
  email?: string
  password: string
  championsList: boolean
  news: boolean
  children: NewChild[]
}

export const MAX_ATTEMPTS = 5
export const LOCK_MINUTES = 5

const STORAGE_KEY = 'brainboost.families'

// ---------- storage ----------

function readAll(): Family[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? resetProgressOnce(JSON.parse(raw) as Family[]) : []
  } catch {
    return []
  }
}

/**
 * One-off clean start for accounts made before per-child days existed.
 * The first time this version runs on a device, every child already
 * registered there restarts at Day 1 today and any log-in lock is cleared.
 * Bump PROGRESS_RESET to do it again; accounts created afterwards are untouched.
 */
const PROGRESS_RESET = '2026-12-14'
const RESET_KEY = 'brainboost.progressReset'

function resetProgressOnce(families: Family[]): Family[] {
  if (localStorage.getItem(RESET_KEY) === PROGRESS_RESET) return families
  const now = new Date().toISOString()
  for (const f of families) {
    f.failedAttempts = 0
    f.lockedUntil = undefined
    for (const c of f.children) c.startedAt = now
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(families))
  localStorage.setItem(RESET_KEY, PROGRESS_RESET)
  return families
}

function writeAll(families: Family[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(families))
}

// ---------- normalising ----------

/**
 * Digits only, with Nigerian numbers in international form, so
 * "0803 000 0000", "+234 803 000 0000" and "2348030000000" are the same.
 */
export function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('0')) return '234' + digits.slice(1)
  if (digits.length === 13 && digits.startsWith('2340')) return '234' + digits.slice(4)
  return digits
}

export const isValidPhone = (phone: string) => {
  const n = normalizePhone(phone)
  return n.length >= 10 && n.length <= 15
}

export const normalizeEmail = (email: string) => email.trim().toLowerCase()
export const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
export const isValidPin = (pin: string) => /^\d{4}$/.test(pin)

// ---------- hashing ----------

const toHex = (buf: ArrayBuffer | Uint8Array) =>
  Array.from(buf instanceof Uint8Array ? buf : new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')

const fromHex = (hex: string) => new Uint8Array(hex.match(/../g)!.map((h) => parseInt(h, 16)))

async function derive(value: string, saltHex: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(value), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: fromHex(saltHex), iterations: 150_000 },
    key,
    256,
  )
  return toHex(bits)
}

async function makeSecret(value: string): Promise<Secret> {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  return { salt, hash: await derive(value, salt) }
}

async function matches(value: string, secret: Secret) {
  return (await derive(value, secret.salt)) === secret.hash
}

// ---------- duplicate checks ----------

const findByPhone = (families: Family[], phone: string) =>
  families.find((f) => normalizePhone(f.whatsapp) === normalizePhone(phone))

export function phoneTaken(phone: string) {
  return !!findByPhone(readAll(), phone)
}

export function emailTaken(email: string) {
  const e = normalizeEmail(email)
  return !!e && readAll().some((f) => f.email && normalizeEmail(f.email) === e)
}

export class DuplicateAccountError extends Error {
  field: 'whatsapp' | 'email'
  constructor(field: 'whatsapp' | 'email') {
    super(`An account already uses this ${field === 'email' ? 'email' : 'phone number'}.`)
    this.field = field
  }
}

// ---------- public API ----------

export async function registerFamily(input: NewFamily): Promise<Family> {
  // Checked again here, not only in the form, so a double submit can't slip through.
  if (phoneTaken(input.whatsapp)) throw new DuplicateAccountError('whatsapp')
  if (input.email && emailTaken(input.email)) throw new DuplicateAccountError('email')

  const createdAt = new Date().toISOString()
  const children: Child[] = []
  for (const c of input.children) {
    children.push({
      id: crypto.randomUUID(),
      firstName: c.firstName.trim(),
      nickname: c.nickname.trim(),
      group: c.group,
      pin: await makeSecret(c.pin),
      startedAt: createdAt,
    })
  }
  const family: Family = {
    id: crypto.randomUUID(),
    parentName: input.parentName.trim(),
    whatsapp: input.whatsapp.trim(),
    email: input.email ? normalizeEmail(input.email) || undefined : undefined,
    password: await makeSecret(input.password),
    consent: { storeData: true, championsList: input.championsList, news: input.news },
    createdAt,
    children,
    failedAttempts: 0,
  }
  writeAll([...readAll(), family])
  return family
}

export type LoginResult =
  | { ok: true; child: Child }
  | { ok: false; reason: 'no-match'; attemptsLeft?: number }
  | { ok: false; reason: 'locked'; until: number }

/** Phone number + PIN. The PIN picks which of the family's children is playing. */
export async function logIn(phone: string, pin: string): Promise<LoginResult> {
  const families = readAll()
  const family = findByPhone(families, phone)
  // Same answer for an unknown number as for a wrong PIN, so the form
  // doesn't reveal which phone numbers have accounts.
  if (!family) return { ok: false, reason: 'no-match' }

  const now = Date.now()
  if (family.lockedUntil && family.lockedUntil > now) return { ok: false, reason: 'locked', until: family.lockedUntil }

  for (const child of family.children) {
    if (await matches(pin, child.pin)) {
      family.failedAttempts = 0
      family.lockedUntil = undefined
      writeAll(families)
      return { ok: true, child }
    }
  }

  family.failedAttempts = (family.failedAttempts ?? 0) + 1
  if (family.failedAttempts >= MAX_ATTEMPTS) {
    family.failedAttempts = 0
    family.lockedUntil = now + LOCK_MINUTES * 60_000
    writeAll(families)
    return { ok: false, reason: 'locked', until: family.lockedUntil }
  }
  writeAll(families)
  return { ok: false, reason: 'no-match', attemptsLeft: MAX_ATTEMPTS - family.failedAttempts }
}

/** When a child's Day 1 was (falls back to the account date for older records). */
export function startDateOf(childId: string): string | null {
  for (const f of readAll()) {
    const c = f.children.find((x) => x.id === childId)
    if (c) return c.startedAt ?? f.createdAt
  }
  return null
}

// ---------- remembered phone number ----------

const LAST_PHONE_KEY = 'brainboost.lastPhone'

/** The number used for the last log-in on this device, so children don't retype it. */
export function lastPhone() {
  try {
    return localStorage.getItem(LAST_PHONE_KEY) ?? ''
  } catch {
    return ''
  }
}

export function rememberPhone(phone: string) {
  try {
    localStorage.setItem(LAST_PHONE_KEY, phone.trim())
  } catch {
    /* storage unavailable */
  }
}
