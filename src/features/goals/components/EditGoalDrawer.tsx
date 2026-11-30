import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, Minus, Plus, Loader2, AlertCircle, Info } from 'lucide-react'
import { createGoalSchema, type CreateGoalFormData } from '../schemas/goal.schemas'
import type { WeeklyGoal } from '../types/goals.types'

interface EditGoalDrawerProps {
    goal: WeeklyGoal | null
    existingGoalTitles: string[]
    onClose: () => void
    onSaveGoal: (goalId: string, data: CreateGoalFormData) => Promise<void>
}

export function EditGoalDrawer({
                                   goal,
                                   existingGoalTitles,
                                   onClose,
                                   onSaveGoal,
                               }: EditGoalDrawerProps) {
    const [submitError, setSubmitError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        setError,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<CreateGoalFormData>({
        resolver: zodResolver(createGoalSchema),
        mode: 'onSubmit',
        reValidateMode: 'onChange',
        defaultValues: {
            title: '',
            desiredWeeklyFrequency: 3,
        },
    })

    const frequency = watch('desiredWeeklyFrequency')

    useEffect(() => {
        if (goal) {
            setSubmitError(null)
            reset({
                title: goal.title,
                desiredWeeklyFrequency: goal.desiredWeeklyFrequency,
            })
        }
    }, [goal, reset])

    useEffect(() => {
        if (!goal) return

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape' && !isSubmitting) {
                onClose()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [goal, isSubmitting, onClose])

    if (!goal) return null

    const numericFrequency = Number(frequency)
    const isFrequencyOutOfRange =
        Number.isNaN(numericFrequency) || numericFrequency < 1 || numericFrequency > 7

    const willCloseGoalUntilSunday =
        !isFrequencyOutOfRange &&
        goal.completedCount > 0 &&
        numericFrequency <= goal.completedCount

    function handleDecrement() {
        const current = Number.isNaN(numericFrequency) ? goal!.desiredWeeklyFrequency : numericFrequency
        const next = Math.min(7, Math.max(1, current - 1))
        setValue('desiredWeeklyFrequency', next, { shouldValidate: true })
    }

    function handleIncrement() {
        const current = Number.isNaN(numericFrequency) ? goal!.desiredWeeklyFrequency : numericFrequency
        const next = Math.max(1, Math.min(7, current + 1))
        setValue('desiredWeeklyFrequency', next, { shouldValidate: true })
    }

    async function onSubmit(data: CreateGoalFormData) {
        if (!goal) return
        setSubmitError(null)

        const normalizedNewTitle = data.title.trim().toLowerCase()
        const normalizedCurrentTitle = goal.title.trim().toLowerCase()

        if (normalizedNewTitle !== normalizedCurrentTitle) {
            const isDuplicate = existingGoalTitles.some(
                (existing) => existing.trim().toLowerCase() === normalizedNewTitle,
            )

            if (isDuplicate) {
                setError('title', {
                    type: 'manual',
                    message: `Você já tem a meta "${data.title.trim()}". Use outro nome.`,
                })
                return
            }
        }

        try {
            await onSaveGoal(goal.id, {
                title: data.title.trim(),
                desiredWeeklyFrequency: data.desiredWeeklyFrequency,
            })
            onClose()
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : 'Não deu pra salvar as alterações. Confira a conexão e tente de novo.',
            )
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex flex-col justify-end lg:flex-row lg:justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-goal-title"
        >
            <div
                onClick={() => !isSubmitting && onClose()}
                className="fixed inset-0 bg-overlay transition-opacity duration-medium ease-ritmo"
                aria-hidden="true"
            />

            <div className="relative z-10 w-full max-h-[92dvh] overflow-y-auto lg:max-h-none lg:w-[400px] lg:h-full bg-bg border-t lg:border-t-0 lg:border-l border-border rounded-t-xl lg:rounded-none shadow-strong flex flex-col justify-between px-5 pt-3 pb-6 lg:p-6">
                <div className="lg:hidden flex justify-center pb-3 shrink-0">
                    <span className="w-9 h-1 rounded-full bg-border-hover" aria-hidden="true" />
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex-1 flex flex-col justify-between gap-8"
                    noValidate
                >
                    <div className="space-y-6">
                        {/* Cabeçalho */}
                        <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1.5">
                                <h2
                                    id="edit-goal-title"
                                    className="text-lg sm:text-xl font-semibold text-text tracking-tight"
                                >
                                    Editar meta
                                </h2>
                                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                                    Mude o nome ou quantas vezes por semana. O que você já marcou continua contando.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isSubmitting}
                                aria-label="Fechar"
                                className="p-1.5 rounded-sm text-text-muted hover:text-text hover:bg-tint-hover-soft transition-colors duration-quick cursor-pointer shrink-0 disabled:opacity-50"
                            >
                                <X className="w-5 h-5 stroke-[1.5]" />
                            </button>
                        </div>

                        {/* Campo: Qual a atividade? */}
                        <div className="space-y-2">
                            <label htmlFor="edit-goal-name" className="block text-xs sm:text-sm font-medium text-text">
                                Qual a atividade?
                            </label>
                            <input
                                id="edit-goal-name"
                                type="text"
                                autoFocus
                                disabled={isSubmitting}
                                placeholder="Meditar, nadar, ler..."
                                {...register('title')}
                                className={`w-full bg-surface border rounded-md px-3.5 py-3 text-sm text-text placeholder:text-text-placeholder transition-colors duration-quick ${
                                    errors.title
                                        ? 'border-danger'
                                        : 'border-border hover:border-border-hover focus:border-primary'
                                }`}
                            />
                            {errors.title && (
                                <p role="alert" className="text-xs text-danger">
                                    {errors.title.message}
                                </p>
                            )}
                        </div>

                        {/* Campo: Quantas vezes por semana? */}
                        <div className="space-y-2">
                            <label
                                htmlFor="edit-goal-frequency"
                                className="block text-xs sm:text-sm font-medium text-text"
                            >
                                Quantas vezes por semana?
                            </label>

                            <div className="flex items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={handleDecrement}
                                    disabled={isSubmitting || numericFrequency <= 1}
                                    aria-label="Diminuir frequência semanal"
                                    className="w-11 h-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed disabled:opacity-40 disabled:cursor-not-allowed text-text flex items-center justify-center transition-colors duration-quick cursor-pointer shrink-0"
                                >
                                    <Minus className="w-4 h-4 stroke-[1.8]" />
                                </button>

                                <div
                                    className={`flex-1 h-11 rounded-md bg-surface border px-4 flex items-center justify-center gap-1.5 text-sm transition-colors duration-quick ${
                                        errors.desiredWeeklyFrequency || isFrequencyOutOfRange
                                            ? 'border-danger'
                                            : 'border-border hover:border-border-hover focus-within:border-primary'
                                    }`}
                                >
                                    <input
                                        id="edit-goal-frequency"
                                        type="number"
                                        inputMode="numeric"
                                        disabled={isSubmitting}
                                        {...register('desiredWeeklyFrequency', { valueAsNumber: true })}
                                        className="w-7 bg-transparent text-right font-semibold text-text tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    />
                                    <span className="text-text-muted select-none">x na semana</span>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleIncrement}
                                    disabled={isSubmitting || numericFrequency >= 7}
                                    aria-label="Aumentar frequência semanal"
                                    className="w-11 h-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed disabled:opacity-40 disabled:cursor-not-allowed text-text flex items-center justify-center transition-colors duration-quick cursor-pointer shrink-0"
                                >
                                    <Plus className="w-4 h-4 stroke-[1.8]" />
                                </button>
                            </div>

                            {errors.desiredWeeklyFrequency ? (
                                <p role="alert" className="text-xs text-danger">
                                    {errors.desiredWeeklyFrequency.message}
                                </p>
                            ) : (
                                <p className="text-xs text-text-placeholder">
                                    {numericFrequency === 1
                                        ? 'Uma vez já conta.'
                                        : 'De 1 a 7 vezes por semana.'}
                                </p>
                            )}
                        </div>

                        {/* Aviso contextual quando a nova quantidade é menor ou igual ao que já foi feito */}
                        {willCloseGoalUntilSunday && (
                            <div
                                role="status"
                                className="bg-surface border border-border rounded-md p-3.5 flex items-start gap-3 text-xs sm:text-sm text-text-muted leading-relaxed"
                            >
                                <Info className="w-4 h-4 text-text-muted shrink-0 mt-0.5" />
                                <p>
                                    Você já marcou {goal.completedCount}{' '}
                                    {goal.completedCount === 1 ? 'vez' : 'vezes'} nesta semana. Com{' '}
                                    {numericFrequency}, a meta fica fechada até domingo.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Rodapé: Erro de Rede/API + Botões */}
                    <div className="space-y-3 pt-2">
                        {submitError && (
                            <div
                                role="alert"
                                className="bg-danger-bg border border-danger/30 rounded-md p-3.5 flex items-start gap-2.5 text-xs text-text leading-relaxed"
                            >
                                <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                                <span>{submitError}</span>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isSubmitting}
                                className="h-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed disabled:opacity-50 text-text font-medium text-sm transition-colors duration-quick cursor-pointer"
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="h-11 rounded-md bg-primary hover:bg-primary-hover active:bg-primary-pressed disabled:opacity-90 text-on-primary font-semibold text-sm flex items-center justify-center gap-2 transition-colors duration-quick cursor-pointer"
                            >
                                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                                <span>
                  {isSubmitting
                      ? 'Salvando...'
                      : submitError
                          ? 'Tentar de novo'
                          : 'Salvar alterações'}
                </span>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}