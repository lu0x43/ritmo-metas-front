import { useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import type { WeeklyGoal } from '../types/goals.types'

interface DeleteGoalModalProps {
    goal: WeeklyGoal | null
    isDeleting: boolean
    onCancel: () => void
    onConfirm: (goal: WeeklyGoal) => void
}

export function DeleteGoalModal({
                                    goal,
                                    isDeleting,
                                    onCancel,
                                    onConfirm,
                                }: DeleteGoalModalProps) {
    useEffect(() => {
        if (!goal) return

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape' && !isDeleting) {
                onCancel()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [goal, isDeleting, onCancel])

    if (!goal) return null

    return (
        <div
            className="fixed inset-0 z-50 flex flex-col justify-end lg:items-center lg:justify-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-goal-title"
        >
            <div
                onClick={() => !isDeleting && onCancel()}
                className="fixed inset-0 bg-overlay transition-opacity duration-medium ease-ritmo"
                aria-hidden="true"
            />

            <div className="relative z-10 w-full lg:max-w-[400px] bg-surface border-t lg:border border-border rounded-t-xl lg:rounded-xl shadow-strong px-5 pt-3 pb-6 lg:p-6 space-y-6">
                <div className="lg:hidden flex justify-center">
                    <span className="w-9 h-1 rounded-full bg-border-hover" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                    <h2
                        id="delete-goal-title"
                        className="text-lg font-semibold text-text tracking-tight"
                    >
                        Excluir &ldquo;{goal.title}&rdquo;?
                    </h2>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                        {goal.completedCount > 0
                            ? `${goal.completedCount === 1 ? 'A 1 vez' : `As ${goal.completedCount} vezes`} que você marcou nesta semana também saem do histórico. Não dá pra desfazer.`
                            : 'Essa meta será removida da sua semana. Não dá pra desfazer.'}
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row lg:justify-end gap-2.5">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isDeleting}
                        className="order-2 lg:order-1 h-11 lg:h-10 px-4 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed disabled:opacity-40 text-text font-medium text-sm transition-colors duration-quick cursor-pointer"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        onClick={() => onConfirm(goal)}
                        disabled={isDeleting}
                        className="order-1 lg:order-2 h-11 lg:h-10 px-4 rounded-md bg-danger hover:opacity-90 disabled:opacity-90 text-on-primary font-semibold text-sm flex items-center justify-center gap-2 transition-opacity duration-quick cursor-pointer"
                    >
                        {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
                        <span>{isDeleting ? 'Excluindo...' : 'Excluir meta'}</span>
                    </button>
                </div>
            </div>
        </div>
    )
}