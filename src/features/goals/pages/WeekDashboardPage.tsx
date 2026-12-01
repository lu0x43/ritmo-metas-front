import {useCallback, useEffect, useMemo, useState} from 'react'
import {useNavigate} from 'react-router'
import {Plus, LogOut, Info} from 'lucide-react'
import {goalsService} from '../services/goals.service'
import type {WeeklySummary} from '../types/goals.types'
import {EmptyWeekState} from '../components/EmptyWeekState'
import {WeekDashboardSkeleton} from '../components/WeekDashboardSkeleton'
import {WeekErrorState} from '../components/WeekErrorState'
import {WeeklyProgressBar} from '../components/WeeklyProgressBar'
import {GoalPillList} from '../components/GoalPillList'
import {DailyHistoryList} from '../components/DailyHistoryList'
import {CreateGoalDrawer} from '../components/CreateGoalDrawer'
import type {CreateGoalFormData} from '../schemas/goal.schemas'
import {BrandLogo} from '@/components/BrandLogo'
import {useNetworkStatus} from '@/hooks/useNetworkStatus'
import {ManageGoalsView} from '../components/ManageGoalsView'

type DashboardStatus = 'loading' | 'error' | 'empty' | 'ready'

export function WeekDashboardPage() {
    const navigate = useNavigate()
    const isOnline = useNetworkStatus()

    const [status, setStatus] = useState<DashboardStatus>('loading')
    const [summary, setSummary] = useState<WeeklySummary | null>(null)
    const [lastSyncedTime, setLastSyncedTime] = useState('10:31')
    const [isAvatarMenuOpen, setIsAvatarMenuOpen] = useState(false)
    const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false)
    const [isManagingGoals, setIsManagingGoals] = useState(false)

    const isOffline = !isOnline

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

    const loadWeek = useCallback(async () => {
        try {
            setStatus('loading')
            const data = await goalsService.getWeeklySummary()
            setSummary(data)

            const now = new Date()
            setLastSyncedTime(
                now.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}),
            )

            setStatus(data.goals.length === 0 ? 'empty' : 'ready')
        } catch {
            setStatus('error')
        }
    }, [])

    useEffect(() => {
        loadWeek()
    }, [loadWeek])

    async function handleCompleteGoal(goalId: string) {
        if (!summary || isOffline) return

        const targetGoal = summary.goals.find((g) => g.id === goalId)
        if (
            !targetGoal ||
            targetGoal.completedToday ||
            targetGoal.completedCount >= targetGoal.desiredWeeklyFrequency
        ) {
            return
        }

        const previousSummary = structuredClone(summary)
        const now = new Date()
        const nowTime = now.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
        })
        const todayFormatted = now.toLocaleDateString('pt-BR', {
            day: 'numeric',
            month: 'long',
        })
        const tempCompletionId = `temp-${Date.now()}`

        setSummary((prev) => {
            if (!prev) return prev

            const updatedGoals = prev.goals.map((g) =>
                g.id === goalId
                    ? {...g, completedCount: g.completedCount + 1, completedToday: true}
                    : g,
            )

            const todayIndex = prev.completionsByDay.findIndex((d) => d.label === 'Hoje')
            const newItem = {
                id: tempCompletionId,
                goalId,
                title: targetGoal.title,
                completedAt: nowTime,
                isToday: true,
            }

            let updatedDays = [...prev.completionsByDay]
            if (todayIndex >= 0 && updatedDays[todayIndex]) {
                updatedDays[todayIndex] = {
                    ...updatedDays[todayIndex],
                    items: [newItem, ...updatedDays[todayIndex].items],
                }
            } else {
                updatedDays = [
                    {
                        date: now.toISOString().slice(0, 10),
                        label: 'Hoje',
                        formattedDate: todayFormatted,
                        items: [newItem],
                    },
                    ...updatedDays,
                ]
            }

            return {
                ...prev,
                completedTotal: prev.completedTotal + 1,
                goals: updatedGoals,
                completionsByDay: updatedDays,
            }
        })

        try {
            const created = await goalsService.completeGoal(goalId)
            const serverTime = new Date(created.completedAt).toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit',
            })

            setSummary((prev) => {
                if (!prev) return prev
                return {
                    ...prev,
                    completionsByDay: prev.completionsByDay.map((day) => ({
                        ...day,
                        items: day.items.map((item) =>
                            item.id === tempCompletionId
                                ? {...item, id: created.id, completedAt: serverTime}
                                : item,
                        ),
                    })),
                }
            })
        } catch {
            setSummary(previousSummary)
        }
    }

    async function handleUndoCompletion(completionId: string, goalId: string) {
        if (!summary || isOffline) return

        const previousSummary = structuredClone(summary)

        setSummary((prev) => {
            if (!prev) return prev

            let wasTodayItem = false
            const updatedDays = prev.completionsByDay
                .map((day) => {
                    const filtered = day.items.filter((item) => {
                        if (item.id === completionId) {
                            wasTodayItem = day.label === 'Hoje'
                            return false
                        }
                        return true
                    })
                    return {...day, items: filtered}
                })
                .filter((day) => day.items.length > 0)

            const updatedGoals = prev.goals.map((g) =>
                g.id === goalId
                    ? {
                        ...g,
                        completedCount: Math.max(0, g.completedCount - 1),
                        completedToday: wasTodayItem ? false : g.completedToday,
                    }
                    : g,
            )

            return {
                ...prev,
                completedTotal: Math.max(0, prev.completedTotal - 1),
                goals: updatedGoals,
                completionsByDay: updatedDays,
            }
        })

        try {
            await goalsService.undoCompletion(completionId)
        } catch {
            setSummary(previousSummary)
        }
    }

    function handleLogout() {
        localStorage.removeItem('@ritmo:token')
        localStorage.removeItem('@ritmo:user')
        navigate('/login', {replace: true})
    }

    function handleOpenCreateModal() {
        if (isOffline) return
        setIsCreateDrawerOpen(true)
    }

    function handleManageGoals() {
        setIsManagingGoals(true)
    }

    async function handleCreateGoal(data: CreateGoalFormData) {
        const newGoal = await goalsService.createGoal(data)

        setSummary((prev) => {
            if (!prev) {
                return {
                    weekRangeLabel: '22 a 28 de novembro',
                    nextWeekStartLabel: '29 de novembro',
                    completedTotal: 0,
                    desiredTotal: newGoal.desiredWeeklyFrequency,
                    goals: [newGoal],
                    completionsByDay: [],
                }
            }

            return {
                ...prev,
                desiredTotal: prev.desiredTotal + newGoal.desiredWeeklyFrequency,
                goals: [...prev.goals, newGoal],
            }
        })

        setStatus('ready')
    }

    async function handleDeleteGoal(goalId: string) {
        await goalsService.deleteGoal(goalId)
        setSummary((prev) => {
            if (!prev) return prev

            const remainingGoals = prev.goals.filter((g) => g.id !== goalId)
            const updatedDays = prev.completionsByDay
                .map((day) => ({
                    ...day,
                    items: day.items.filter((item) => item.goalId !== goalId),
                }))
                .filter((day) => day.items.length > 0)

            const newCompletedTotal = remainingGoals.reduce(
                (acc, g) => acc + g.completedCount,
                0,
            )
            const newDesiredTotal = remainingGoals.reduce(
                (acc, g) => acc + g.desiredWeeklyFrequency,
                0,
            )

            if (remainingGoals.length === 0) {
                setIsManagingGoals(false)
                setStatus('empty')
            }

            return {
                ...prev,
                completedTotal: newCompletedTotal,
                desiredTotal: newDesiredTotal,
                goals: remainingGoals,
                completionsByDay: updatedDays,
            }
        })
    }

    async function handleUpdateGoal(goalId: string, data: CreateGoalFormData) {
        const updated = await goalsService.updateGoal(goalId, data)

        setSummary((prev) => {
            if (!prev) return prev

            const updatedGoals = prev.goals.map((g) =>
                g.id === goalId
                    ? {
                        ...g,
                        title: updated.title,
                        desiredWeeklyFrequency: updated.desiredWeeklyFrequency,
                    }
                    : g,
            )

            const newDesiredTotal = updatedGoals.reduce(
                (acc, g) => acc + g.desiredWeeklyFrequency,
                0,
            )

            const updatedDays = prev.completionsByDay.map((day) => ({
                ...day,
                items: day.items.map((item) =>
                    item.goalId === goalId ? {...item, title: updated.title} : item,
                ),
            }))

            return {
                ...prev,
                desiredTotal: newDesiredTotal,
                goals: updatedGoals,
                completionsByDay: updatedDays,
            }
        })
    }

    const showMobileBottomBar = status === 'ready' || status === 'loading' || status === 'error'
    const isBottomButtonDisabled = status === 'loading' || status === 'error' || isOffline

    return (
        <div className="min-h-screen w-full bg-bg text-text flex flex-col">
            <header
                className={`w-full max-w-5xl mx-auto px-5 pt-6 pb-4 items-center justify-between gap-4 ${
                    isManagingGoals ? 'hidden lg:flex' : 'flex'
                }`}
            >
                <div className="flex items-center gap-3 min-w-0 h-9">
                    <BrandLogo size="lg" showWordmark={status === 'empty'}/>

                    {status === 'loading' && (
                        <div className="h-5 w-40 bg-fill-1 rounded-full animate-pulse"/>
                    )}

                    {(status === 'ready' || status === 'error') && (
                        <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-text truncate">
                            {summary?.weekRangeLabel ?? '22 a 28 de novembro'}
                        </h1>
                    )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    {(status === 'ready' || status === 'error') && (
                        <button
                            type="button"
                            onClick={handleOpenCreateModal}
                            disabled={isOffline || status === 'error'}
                            className={`hidden lg:inline-flex items-center gap-2 font-semibold text-xs sm:text-sm py-2 px-3.5 rounded-sm transition-colors duration-quick ${
                                isOffline || status === 'error'
                                    ? 'bg-fill-1 text-text-disabled cursor-not-allowed'
                                    : 'bg-primary hover:bg-primary-hover active:bg-primary-pressed text-on-primary cursor-pointer'
                            }`}
                        >
                            <Plus className="w-4 h-4 stroke-[2]"/>
                            <span>Cadastrar meta</span>
                        </button>
                    )}

                    {status === 'loading' ? (
                        <div className="w-9 h-9 rounded-full bg-fill-1 animate-pulse"/>
                    ) : (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setIsAvatarMenuOpen((prev) => !prev)}
                                aria-label="Menu do usuário"
                                className="w-9 h-9 rounded-full bg-fill-1 border border-border hover:border-border-hover text-xs font-medium text-text flex items-center justify-center transition-colors duration-quick cursor-pointer"
                            >
                                {userInitials}
                            </button>

                            {isAvatarMenuOpen && (
                                <div
                                    className="absolute right-0 mt-2 w-40 bg-surface border border-border rounded-md shadow-sheet py-1 z-30">
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full px-3.5 py-2 text-left text-xs text-danger hover:bg-tint-hover-soft flex items-center gap-2 cursor-pointer"
                                    >
                                        <LogOut className="w-3.5 h-3.5"/>
                                        <span>Sair da conta</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </header>

            {isOffline && status === 'ready' && !isManagingGoals && (
                <div className="w-full max-w-5xl mx-auto px-5 pb-4">
                    <div
                        role="status"
                        className="w-full bg-surface border border-border rounded-md px-4 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-text-muted leading-relaxed"
                    >
                        <Info className="w-4 h-4 text-text-muted shrink-0 mt-0.5 sm:mt-0"/>
                        <p>
                            Você está sem conexão. Mostrando o que foi salvo às {lastSyncedTime}. Dá pra marcar
                            metas de novo quando a conexão voltar.
                        </p>
                    </div>
                </div>
            )}

            <main className="flex-1 flex flex-col w-full">
                {isManagingGoals && summary ? (
                    <ManageGoalsView
                        goals={summary.goals}
                        isLoading={status === 'loading'}
                        isOffline={isOffline}
                        onBack={() => setIsManagingGoals(false)}
                        onUpdateGoal={handleUpdateGoal}
                        onDeleteGoal={handleDeleteGoal}
                    />
                ) : (
                    <>
                        {status === 'loading' && <WeekDashboardSkeleton/>}

                        {status === 'error' && <WeekErrorState onRetry={loadWeek}/>}

                        {status === 'empty' && <EmptyWeekState onOpenCreateModal={handleOpenCreateModal}/>}

                        {status === 'ready' && summary && (
                            <div className="w-full max-w-5xl mx-auto px-5 pt-2 pb-24 lg:pb-12">
                                <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 lg:gap-12">
                                    <section className="space-y-5">
                                        <WeeklyProgressBar
                                            completed={summary.completedTotal}
                                            total={summary.desiredTotal}
                                            nextWeekStartLabel={summary.nextWeekStartLabel}
                                        />

                                        <GoalPillList
                                            goals={summary.goals}
                                            disabled={isOffline}
                                            onCompleteGoal={handleCompleteGoal}
                                            onManageGoals={handleManageGoals}
                                        />
                                    </section>

                                    <section className="lg:border-l lg:border-divider lg:pl-12">
                                        <DailyHistoryList
                                            days={summary.completionsByDay}
                                            disabled={isOffline}
                                            onUndoCompletion={handleUndoCompletion}
                                        />
                                    </section>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </main>

            {showMobileBottomBar && (
                <div
                    className="lg:hidden fixed bottom-0 inset-x-0 p-5 bg-gradient-to-t from-bg via-bg/95 to-transparent z-20">
                    <button
                        type="button"
                        onClick={handleOpenCreateModal}
                        disabled={isBottomButtonDisabled}
                        className={`w-full font-semibold text-sm py-3 px-4 rounded-sm flex items-center justify-center gap-2 transition-colors duration-quick ${
                            isBottomButtonDisabled
                                ? 'bg-fill-1 text-text-disabled cursor-not-allowed'
                                : 'bg-primary hover:bg-primary-hover active:bg-primary-pressed text-on-primary cursor-pointer'
                        }`}
                    >
                        <Plus className="w-4 h-4 stroke-[2]"/>
                        <span>Cadastrar meta</span>
                    </button>
                </div>
            )}

            <CreateGoalDrawer
                isOpen={isCreateDrawerOpen}
                existingGoalTitles={summary?.goals.map((g) => g.title) ?? []}
                onClose={() => setIsCreateDrawerOpen(false)}
                onCreateGoal={handleCreateGoal}
            />
        </div>
    )
}