import { ACCESS_CODES, SESSION_DAYS, STORAGE_KEYS } from '../config'

export interface Session {
  code: string
  loggedInAt: number
  expiresAt: number
}

export function loginWithCode(code: string): { ok: true } | { ok: false; error: string } {
  const normalized = code.trim().toUpperCase()
  if (!normalized) return { ok: false, error: 'Masukkan kode akses.' }
  const valid = ACCESS_CODES.map((c) => c.toUpperCase()).includes(normalized)
  if (!valid) return { ok: false, error: 'Kode akses salah. Coba lagi.' }
  const now = Date.now()
  const session: Session = {
    code: normalized,
    loggedInAt: now,
    expiresAt: now + SESSION_DAYS * 24 * 60 * 60 * 1000,
  }
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session))
  return { ok: true }
}

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.session)
    if (!raw) return null
    const session = JSON.parse(raw) as Session
    if (Date.now() > session.expiresAt) {
      logout()
      return null
    }
    return session
  } catch {
    return null
  }
}

export function isLoggedIn(): boolean {
  return getSession() !== null
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEYS.session)
}
