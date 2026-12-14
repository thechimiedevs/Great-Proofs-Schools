/**
 * Family accounts: a parent plus the children they registered, each with a PIN.
 *
 * Stored in this browser's localStorage until the programme has a server, so a
 * child can only log in on the device their parent registered them on. PINs and
 * the parent password are stored as salted PBKDF2 hashes, never as plain text.
 * Keep every read/write behind these functions so a real API can replace them.
 */

export type AgeGroup = 'Rising Star' | 'Shining Star'

export type Child = {
  id: string
  firstName: string
  nickname: string
  group: AgeGroup
  pin: Secret
  /** Failed PIN attempts since the last success, and when a lock-out ends. */
  failedAttempts: number
  lockedUntil?: number
}

export type Family = {
  id: string
  parentName: string
  whatsapp: string
  email?: string
  password: Secret
  consent: { storeData: true; championsList: boolean; news: boolean }
  createdAt: string
  children: Child[]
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
    return raw ? (JSON.parse(raw) as Family[]) : []
  } catch {
    return []
  }
}

function writeAll(families: Family[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(families))
}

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

// ---------- validation ----------

export const isValidPin = (pin: string) => /^\d{4}$/.test(pin)

const norm = (s: string) => s.trim().toLowerCase()

/** True if a child on this device already uses this nickname. */
export function nicknameTaken(nickname: string) {
  return readAll().some((f) => f.children.some((c) => norm(c.nickname) === norm(nickname)))
}

// ---------- public API ----------

export async function registerFamily(input: NewFamily): Promise<Family> {
  const children: Child[] = []
  for (const c of input.children) {
    children.push({
      id: crypto.randomUUID(),
      firstName: c.firstName.trim(),
      nickname: c.nickname.trim(),
      group: c.group,
      pin: await makeSecret(c.pin),
      failedAttempts: 0,
    })
  }
  const family: Family = {
    id: crypto.randomUUID(),
    parentName: input.parentName.trim(),
    whatsapp: input.whatsapp.trim(),
    email: input.email?.trim() || undefined,
    password: await makeSecret(input.password),
    consent: { storeData: true, championsList: input.championsList, news: input.news },
    createdAt: new Date().toISOString(),
    children,
  }
  writeAll([...readAll(), family])
  return family
}

/** Every child registered on this device, for the "Who's playing today?" list. */
export function listChildren(): Child[] {
  return readAll().flatMap((f) => f.children)
}

export type PinResult =
  | { ok: true; child: Child }
  | { ok: false; reason: 'wrong'; attemptsLeft: number }
  | { ok: false; reason: 'locked'; until: number }
  | { ok: false; reason: 'unknown' }

export async function checkPin(childId: string, pin: string): Promise<PinResult> {
  const families = readAll()
  const child = families.flatMap((f) => f.children).find((c) => c.id === childId)
  if (!child) return { ok: false, reason: 'unknown' }

  const now = Date.now()
  if (child.lockedUntil && child.lockedUntil > now) return { ok: false, reason: 'locked', until: child.lockedUntil }

  if (await matches(pin, child.pin)) {
    child.failedAttempts = 0
    child.lockedUntil = undefined
    writeAll(families)
    return { ok: true, child }
  }

  child.failedAttempts += 1
  if (child.failedAttempts >= MAX_ATTEMPTS) {
    child.failedAttempts = 0
    child.lockedUntil = now + LOCK_MINUTES * 60_000
    writeAll(families)
    return { ok: false, reason: 'locked', until: child.lockedUntil }
  }
  writeAll(families)
  return { ok: false, reason: 'wrong', attemptsLeft: MAX_ATTEMPTS - child.failedAttempts }
}
