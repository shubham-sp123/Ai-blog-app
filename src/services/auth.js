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

export class AuthService {
    async createAccount({ email, password, name }) {
        const data = await requestJson('/api/auth/signup', {
            method: 'POST',
            body: JSON.stringify({ email, password, name }),
        })

        return data.user
    }

    async login({ email, password }) {
        const data = await requestJson('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        })

        return data.user
    }

    async getCurrentUser() {
        try {
            const data = await requestJson('/api/auth/me')
            return data.user
        } catch {
            return null
        }
    }

    async logout() {
        await requestJson('/api/auth/logout', {
            method: 'POST',
        })
    }
}

const authService = new AuthService()

export default authService
