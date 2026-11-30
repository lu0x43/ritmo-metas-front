import {useState} from 'react'
import {Link} from 'react-router'
import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {ArrowLeft, Mail, Loader2, AlertCircle, Check} from 'lucide-react'
import {
    forgotPasswordSchema,
    type ForgotPasswordFormData,
} from '../schemas/auth.schemas'
import {authService} from '../services/auth.service'

export function ForgotPasswordPage() {
    const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)
    const [submitError, setSubmitError] = useState<string | null>(null)
    const [isResending, setIsResending] = useState(false)
    const [resentFeedback, setResentFeedback] = useState(false)

    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
        mode: 'onSubmit',
        reValidateMode: 'onChange',
        defaultValues: {
            email: '',
        },
    })

    async function onSubmit(data: ForgotPasswordFormData) {
        setSubmitError(null)
        try {
            const cleanEmail = data.email.trim()
            await authService.requestPasswordReset(cleanEmail)
            setSubmittedEmail(cleanEmail)
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : 'Não foi possível enviar o link agora. Tente de novo.',
            )
        }
    }

    async function handleResend() {
        if (!submittedEmail || isResending) return
        setSubmitError(null)
        setResentFeedback(false)
        setIsResending(true)

        try {
            await authService.requestPasswordReset(submittedEmail)
            setResentFeedback(true)
            setTimeout(() => setResentFeedback(false), 3500)
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : 'Não foi possível reenviar o link agora.',
            )
        } finally {
            setIsResending(false)
        }
    }

    if (submittedEmail) {
        return (
            <main
                className="min-h-screen w-full bg-bg text-text flex flex-col justify-start sm:justify-center px-5 pt-10 pb-8 sm:p-6">
                <div className="w-full max-w-[380px] mx-auto space-y-6">
                    <div className="w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center">
                        <Mail className="w-5 h-5 stroke-[1.8]"/>
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-2xl font-semibold tracking-tight text-text">
                            Confira seu e-mail
                        </h1>
                        <p className="text-sm text-text-muted leading-relaxed">
                            Se existir uma conta com{' '}
                            <span className="font-medium text-text break-all">{submittedEmail}</span>, você vai
                            receber um link em alguns minutos. Ele vale por 1 hora.
                        </p>
                    </div>

                    {submitError && (
                        <div
                            role="alert"
                            className="bg-danger-bg border border-danger/30 rounded-md p-3.5 flex items-start gap-2.5 text-xs text-text leading-relaxed"
                        >
                            <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5"/>
                            <span>{submitError}</span>
                        </div>
                    )}

                    <div className="space-y-3">
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={isResending}
                            className="w-full h-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed disabled:opacity-60 text-text font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-quick cursor-pointer"
                        >
                            {isResending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin"/>
                                    <span>Reenviando...</span>
                                </>
                            ) : resentFeedback ? (
                                <>
                                    <Check className="w-4 h-4 text-primary"/>
                                    <span>Link reenviado</span>
                                </>
                            ) : (
                                <span>Reenviar link</span>
                            )}
                        </button>

                        <p className="text-center text-xs text-text-placeholder">
                            Não chegou? Olhe a caixa de spam ou promoções.
                        </p>
                    </div>

                    <p className="text-center text-xs sm:text-sm text-text-muted pt-2">
                        Lembrou a senha?{' '}
                        <Link
                            to="/login"
                            className="text-primary-text underline underline-offset-4 hover:opacity-90 font-medium"
                        >
                            Voltar para entrar
                        </Link>
                    </p>
                </div>
            </main>
        )
    }

    return (
        <main
            className="min-h-screen w-full bg-bg text-text flex flex-col justify-start sm:justify-center px-5 pt-10 pb-8 sm:p-6">
            <div className="w-full max-w-[380px] mx-auto space-y-6">
                <Link
                    to="/login"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm text-text-muted hover:text-text transition-colors duration-quick"
                >
                    <ArrowLeft className="w-4 h-4 stroke-[1.6]"/>
                    <span>Voltar para entrar</span>
                </Link>

                <div className="space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight text-text">
                        Esqueceu a senha?
                    </h1>
                    <p className="text-sm text-text-muted leading-relaxed">
                        Digite o e-mail da sua conta e mandamos um link para criar uma nova.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div className="space-y-2">
                        <label htmlFor="forgot-email" className="block text-xs sm:text-sm font-medium text-text">
                            E-mail
                        </label>
                        <input
                            id="forgot-email"
                            type="email"
                            autoComplete="email"
                            autoFocus
                            disabled={isSubmitting}
                            placeholder="seuemail@exemplo.com"
                            {...register('email')}
                            className={`w-full bg-surface border rounded-md px-3.5 py-3 text-sm text-text placeholder:text-text-placeholder transition-colors duration-quick ${
                                errors.email
                                    ? 'border-danger'
                                    : 'border-border hover:border-border-hover focus:border-primary'
                            }`}
                        />
                        {errors.email && (
                            <p role="alert" className="text-xs text-danger">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {submitError && (
                        <div
                            role="alert"
                            className="bg-danger-bg border border-danger/30 rounded-md p-3.5 flex items-start gap-2.5 text-xs text-text leading-relaxed"
                        >
                            <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5"/>
                            <span>{submitError}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-11 rounded-md bg-primary hover:bg-primary-hover active:bg-primary-pressed disabled:opacity-90 text-on-primary font-semibold text-sm flex items-center justify-center gap-2 transition-colors duration-quick cursor-pointer"
                    >
                        {isSubmitting && <Loader2 className="w-4 h-4 animate-spin"/>}
                        <span>{isSubmitting ? 'Enviando...' : 'Enviar link'}</span>
                    </button>
                </form>
            </div>
        </main>
    )
}