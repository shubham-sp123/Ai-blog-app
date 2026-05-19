import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import crypto from 'node:crypto'
import { createSession, publicUser } from '../../../../lib/auth'
import { ensureDatabase, getSql } from '../../../../lib/db'

export const runtime = 'nodejs'

export async function POST(request) {
  try {
    const { name, email, password } = await request.json()

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 })
    }

    await ensureDatabase()

    const sql = getSql()
    const userId = crypto.randomUUID()
    const passwordHash = await bcrypt.hash(password, 12)
    const users = await sql`
      INSERT INTO users (id, name, email, password_hash)
      VALUES (${userId}, ${name.trim()}, ${email.trim().toLowerCase()}, ${passwordHash})
      RETURNING id, name, email
    `

    await createSession(users[0].id)

    return NextResponse.json({ user: publicUser(users[0]) }, { status: 201 })
  } catch (error) {
    if (error?.code === '23505') {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 })
    }

    console.error('signup error', error)
    return NextResponse.json({ error: 'Could not create account' }, { status: 500 })
  }
}
