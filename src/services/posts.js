async function requestJson(url, options = {}) {
    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        credentials: 'include',
        ...options,
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}

function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(reader.error)
        reader.readAsDataURL(file)
    })
}

export class PostService {
    async createPost({ title, slug, content, featuredImage, status }) {
        return requestJson('/api/posts', {
            method: 'POST',
            body: JSON.stringify({
                title,
                slug,
                content,
                featuredImage,
                status,
            }),
        })
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        return requestJson(`/api/posts/${slug}`, {
            method: 'PUT',
            body: JSON.stringify({
                title,
                content,
                featuredImage,
                status,
            }),
        })
    }

    async deletePost(slug) {
        await requestJson(`/api/posts/${slug}`, {
            method: 'DELETE',
        })

        return true
    }

    async getPost(slug) {
        try {
            return await requestJson(`/api/posts/${slug}`)
        } catch {
            return false
        }
    }

    async getPosts(queries) {
        const includeAll = Array.isArray(queries) && queries.length === 0
        return requestJson(`/api/posts${includeAll ? '?all=true' : ''}`)
    }

    async uploadFile(file) {
        if (!file) return false

        const dataUrl = await fileToDataUrl(file)

        return {
            $id: dataUrl,
        }
    }

    async deleteFile() {
        return true
    }

    getFileDownload(fileId) {
        return fileId
    }
}

const postService = new PostService()

export default postService
