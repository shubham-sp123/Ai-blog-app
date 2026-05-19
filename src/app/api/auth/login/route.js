import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import { createSession, publicUser } from '../../../../lib/auth'
import { ensureDatabase, getSql } from '../../../../lib/db'

export const runtime = 'nodejs'

export async function POST(request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    await ensureDatabase()

    const users = await getSql()`
      SELECT id, name, email, password_hash
      FROM users
      WHERE email = ${email.trim().toLowerCase()}
      LIMIT 1
    `
    const user = users[0]

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
    }

    await createSession(user.id)

    return NextResponse.json({ user: publicUser(user) })
  } catch (error) {
    console.error('login error', error)
    return NextResponse.json({ error: 'Could not sign in' }, { status: 500 })
  }
}
