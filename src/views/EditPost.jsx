'use client'

import React, { useState, useEffect } from 'react'
import { Container, PostForm } from '../components'
import postService from '../services/posts'
import { useParams, useRouter } from 'next/navigation'

function EditPost() {
    const { slug } = useParams()
    const [post, setPost] = useState(null)
    const router = useRouter()

    useEffect(() => {
        if (!slug) return

        postService.getPost(slug).then((post) => {
            if (post) {
                setPost(post)
            } else {
                router.push('/')
            }
        })
    }, [slug, router])

    return post ? (
        <div className="bg-gray-50 py-8">
            <Container>
                <PostForm post={post} />
            </Container>
        </div>
    ) : null
}

export default EditPost
