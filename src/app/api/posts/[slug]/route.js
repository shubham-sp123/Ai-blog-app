import { NextResponse } from 'next/server'
import { requireUser } from '../../../../lib/auth'
import { ensureDatabase, getSql } from '../../../../lib/db'
import { publicPost } from '../../../../lib/posts'

export const runtime = 'nodejs'

export async function GET(_request, context) {
  try {
    const { slug } = await context.params
    await ensureDatabase()

    const posts = await getSql()`SELECT * FROM posts WHERE slug = ${slug} LIMIT 1`
    const post = posts[0]

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    return NextResponse.json(publicPost(post))
  } catch (error) {
    console.error('get post error', error)
    return NextResponse.json({ error: 'Could not load post' }, { status: 500 })
  }
}

export async function PUT(request, context) {
  try {
    const auth = await requireUser()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const { slug } = await context.params
    const { title, content, featuredImage, status = 'active' } = await request.json()

    await ensureDatabase()

    const existingPosts = await getSql()`SELECT * FROM posts WHERE slug = ${slug} LIMIT 1`
    const existingPost = existingPosts[0]

    if (!existingPost) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    if (existingPost.user_id !== auth.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const posts = await getSql()`
      UPDATE posts
      SET title = ${title},
          content = ${content},
          featured_image = ${featuredImage || existingPost.featured_image},
          status = ${status},
          updated_at = NOW()
      WHERE slug = ${slug}
      RETURNING *
    `

    return NextResponse.json(publicPost(posts[0]))
  } catch (error) {
    console.error('update post error', error)
    return NextResponse.json({ error: 'Could not update post' }, { status: 500 })
  }
}

export async function DELETE(_request, context) {
  try {
    const auth = await requireUser()
    if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status })

    const { slug } = await context.params
    await ensureDatabase()

    const deleted = await getSql()`
      DELETE FROM posts
      WHERE slug = ${slug}
        AND user_id = ${auth.user.id}
      RETURNING slug
    `

    if (!deleted.length) {
      return NextResponse.json({ error: 'Post not found or forbidden' }, { status: 404 })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('delete post error', error)
    return NextResponse.json({ error: 'Could not delete post' }, { status: 500 })
  }
}
