import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'
import {
    resetPasswordSchema,
    type ResetPasswordFormData,
} from '../schemas/auth.schemas'
import { authService } from '../services/auth.service'
import { BrandLogo } from '@/components/BrandLogo'

type TokenStatus = 'validating' | 'valid' | 'expired'

export function ResetPasswordPage() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()

    const token = searchParams.get('token')
    const isExpiredQuery = searchParams.get('expired') === 'true'
    const emailFromQuery = searchParams.get('email')

    const [tokenStatus, setTokenStatus] = useState<TokenStatus>('validating')
    const [accountEmail, setAccountEmail] = useState(
        emailFromQuery || 'mariana.albuquerque@gmail.com',
    )
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [submitError, setSubmitError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(resetPasswordSchema),
        mode: 'onSubmit',
        reValidateMode: 'onChange',
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
    })

    useEffect(() => {
        let active = true

        async function checkToken() {
            try {
                const result = await authService.validateResetToken(token, isExpiredQuery)
                if (!active) return
                if (!emailFromQuery && result.email) {
                    setAccountEmail(result.email)
                }
                setTokenStatus('valid')
            } catch {
                if (!active) return
                setTokenStatus('expired')
            }
        }

        checkToken()
        return () => {
            active = false
        }
    }, [token, isExpiredQuery, emailFromQuery])

    async function onSubmit(data: ResetPasswordFormData) {
        setSubmitError(null)
        try {
            await authService.resetPassword({
                token,
                password: data.password,
            })
            navigate('/login', {
                replace: true,
                state: { passwordResetSuccess: true },
            })
        } catch (error) {
            if (error instanceof Error && error.message === 'TOKEN_EXPIRED') {
                setTokenStatus('expired')
                return
            }
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : 'Não deu pra salvar a nova senha. Tente de novo.',
            )
        }
    }

    if (tokenStatus === 'validating') {
        return (
            <main className="min-h-screen w-full bg-bg text-text flex items-center justify-center px-5">
                <div className="flex items-center gap-2.5 text-sm text-text-muted">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    <span>Verificando link...</span>
                </div>
            </main>
        )
    }

    if (tokenStatus === 'expired') {
        return (
            <main className="min-h-screen w-full bg-bg text-text flex flex-col justify-start sm:justify-center px-5 pt-10 pb-8 sm:p-6">
                <div className="w-full max-w-[380px] mx-auto space-y-6">
                    <div className="w-12 h-12 rounded-full bg-danger-bg text-danger flex items-center justify-center">
                        <AlertCircle className="w-5 h-5 stroke-[1.8]" />
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-2xl font-semibold tracking-tight text-text">
                            Esse link expirou
                        </h1>
                        <p className="text-sm text-text-muted leading-relaxed">
                            Links de troca de senha valem por 1 hora. Peça um novo e use o mais recente que
                            chegar.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <Link
                            to="/forgot-password"
                            className="w-full h-11 rounded-md bg-primary hover:bg-primary-hover active:bg-primary-pressed text-on-primary font-semibold text-sm flex items-center justify-center transition-colors duration-quick"
                        >
                            Pedir novo link
                        </Link>

                        <p className="text-center text-xs sm:text-sm text-text-muted">
                            Ou{' '}
                            <Link
                                to="/login"
                                className="text-primary-text underline underline-offset-4 hover:opacity-90 font-medium"
                            >
                                voltar para entrar
                            </Link>
                        </p>
                    </div>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen w-full bg-bg text-text flex flex-col justify-start sm:justify-center px-5 pt-10 pb-8 sm:p-6">
            <div className="w-full max-w-[380px] mx-auto space-y-6">
                <BrandLogo size="lg" showWordmark />

                <div className="space-y-1.5">
                    <h1 className="text-2xl font-semibold tracking-tight text-text">
                        Crie uma nova senha
                    </h1>
                    <p className="text-sm text-text-muted leading-relaxed">
                        Para a conta <span className="text-text">{accountEmail}</span>.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div className="space-y-2">
                        <label htmlFor="new-password" className="block text-xs sm:text-sm font-medium text-text">
                            Nova senha
                        </label>
                        <div className="relative">
                            <input
                                id="new-password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="new-password"
                                autoFocus
                                disabled={isSubmitting}
                                placeholder="Mínimo de 8 caracteres"
                                {...register('password')}
                                className={`w-full bg-surface border rounded-md pl-3.5 pr-11 py-3 text-sm text-text placeholder:text-text-placeholder transition-colors duration-quick ${
                                    errors.password
                                        ? 'border-danger'
                                        : 'border-border hover:border-border-hover focus:border-primary'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text p-1 cursor-pointer"
                            >
                                {showPassword ? (
                                    <EyeOff className="w-4 h-4 stroke-[1.6]" />
                                ) : (
                                    <Eye className="w-4 h-4 stroke-[1.6]" />
                                )}
                            </button>
                        </div>
                        {errors.password && (
                            <p role="alert" className="text-xs text-danger">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="confirm-new-password"
                            className="block text-xs sm:text-sm font-medium text-text"
                        >
                            Repita a nova senha
                        </label>
                        <div className="relative">
                            <input
                                id="confirm-new-password"
                                type={showConfirmPassword ? 'text' : 'password'}
                                autoComplete="new-password"
                                disabled={isSubmitting}
                                placeholder="Digite de novo"
                                {...register('confirmPassword')}
                                className={`w-full bg-surface border rounded-md pl-3.5 pr-11 py-3 text-sm text-text placeholder:text-text-placeholder transition-colors duration-quick ${
                                    errors.confirmPassword
                                        ? 'border-danger'
                                        : 'border-border hover:border-border-hover focus:border-primary'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text p-1 cursor-pointer"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="w-4 h-4 stroke-[1.6]" />
                                ) : (
                                    <Eye className="w-4 h-4 stroke-[1.6]" />
                                )}
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <p role="alert" className="text-xs text-danger">
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    {submitError && (
                        <div
                            role="alert"
                            className="bg-danger-bg border border-danger/30 rounded-md p-3.5 flex items-start gap-2.5 text-xs text-text leading-relaxed"
                        >
                            <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                            <span>{submitError}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-11 rounded-md bg-primary hover:bg-primary-hover active:bg-primary-pressed disabled:opacity-90 text-on-primary font-semibold text-sm flex items-center justify-center gap-2 transition-colors duration-quick cursor-pointer"
                    >
                        {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                        <span>{isSubmitting ? 'Salvando...' : 'Salvar nova senha'}</span>
                    </button>
                </form>
            </div>
        </main>
    )
}