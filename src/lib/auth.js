import { cookies } from 'next/headers'
import crypto from 'node:crypto'
import { ensureDatabase, getSql } from './db'

export const SESSION_COOKIE = 'blog_session'

export function publicUser(user) {
  if (!user) return null

  return {
    $id: user.id,
    name: user.name,
    email: user.email,
  }
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex')
}

export async function createSession(userId) {
  await ensureDatabase()

  const sql = getSql()
  const token = crypto.randomBytes(32).toString('hex')
  const tokenHash = hashToken(token)
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
  const sessionId = crypto.randomUUID()

  await sql`
    INSERT INTO sessions (id, user_id, token_hash, expires_at)
    VALUES (${sessionId}, ${userId}, ${tokenHash}, ${expiresAt})
  `

  const cookieStore = await cookies()
  cookieStore.set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  })
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value

  if (!token) return null

  await ensureDatabase()

  const sql = getSql()
  const tokenHash = hashToken(token)
  const users = await sql`
    SELECT users.id, users.name, users.email
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ${tokenHash}
      AND sessions.expires_at > NOW()
    LIMIT 1
  `

  return users[0] || null
}

export async function requireUser() {
  const user = await getCurrentUser()

  if (!user) {
    return { error: 'Unauthorized', status: 401 }
  }

  return { user }
}

export async function clearSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value

  if (token) {
    await ensureDatabase()
    await getSql()`DELETE FROM sessions WHERE token_hash = ${hashToken(token)}`
  }

  cookieStore.delete(SESSION_COOKIE)
}
