import { useEffect, useState } from 'react'
import { ArrowLeft, Pencil, Trash2, Info, CheckCircle2, AlertCircle } from 'lucide-react'
import type { WeeklyGoal } from '../types/goals.types'
import { DeleteGoalModal } from './DeleteGoalModal'
import type { CreateGoalFormData } from '../schemas/goal.schemas'
import { EditGoalDrawer } from './EditGoalDrawer'

interface ManageGoalsViewProps {
    goals: WeeklyGoal[]
    isLoading: boolean
    isOffline: boolean
    onBack: () => void
    onUpdateGoal: (goalId: string, data: CreateGoalFormData) => Promise<void>
    onDeleteGoal: (goalId: string) => Promise<void>
}

export function ManageGoalsView({
                                    goals,
                                    isLoading,
                                    isOffline,
                                    onBack,
                                    onUpdateGoal,
                                    onDeleteGoal,
                                }: ManageGoalsViewProps) {
    const [editingGoal, setEditingGoal] = useState<WeeklyGoal | null>(null)
    const [goalToDelete, setGoalToDelete] = useState<WeeklyGoal | null>(null)
    const [isDeleting, setIsDeleting] = useState(false)

    const [successToast, setSuccessToast] = useState<string | null>(null)
    const [deleteErrorTarget, setDeleteErrorTarget] = useState<WeeklyGoal | null>(null)

    useEffect(() => {
        if (!successToast) return
        const timer = setTimeout(() => setSuccessToast(null), 4000)
        return () => clearTimeout(timer)
    }, [successToast])

    const totalWeeklyTarget = goals.reduce(
        (acc, goal) => acc + goal.desiredWeeklyFrequency,
        0,
    )

    async function handleConfirmDelete(target: WeeklyGoal) {
        setDeleteErrorTarget(null)
        setIsDeleting(true)

        try {
            await onDeleteGoal(target.id)
            setGoalToDelete(null)
            setSuccessToast(`"${target.title}" foi excluída`)
        } catch {
            setGoalToDelete(null)
            setDeleteErrorTarget(target)
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <div className="w-full max-w-5xl mx-auto px-5 pt-4 lg:pt-2 pb-28 lg:pb-12">
            <div className="lg:hidden flex items-center gap-3.5 pb-4">
                <button
                    type="button"
                    onClick={onBack}
                    aria-label="Voltar pra semana"
                    className="w-10 h-10 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed text-text flex items-center justify-center transition-colors duration-quick cursor-pointer shrink-0"
                >
                    <ArrowLeft className="w-4 h-4 stroke-[1.8]" />
                </button>
                <h1 className="text-xl font-semibold text-text tracking-tight">Suas metas</h1>
            </div>

            {isOffline && (
                <div
                    role="status"
                    className="mb-6 w-full bg-surface border border-border rounded-md px-4 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-text-muted leading-relaxed"
                >
                    <Info className="w-4 h-4 text-text-muted shrink-0 mt-0.5 sm:mt-0" />
                    <p>
                        Você está sem conexão. Dá pra editar e excluir metas de novo quando a conexão voltar.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 lg:gap-12">
                <section className="space-y-4">
                    <button
                        type="button"
                        onClick={onBack}
                        className="hidden lg:inline-flex items-center gap-2 text-xs sm:text-sm text-text-muted hover:text-text transition-colors duration-quick cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4 stroke-[1.6]" />
                        <span>Voltar pra semana</span>
                    </button>

                    <h1 className="hidden lg:block text-2xl font-semibold text-text tracking-tight">
                        Suas metas
                    </h1>

                    {isLoading ? (
                        <p className="text-xs sm:text-sm text-text-muted">Carregando suas metas...</p>
                    ) : (
                        <p className="text-xs sm:text-sm text-text-muted">
                            {goals.length} {goals.length === 1 ? 'meta' : 'metas'}, {totalWeeklyTarget}{' '}
                            {totalWeeklyTarget === 1 ? 'vez' : 'vezes'} por semana no total.
                        </p>
                    )}

                    <p className="hidden lg:block text-xs text-text-placeholder leading-relaxed max-w-[300px]">
                        O lápis muda o nome ou quantas vezes por semana. A lixeira apaga a meta e o que você
                        marcou nela nesta semana.
                    </p>
                </section>

                <section className="lg:border-l lg:border-divider lg:pl-12">
                    {isLoading ? (
                        <div className="space-y-5">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between gap-4 py-2 animate-pulse"
                                >
                                    <div className="space-y-2 flex-1">
                                        <div className="h-4 w-44 bg-fill-1 rounded-full" />
                                        <div className="h-3 w-32 bg-fill-1/70 rounded-full" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-10 h-10 rounded-md bg-fill-1" />
                                        <div className="w-10 h-10 rounded-md bg-fill-1" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <ul className="divide-y divide-divider">
                            {goals.map((goal) => {
                                const isClosed = goal.completedCount >= goal.desiredWeeklyFrequency

                                return (
                                    <li
                                        key={goal.id}
                                        className="py-3.5 first:pt-0 flex items-center justify-between gap-4"
                                    >
                                        <div className="min-w-0 space-y-1">
                                            <p className="text-sm sm:text-base font-medium text-text truncate">
                                                {goal.title}
                                            </p>
                                            <p className="text-xs text-text-placeholder">
                                                {isClosed
                                                    ? `${goal.completedCount} de ${goal.desiredWeeklyFrequency} · semana fechada`
                                                    : `${goal.completedCount} de ${goal.desiredWeeklyFrequency} vezes nesta semana`}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            <button
                                                type="button"
                                                disabled={isOffline}
                                                onClick={() => setEditingGoal(goal)}
                                                aria-label={`Editar ${goal.title}`}
                                                className={`w-10 h-10 rounded-md bg-fill-1 flex items-center justify-center transition-colors duration-quick ${
                                                    isOffline
                                                        ? 'text-text-disabled cursor-not-allowed'
                                                        : 'text-text-muted hover:text-text hover:bg-fill-2 active:bg-tint-pressed cursor-pointer'
                                                }`}
                                            >
                                                <Pencil className="w-4 h-4 stroke-[1.6]" />
                                            </button>

                                            <button
                                                type="button"
                                                disabled={isOffline}
                                                onClick={() => {
                                                    setDeleteErrorTarget(null)
                                                    setGoalToDelete(goal)
                                                }}
                                                aria-label={`Excluir ${goal.title}`}
                                                className={`w-10 h-10 rounded-md bg-fill-1 flex items-center justify-center transition-colors duration-quick ${
                                                    isOffline
                                                        ? 'text-text-disabled cursor-not-allowed'
                                                        : 'text-text-muted hover:text-danger hover:bg-fill-2 active:bg-tint-pressed cursor-pointer'
                                                }`}
                                            >
                                                <Trash2 className="w-4 h-4 stroke-[1.6]" />
                                            </button>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    )}
                </section>
            </div>

            {successToast && (
                <div
                    role="status"
                    className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-40 bg-fill-1 border border-border rounded-md shadow-sheet px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-text whitespace-nowrap"
                >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{successToast}</span>
                </div>
            )}

            {deleteErrorTarget && (
                <div
                    role="alert"
                    className="fixed bottom-24 lg:bottom-8 inset-x-5 lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:min-w-[420px] z-40 bg-fill-1 border border-border rounded-md shadow-sheet px-4 py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                    <div className="flex items-start gap-2.5 text-text">
                        <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                        <span>
              Não deu pra excluir &ldquo;{deleteErrorTarget.title}&rdquo;. Confira a conexão.
            </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => handleConfirmDelete(deleteErrorTarget)}
                        className="text-primary-text hover:underline font-medium shrink-0 cursor-pointer"
                    >
                        Tentar de novo
                    </button>
                </div>
            )}

            <EditGoalDrawer
                goal={editingGoal}
                existingGoalTitles={goals.map((g) => g.title)}
                onClose={() => setEditingGoal(null)}
                onSaveGoal={onUpdateGoal}
            />

            <DeleteGoalModal
                goal={goalToDelete}
                isDeleting={isDeleting}
                onCancel={() => setGoalToDelete(null)}
                onConfirm={handleConfirmDelete}
            />
        </div>
    )
}