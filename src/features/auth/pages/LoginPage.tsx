import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router'
import { Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react'
import { loginSchema, type LoginFormData } from '../schemas/auth.schemas'
import { authService } from '../services/auth.service'
import { GoogleSso } from '../components/GoogleSSO'
import logoRitmo from '@/assets/logo.svg'

export function LoginPage() {
    const navigate = useNavigate()
    const [authError, setAuthError] = useState<string | null>(null)
    const [showPassword, setShowPassword] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    })

    async function onSubmit(data: LoginFormData) {
        try {
            setAuthError(null)
            const response = await authService.login(data)
            localStorage.setItem('@ritmo:token', response.token)
            localStorage.setItem('@ritmo:user', JSON.stringify(response.user))
            navigate('/')
        } catch (error) {
            setAuthError(
                error instanceof Error ? error.message : 'E-mail ou senha incorretos. Confira e tente de novo.',
            )
        }
    }

    return (
        <main className="min-h-screen w-full bg-[#0A0A0A] text-zinc-100 flex flex-col justify-center px-5 py-8 sm:items-center">
            <div className="w-full max-w-[360px] mx-auto space-y-6">
                {/* Cabeçalho Mobile-First (Alinhado à esquerda como no Figma) */}
                <header className="space-y-4">
                    <img src={logoRitmo} alt="Ritmo" className="h-7 w-auto select-none" />
                    <div className="space-y-1.5">
                        <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-white">Entrar</h1>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            Que bom te ver de novo. Continue de onde parou na sua semana.
                        </p>
                    </div>
                </header>

                {/* Botão Google SSO no topo */}
                <GoogleSso onSuccess={() => navigate('/')} onError={setAuthError} />

                {/* Alerta de erro posicionado exatamente entre o Google e o divisor */}
                {authError && (
                    <div
                        role="alert"
                        className="bg-[#2A1215] border border-red-900/50 text-zinc-200 text-xs p-3.5 rounded-lg flex items-start gap-2.5 leading-relaxed"
                    >
                        <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                        <span>{authError}</span>
                    </div>
                )}

                {/* Divisor */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-zinc-800/80" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                        <span className="bg-[#0A0A0A] px-3 text-zinc-500">ou com e-mail</span>
                    </div>
                </div>

                {/* Formulário */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div className="space-y-1.5">
                        <label htmlFor="email" className="block text-xs font-medium text-zinc-200">
                            E-mail
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="voce@email.com"
                            {...register('email')}
                            className={`w-full bg-[#141414] border rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-colors ${
                                errors.email
                                    ? 'border-red-500/60 focus:border-red-500'
                                    : 'border-zinc-800/90 focus:border-lime-400'
                            }`}
                        />
                        {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="password" className="block text-xs font-medium text-zinc-200">
                            Senha
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Sua senha"
                                {...register('password')}
                                className={`w-full bg-[#141414] border rounded-lg pl-3.5 pr-10 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-colors ${
                                    errors.password || authError
                                        ? 'border-red-500/60 focus:border-red-500'
                                        : 'border-zinc-800/90 focus:border-lime-400'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                        {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => alert('Fluxo de recuperação de senha será implementado futuramente.')}
                            className="text-xs text-zinc-400 hover:text-zinc-200 underline underline-offset-2 transition-colors cursor-pointer"
                        >
                            Esqueci minha senha
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#A3E635] hover:bg-[#bef264] text-zinc-950 font-semibold text-sm py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                        {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                        <span>Entrar</span>
                    </button>
                </form>

                {/* Rodapé */}
                <p className="text-center text-xs text-zinc-400 pt-1">
                    Ainda não tem conta?{' '}
                    <Link
                        to="/cadastro"
                        className="text-[#A3E635] hover:underline underline-offset-2 font-medium"
                    >
                        Criar conta
                    </Link>
                </p>
            </div>
        </main>
    )
}