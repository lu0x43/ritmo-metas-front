import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Plus, LogOut, Info } from 'lucide-react'
import {
    goalsService,
    type MockDashboardScenario,
} from '../services/goals.service'
import type { WeeklySummary } from '../types/goals.types'
import { EmptyWeekState } from '../components/EmptyWeekState'
import { WeekDashboardSkeleton } from '../components/WeekDashboardSkeleton'
import { WeekErrorState } from '../components/WeekErrorState'
import { BrandLogo } from '@/components/BrandLogo'
import { useNetworkStatus } from '@/hooks/useNetworkStatus'

type DashboardStatus = 'loading' | 'error' | 'empty' | 'ready'

export function WeekDashboardPage() {
    const navigate = useNavigate()
    const isOnline = useNetworkStatus()

    const [status, setStatus] = useState<DashboardStatus>('loading')
    const [summary, setSummary] = useState<WeeklySummary | null>(null)
    const [scenario, setScenario] = useState<MockDashboardScenario>('default')
    const [forceOffline, setForceOffline] = useState(false)
    const [lastSyncedTime, setLastSyncedTime] = useState('10:31')
    const [isAvatarMenuOpen, setIsAvatarMenuOpen] = useState(false)

    const isOffline = !isOnline || forceOffline

    const userInitials = useMemo(() => {
        try {
            const raw = localStorage.getItem('@ritmo:user')
            if (!raw) return 'RT'
            const user = JSON.parse(raw) as { name?: string }
            const parts = (user.name ?? '').trim().split(/\s+/)
            if (parts.length >= 2) {
                return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
            }
            return (parts[0]?.slice(0, 2) || 'RT').toUpperCase()
        } catch {
            return 'RT'
        }
    }, [])

    const loadWeek = useCallback(async (selectedScenario: MockDashboardScenario) => {
        try {
            setStatus('loading')
            const data = await goalsService.getWeeklySummary(selectedScenario)
            setSummary(data)

            const now = new Date()
            setLastSyncedTime(
                now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            )

            setStatus(data.goals.length === 0 ? 'empty' : 'ready')
        } catch {
            setStatus('error')
        }
    }, [])

    useEffect(() => {
        loadWeek(scenario)
    }, [loadWeek, scenario])

    function handleLogout() {
        localStorage.removeItem('@ritmo:token')
        localStorage.removeItem('@ritmo:user')
        navigate('/login', { replace: true })
    }

    function handleOpenCreateModal() {
        if (isOffline) return
        alert('Modal de Cadastro de Meta será implementado na Task #06.')
    }

    const showMobileBottomBar = status === 'ready' || status === 'loading' || status === 'error'
    const isBottomButtonDisabled = status === 'loading' || status === 'error' || isOffline

    return (
        <div className="min-h-screen w-full bg-[#0A0A0A] text-zinc-100 flex flex-col">
            {/* Header único e estável em todos os estados */}
            <header className="w-full max-w-5xl mx-auto px-5 pt-6 pb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0 h-9">
                    <BrandLogo size="lg" showWordmark={status === 'empty'} />

                    {status === 'loading' && (
                        <div className="h-5 w-40 bg-[#18181B] rounded-full animate-pulse" />
                    )}

                    {(status === 'ready' || status === 'error') && (
                        <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white truncate">
                            {summary?.weekRangeLabel ?? '22 a 28 de novembro'}
                        </h1>
                    )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    {(status === 'ready' || status === 'error') && (
                        <button
                            type="button"
                            onClick={handleOpenCreateModal}
                            className="hidden lg:inline-flex items-center gap-2 bg-[#A3E635] hover:bg-[#bef264] text-zinc-950 font-semibold text-xs py-2 px-3.5 rounded-lg transition-colors cursor-pointer"
                        >
                            <Plus className="w-4 h-4 stroke-[2.5]" />
                            <span>Cadastrar meta</span>
                        </button>
                    )}

                    {status === 'loading' ? (
                        <div className="w-9 h-9 rounded-full bg-[#18181B] animate-pulse" />
                    ) : (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setIsAvatarMenuOpen((prev) => !prev)}
                                aria-label="Menu do usuário"
                                className="w-9 h-9 rounded-full bg-[#18181B] border border-zinc-800 hover:border-zinc-700 text-xs font-medium text-zinc-200 flex items-center justify-center transition-colors cursor-pointer"
                            >
                                {userInitials}
                            </button>

                            {isAvatarMenuOpen && (
                                <div className="absolute right-0 mt-2 w-40 bg-[#141414] border border-zinc-800 rounded-lg shadow-xl py-1 z-30">
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full px-3.5 py-2 text-left text-xs text-red-400 hover:bg-zinc-900 flex items-center gap-2 cursor-pointer"
                                    >
                                        <LogOut className="w-3.5 h-3.5" />
                                        <span>Sair da conta</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </header>

            {isOffline && status === 'ready' && (
                <div className="w-full max-w-5xl mx-auto px-5 pb-4">
                    <div
                        role="status"
                        className="w-full bg-[#141414] border border-zinc-800/90 rounded-xl px-4 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                    >
                        <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5 sm:mt-0" />
                        <p>
                            Você está sem conexão. Mostrando o que foi salvo às {lastSyncedTime}. Dá pra marcar
                            metas de novo quando a conexão voltar.
                        </p>
                    </div>
                </div>
            )}

            <main className="flex-1 flex flex-col w-full">
                {status === 'loading' && <WeekDashboardSkeleton />}

                {status === 'error' && <WeekErrorState onRetry={() => loadWeek(scenario)} />}

                {status === 'empty' && <EmptyWeekState onOpenCreateModal={handleOpenCreateModal} />}

                {status === 'ready' && summary && (
                    <div className="w-full max-w-5xl mx-auto px-5 pt-2 pb-24 lg:pb-12">
                        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 lg:gap-12">
                            <section className="space-y-5">
                                <div className="p-4 rounded-xl bg-[#141414] border border-zinc-800/80 text-xs text-zinc-400">
                                    Resumo ({summary.completedTotal}/{summary.desiredTotal}) e pílulas de metas serão renderizados na Task #05 {isOffline ? '(modo somente leitura offline)' : ''}.
                                </div>
                            </section>

                            <section className="lg:border-l lg:border-zinc-800/80 lg:pl-12 space-y-4">
                                <h2 className="text-lg font-bold text-white">Sua semana</h2>
                                <div className="p-4 rounded-xl bg-[#141414] border border-zinc-800/80 text-xs text-zinc-400">
                                    Histórico diário ({summary.completionsByDay.length} dias com registros) será renderizado na Task #05.
                                </div>
                            </section>
                        </div>
                    </div>
                )}
            </main>

            {showMobileBottomBar && (
                <div className="lg:hidden fixed bottom-0 inset-x-0 p-5 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/95 to-transparent z-20">
                    <button
                        type="button"
                        onClick={handleOpenCreateModal}
                        disabled={isBottomButtonDisabled}
                        className={`w-full font-semibold text-sm py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                            isBottomButtonDisabled
                                ? 'bg-[#141414] text-zinc-600 cursor-not-allowed'
                                : 'bg-[#A3E635] hover:bg-[#bef264] text-zinc-950 shadow-lg cursor-pointer'
                        }`}
                    >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                        <span>Cadastrar meta</span>
                    </button>
                </div>
            )}

            {/* Barra de teste de estados */}
            <div className="fixed bottom-20 right-5 z-40 flex items-center gap-1 bg-zinc-900/90 border border-zinc-800 px-2 py-1 rounded-lg text-[10px] text-zinc-400">
                {(['default', 'empty', 'error'] as const).map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => {
                            setForceOffline(false)
                            setScenario(item)
                        }}
                        className={`px-2 py-0.5 rounded capitalize cursor-pointer ${
                            scenario === item && !forceOffline
                                ? 'bg-[#A3E635] text-zinc-950 font-semibold'
                                : 'hover:text-zinc-200'
                        }`}
                    >
                        {item}
                    </button>
                ))}
                <button
                    type="button"
                    onClick={() => {
                        setScenario('default')
                        setForceOffline((prev) => !prev)
                    }}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                        forceOffline
                            ? 'bg-amber-400 text-zinc-950 font-semibold'
                            : 'hover:text-zinc-200'
                    }`}
                >
                    offline
                </button>
            </div>
        </div>
    )
}