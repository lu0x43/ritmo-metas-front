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
        await delay(800)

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
        await delay(800)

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
        await delay(1000)

        return {
            token: 'mock-google-sso-token-2026',
            user: {
                id: 'usr_google_1',
                name: 'Lucas Caetano',
                email: 'lucas@gmail.com',
            },
        }
    },
}