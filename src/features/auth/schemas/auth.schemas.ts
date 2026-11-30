import { z } from 'zod'

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, 'E-mail é obrigatório')
        .email('Digite um e-mail válido'),
    password: z
        .string()
        .min(1, 'Senha é obrigatória')
        .min(6, 'A senha deve ter no mínimo 6 caracteres'),
})

export const registerSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1, 'Nome é obrigatório')
            .min(2, 'O nome deve ter no mínimo 2 caracteres'),
        email: z
            .string()
            .trim()
            .min(1, 'E-mail é obrigatório')
            .email('Digite um e-mail válido'),
        password: z
            .string()
            .min(1, 'Senha é obrigatória')
            .min(6, 'A senha deve ter no mínimo 6 caracteres'),
        confirmPassword: z
            .string()
            .min(1, 'Confirme sua senha'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'As senhas não coincidem',
        path: ['confirmPassword'],
    })

export const forgotPasswordSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, 'Informe seu e-mail.')
        .email('Digite um e-mail válido.'),
})

export const resetPasswordSchema = z
    .object({
        password: z
            .string()
            .min(8, 'A senha precisa ter pelo menos 8 caracteres.'),
        confirmPassword: z
            .string()
            .min(1, 'Repita a nova senha.'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'As senhas não estão iguais.',
        path: ['confirmPassword'],
    })


export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>