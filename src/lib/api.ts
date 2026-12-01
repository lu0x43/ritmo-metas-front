import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3333',
    timeout: 10000,
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('@ritmo:token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

const PUBLIC_AUTH_PATHS = ['/login', '/register', '/forgot-password', '/reset-password']

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!navigator.onLine || error.code === 'ERR_NETWORK') {
            return Promise.reject(
                new Error('Sem conexão. Confira sua internet e tente de novo.'),
            )
        }

        const status = error.response?.status
        const requestUrl: string = error.config?.url ?? ''
        const isAuthEndpoint = requestUrl.startsWith('/auth/')

        if (status === 401 && !isAuthEndpoint) {
            localStorage.removeItem('@ritmo:token')
            localStorage.removeItem('@ritmo:user')

            if (!PUBLIC_AUTH_PATHS.includes(window.location.pathname)) {
                window.location.assign('/login')
            }
        }

        const apiMessage = error.response?.data?.message
        if (typeof apiMessage === 'string' && apiMessage.trim().length > 0) {
            return Promise.reject(new Error(apiMessage))
        }

        return Promise.reject(
            new Error('Não foi possível processar sua solicitação. Tente novamente.'),
        )
    },
)