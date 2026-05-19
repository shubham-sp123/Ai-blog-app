import postgres from 'postgres'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { seedInitialPosts } from './seedPosts'

let client
let setupPromise
let localEnv

function parseLocalEnv() {
  if (localEnv) return localEnv

  localEnv = {}
  const envPath = join(process.cwd(), 'src', '.env')

  if (!existsSync(envPath)) return localEnv

  const contents = readFileSync(envPath, 'utf8')

  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim()

    if (!trimmed || trimmed.startsWith('#')) continue

    const separatorIndex = trimmed.indexOf('=')
    if (separatorIndex === -1) continue

    const key = trimmed.slice(0, separatorIndex).trim()
    const value = trimmed
      .slice(separatorIndex + 1)
      .trim()
      .replace(/^["']|["']$/g, '')

    localEnv[key] = value
  }

  return localEnv
}

function getEnv(name) {
  return process.env[name] || parseLocalEnv()[name]
}

export function getSql() {
  const connectionString =
    getEnv('POSTGRES_URL') ||
    getEnv('DATABASE_URL') ||
    getEnv('POSTGRES_PRISMA_URL') ||
    getEnv('POSTGRES_URL_NON_POOLING') ||
    getEnv('DATABASE_URL_UNPOOLED')

  if (!connectionString) {
    throw new Error('Missing POSTGRES_URL or DATABASE_URL environment variable')
  }

  if (!client) {
    client = postgres(connectionString, {
      max: 5,
      ssl: connectionString.includes('localhost') ? false : 'require',
    })
  }

  return client
}

export async function ensureDatabase() {
  if (!setupPromise) {
    const sql = getSql()

    setupPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `

      await sql`
        CREATE TABLE IF NOT EXISTS posts (
          slug TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          featured_image TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'active',
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `

      await sql`
        CREATE TABLE IF NOT EXISTS sessions (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          token_hash TEXT NOT NULL UNIQUE,
          expires_at TIMESTAMPTZ NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `

      await seedInitialPosts(sql)
    })()
  }

  await setupPromise
}
