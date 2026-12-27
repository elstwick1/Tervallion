/** Input parsing and validation helpers — all server-side, parameterized queries only. */

export function str(v: unknown, max = 4000): string {
  if (typeof v !== 'string') return ''
  return v.trim().slice(0, max)
}

export function optStr(v: unknown, max = 4000): string | null {
  const s = str(v, max)
  return s.length ? s : null
}

export function oneOf<T extends readonly string[]>(v: unknown, allowed: T, fallback: T[number]): T[number] {
  const s = typeof v === 'string' ? v.trim().toUpperCase() : ''
  return (allowed as readonly string[]).includes(s) ? (s as T[number]) : fallback
}

export function slugify(v: string): string {
  return v.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80)
}

const EMAIL_RE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[A-Za-z]{2,24}$/

export function isEmail(v: string): boolean {
  return EMAIL_RE.test(v)
}

/** Returns an error string, or null when valid. */
export function validateInquiry(input: { category: string; name: string; email: string; message: string; consent: boolean }): string | null {
  if (!input.email) return 'Email is required.'
  if (!isEmail(input.email)) return 'Please enter a valid email address.'
  if (!input.message) return 'A message is required.'
  if (input.message.length < 10) return 'Please write at least 10 characters.'
  if (input.message.length > 4000) return 'Message is too long (4000 characters max).'
  if (input.name && input.name.length > 120) return 'Name is too long.'
  if (!input.consent) return 'Please confirm the consent checkbox so we can reply.'
  return null
}

export function isHttpUrl(v: string): boolean {
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}
