'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import postService from '../services/posts'
import { useSelector } from 'react-redux'
import { Button, Container } from '../components'

function htmlToText(html) {
  if (typeof window === 'undefined') return ''

  const element = document.createElement('div')
  element.innerHTML = html
  return element.textContent?.replace(/\s+/g, ' ').trim() || ''
}

function summarizePost(post) {
  const text = htmlToText(post.content)
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text]
  const summary = sentences.slice(0, 3).join(' ').trim()

  return `${post.title}\n\n${summary || text.slice(0, 260)}`
}

function Post() {
  const [post, setPost] = useState(null)
  const [summary, setSummary] = useState('')
  const [shareStatus, setShareStatus] = useState('')
  const { slug } = useParams()
  const router = useRouter()
  const userData = useSelector((state) => state.auth.userData)

  const isAuthor = post && userData ? post.userId === userData.$id : false

  useEffect(() => {
    if (slug) {
      postService.getPost(slug).then((post) => {
        if (post) setPost(post)
        else router.push('/')
      })
    } else {
      router.push('/')
    }
  }, [slug, router])

  const deletePost = () => {
    postService.deletePost(post.$id).then((status) => {
      if (status) {
        postService.deleteFile(post.featuredImage)
        router.push('/')
      }
    })
  }

  const shareText = async ({ title, text, url }) => {
    setShareStatus('')

    try {
      if (navigator.share) {
        await navigator.share({ title, text, url })
        setShareStatus('Shared successfully.')
        return
      }

      await navigator.clipboard.writeText([title, text, url].filter(Boolean).join('\n\n'))
      setShareStatus('Copied to clipboard.')
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setShareStatus('Sharing was not available. Please try copying manually.')
      }
    }
  }

  const sharePost = () => {
    const url = window.location.href

    shareText({
      title: post.title,
      text: htmlToText(post.content).slice(0, 180),
      url,
    })
  }

  const summarizeAndShare = () => {
    const nextSummary = summarizePost(post)
    setSummary(nextSummary)

    shareText({
      title: `Summary: ${post.title}`,
      text: nextSummary,
      url: window.location.href,
    })
  }

  return post ? (
    <div className="bg-white py-8">
      <Container>
        <div className="mx-auto max-w-4xl">
          <img
            src={postService.getFileDownload(post.featuredImage)}
            alt={post.title}
            className="mb-6 max-h-[520px] w-full rounded-lg object-cover"
          />

          <div className="mb-6 flex flex-wrap gap-3">
            <Button onClick={sharePost}>Share Post</Button>
            <Button variant="secondary" onClick={summarizeAndShare}>
              Summarize & Share
            </Button>

            {isAuthor && (
              <>
                <Link href={`/edit-post/${slug}`}>
                  <Button variant="secondary">Edit</Button>
                </Link>

                <Button variant="danger" onClick={deletePost}>Delete</Button>
              </>
            )}
          </div>

          {shareStatus && (
            <p className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
              {shareStatus}
            </p>
          )}

          <h1 className="mb-6 text-3xl font-bold text-gray-950">{post.title}</h1>

          {summary && (
            <section className="mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-black text-slate-950">Summary</h2>
                <Button
                  variant="secondary"
                  onClick={() =>
                    shareText({
                      title: `Summary: ${post.title}`,
                      text: summary,
                      url: window.location.href,
                    })
                  }
                >
                  Share Summary
                </Button>
              </div>
              <p className="whitespace-pre-line text-sm leading-7 text-slate-700">{summary}</p>
            </section>
          )}

          <div className="prose max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
        </div>
      </Container>
    </div>
  ) : null
}

export default Post
