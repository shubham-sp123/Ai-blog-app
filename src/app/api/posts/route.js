import { NextResponse } from 'next/server'
import { requireUser } from '../../../lib/auth'
import { ensureDatabase, getSql } from '../../../lib/db'
import { publicPost } from '../../../lib/posts'

export const runtime = 'nodejs'

export async function GET(request) {
  try {
    await ensureDatabase()

    const { searchParams } = new URL(request.url)
    const includeAll = searchParams.get('all') === 'true'
    const posts = includeAll
      ? await getSql()`SELECT * FROM posts ORDER BY created_at DESC`
      : await getSql()`SELECT * FROM posts WHERE status = 'active' ORDER BY created_at DESC`

    return NextResponse.json({ documents: posts.map(publicPost) })
  } catch (error) {
    console.error('list posts error', error)
    return NextResponse.json({ error: 'Could not load posts' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const auth = await requireUser()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const { title, slug, content, featuredImage, status = 'active' } = await request.json()

    if (!title || !slug || !content || !featuredImage) {
      return NextResponse.json({ error: 'Title, slug, content, and image are required' }, { status: 400 })
    }

    await ensureDatabase()

    const posts = await getSql()`
      INSERT INTO posts (slug, title, content, featured_image, status, user_id)
      VALUES (${slug}, ${title}, ${content}, ${featuredImage}, ${status}, ${auth.user.id})
      RETURNING *
    `

    return NextResponse.json(publicPost(posts[0]), { status: 201 })
  } catch (error) {
    if (error?.code === '23505') {
      return NextResponse.json({ error: 'A post with this slug already exists' }, { status: 409 })
    }

    console.error('create post error', error)
    return NextResponse.json({ error: 'Could not create post' }, { status: 500 })
  }
}
