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

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const authService = {
    async login(data: LoginFormData): Promise<AuthResponse> {
        // TODO: Substituir pelo endpoint POST /auth/login
        await delay(800)

        if (!navigator.onLine) {
            throw new Error('Sem conexão. Confira sua internet e tente de novo.')
        }

        if (data.email === 'erro@ritmo.com') {
            throw new Error('E-mail ou senha incorretos. Confira e tente de novo.')
        }

        return {
            token: 'mock-jwt-token-ritmo-2026',
            user: {
                id: 'usr_1',
                name: 'Lucas Caetano',
                email: data.email,
            },
        }
    },

    async register(data: RegisterFormData): Promise<AuthResponse> {
        // TODO: Substituir pelo endpoint POST /auth/register
        await delay(800)

        if (!navigator.onLine) {
            throw new Error('Sem conexão. Confira sua internet e tente de novo.')
        }

        if (data.email === 'erro@ritmo.com') {
            throw new Error('Este e-mail já está em uso. Tente outro ou faça login.')
        }

        return {
            token: 'mock-jwt-token-ritmo-2026',
            user: {
                id: 'usr_1',
                name: data.name,
                email: data.email,
            },
        }
    },

    async loginWithGoogle(): Promise<AuthResponse> {
        // TODO: Substituir pelo fluxo OAuth / POST /auth/google
        await delay(1000)

        if (!navigator.onLine) {
            throw new Error('Sem conexão. Confira sua internet e tente de novo.')
        }

        return {
            token: 'mock-google-sso-token-2026',
            user: {
                id: 'usr_google_1',
                name: 'Lucas Caetano',
                email: 'lucas@gmail.com',
            },
        }
    },

    async requestPasswordReset(email: string): Promise<void> {
        // TODO: Substituir pelo endpoint POST /auth/forgot-password
        await delay(500)

        if (!navigator.onLine) {
            throw new Error('Sem conexão. Confira sua internet e tente de novo.')
        }

        if (!email.trim()) {
            throw new Error('Informe um e-mail válido.')
        }
    },

    async validateResetToken(
        token: string | null,
        isExpiredFlag = false,
    ): Promise<{ email: string }> {
        // TODO: Substituir pelo endpoint GET /auth/reset-password/validate?token=...
        await delay(350)

        if (isExpiredFlag || token === 'expired') {
            throw new Error('TOKEN_EXPIRED')
        }

        return {
            email: 'mariana.albuquerque@gmail.com',
        }
    },

    async resetPassword(payload: { token: string | null; password: string }): Promise<void> {
        // TODO: Substituir pelo endpoint POST /auth/reset-password
        await delay(500)

        if (!navigator.onLine) {
            throw new Error('Sem conexão. Confira sua internet e tente de novo.')
        }

        if (payload.token === 'expired') {
            throw new Error('TOKEN_EXPIRED')
        }
    },
}