import { getCookie, setCookie, deleteCookie } from 'hono/cookie'
import type { Context } from 'hono'
import type { Bindings } from './types'

/**
 * Founder-only session handling.
 *
 * Local/single-operator strategy: a password (ADMIN_PASSWORD secret) creates a
 * short-lived, HMAC-signed session cookie. The signing key is SESSION_SECRET.
 * If either secret is missing, admin login is DISABLED (default deny) — the
 * code never falls back to a hardcoded production credential.
 *
 * Production path for multi-user Google sign-in is Clerk (documented in
 * docs/architecture/security-privacy.md); this module is the integration
 * boundary that a Clerk-verified identity would map into.
 */

export const SESSION_COOKIE = 'tv_session'
const SESSION_TTL_SECONDS = 60 * 60 * 8 // 8 hours

const enc = new TextEncoder()

function b64url(bytes: Uint8Array): string {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function unb64url(s: string): Uint8Array {
  const pad = s.length % 4 === 0 ? '' : '='.repeat(4 - (s.length % 4))
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + pad)
  const out = new Uint8Array(b.length)
  for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i)
  return out
}

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data))
  return b64url(new Uint8Array(sig))
}

/** Constant-time string comparison. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

async function sha256Hex(s: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', enc.encode(s))
  return Array.from(new Uint8Array(d)).map((x) => x.toString(16).padStart(2, '0')).join('')
}

export function adminConfigured(bindings: Bindings): boolean {
  return Boolean(bindings.ADMIN_PASSWORD && bindings.SESSION_SECRET &&
    bindings.ADMIN_PASSWORD.length >= 8 && bindings.SESSION_SECRET.length >= 16)
}

export async function verifyPassword(candidate: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([sha256Hex(candidate), sha256Hex(expected)])
  return safeEqual(a, b)
}

export async function issueSession(c: Context<{ Bindings: Bindings }>): Promise<string> {
  const secret = c.env.SESSION_SECRET as string
  const payload = { sub: 'founder', iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS }
  const payloadB64 = b64url(enc.encode(JSON.stringify(payload)))
  const sig = await hmac(secret, payloadB64)
  const token = `${payloadB64}.${sig}`
  setCookie(c, SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'Lax',
    secure: new URL(c.req.url).protocol === 'https:',
    path: '/',
    maxAge: SESSION_TTL_SECONDS
  })
  return token
}

export type SessionInfo = { valid: boolean; exp?: number; csrf?: string }

export async function readSession(c: Context<{ Bindings: Bindings }>): Promise<SessionInfo> {
  const secret = c.env.SESSION_SECRET
  if (!secret) return { valid: false }
  const token = getCookie(c, SESSION_COOKIE)
  if (!token) return { valid: false }
  const [payloadB64, sig] = token.split('.')
  if (!payloadB64 || !sig) return { valid: false }
  const expected = await hmac(secret, payloadB64)
  if (!safeEqual(sig, expected)) return { valid: false }
  try {
    const payload = JSON.parse(new TextDecoder().decode(unb64url(payloadB64))) as { sub: string; exp: number }
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return { valid: false }
    if (payload.sub !== 'founder') return { valid: false }
    return { valid: true, exp: payload.exp, csrf: await hmac(secret, 'csrf:' + payloadB64) }
  } catch {
    return { valid: false }
  }
}

export async function verifyCsrf(c: Context<{ Bindings: Bindings }>, submitted: string | null | undefined): Promise<boolean> {
  const s = await readSession(c)
  if (!s.valid || !s.csrf || !submitted) return false
  return safeEqual(s.csrf, submitted)
}

export function clearSession(c: Context<{ Bindings: Bindings }>) {
  deleteCookie(c, SESSION_COOKIE, { path: '/' })
}

/** Call after a successful admin login; also creates the CSRF handle for that session. */
export async function currentCsrf(c: Context<{ Bindings: Bindings }>): Promise<string> {
  const s = await readSession(c)
  return s.csrf ?? ''
}
