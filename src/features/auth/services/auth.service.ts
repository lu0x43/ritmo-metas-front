import { isAxiosError } from 'axios'
import { api } from '../../../lib/api'
import type { LoginFormData, RegisterFormData } from '../schemas/auth.schemas'

export interface AuthUser {
    id: string
    name: string
    email: string
}

export interface AuthResponse {
    token: string
    user: AuthUser
}

export const authService = {
    async login(data: LoginFormData): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/login', {
            email: data.email,
            password: data.password,
        })

        return response.data
    },

    async register(data: RegisterFormData): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/register', {
            name: data.name,
            email: data.email,
            password: data.password,
        })

        return response.data
    },

    async loginWithGoogle(idToken?: string): Promise<AuthResponse> {
        if (!idToken) {
            throw new Error(
                'Configure o Google Client ID (VITE_GOOGLE_CLIENT_ID) para entrar com o Google.',
            )
        }

        const response = await api.post<AuthResponse>('/auth/google', {
            idToken,
        })

        return response.data
    },

    async requestPasswordReset(email: string): Promise<void> {
        await api.post('/auth/forgot-password', { email })
    },

    async validateResetToken(
        token: string | null,
        isExpiredFlag = false,
    ): Promise<{ email: string }> {
        if (isExpiredFlag || !token || token === 'expired') {
            throw new Error('TOKEN_EXPIRED')
        }

        try {
            const response = await api.get<{ email: string }>(
                '/auth/reset-password/validate',
                { params: { token } },
            )

            return response.data
        } catch (error) {
            if (isAxiosError(error) && error.response?.status === 410) {
                throw new Error('TOKEN_EXPIRED')
            }
            throw error
        }
    },

    async resetPassword(payload: {
        token: string | null
        password: string
    }): Promise<void> {
        if (!payload.token || payload.token === 'expired') {
            throw new Error('TOKEN_EXPIRED')
        }

        try {
            await api.post('/auth/reset-password', {
                token: payload.token,
                password: payload.password,
            })
        } catch (error) {
            if (isAxiosError(error) && error.response?.status === 410) {
                throw new Error('TOKEN_EXPIRED')
            }
            throw error
        }
    },
}