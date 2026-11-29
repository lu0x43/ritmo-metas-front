import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, Minus, Plus, Loader2 } from 'lucide-react'
import { createGoalSchema, type CreateGoalFormData } from '../schemas/goal.schemas'

interface CreateGoalDrawerProps {
    isOpen: boolean
    onClose: () => void
    onCreateGoal: (data: CreateGoalFormData) => Promise<void> | void
}

export function CreateGoalDrawer({
                                     isOpen,
                                     onClose,
                                     onCreateGoal,
                                 }: CreateGoalDrawerProps) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors, isSubmitting, isValid },
    } = useForm<CreateGoalFormData>({
        resolver: zodResolver(createGoalSchema),
        mode: 'onChange',
        defaultValues: {
            title: '',
            desiredWeeklyFrequency: 3,
        },
    })

    const frequency = watch('desiredWeeklyFrequency')

    useEffect(() => {
        if (isOpen) {
            reset({ title: '', desiredWeeklyFrequency: 3 })
        }
    }, [isOpen, reset])

    useEffect(() => {
        if (!isOpen) return

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                onClose()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isOpen, onClose])

    if (!isOpen) return null

    function handleDecrement() {
        if (frequency > 1) {
            setValue('desiredWeeklyFrequency', frequency - 1, { shouldValidate: true })
        }
    }

    function handleIncrement() {
        if (frequency < 7) {
            setValue('desiredWeeklyFrequency', frequency + 1, { shouldValidate: true })
        }
    }

    async function onSubmit(data: CreateGoalFormData) {
        await onCreateGoal(data)
        onClose()
    }

    return (
        <div
            className="fixed inset-0 z-50 flex flex-col justify-end lg:flex-row lg:justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-goal-title"
        >
            <div
                onClick={onClose}
                className="fixed inset-0 bg-overlay transition-opacity duration-medium ease-ritmo"
                aria-hidden="true"
            />

            <div className="relative z-10 w-full lg:w-[400px] lg:h-full bg-bg border-t lg:border-t-0 lg:border-l border-border rounded-t-xl lg:rounded-none shadow-strong flex flex-col justify-between px-5 pt-3 pb-6 lg:p-6">
                {/* Handle visual exclusivo do Bottom Sheet Mobile */}
                <div className="lg:hidden flex justify-center pb-3">
                    <span className="w-9 h-1 rounded-full bg-border-hover" aria-hidden="true" />
                </div>

                <form
                    id="create-goal-form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex-1 flex flex-col justify-between gap-8"
                    noValidate
                >
                    <div className="space-y-6">
                        <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1.5">
                                <h2
                                    id="create-goal-title"
                                    className="text-lg sm:text-xl font-semibold text-text tracking-tight"
                                >
                                    Cadastrar meta
                                </h2>
                                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                                    Uma atividade que te faz bem e quantas vezes por semana você quer fazer.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Fechar"
                                className="p-1.5 rounded-sm text-text-muted hover:text-text hover:bg-tint-hover-soft transition-colors duration-quick cursor-pointer shrink-0"
                            >
                                <X className="w-5 h-5 stroke-[1.5]" />
                            </button>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="goal-title" className="block text-xs sm:text-sm font-medium text-text">
                                Qual a atividade?
                            </label>
                            <input
                                id="goal-title"
                                type="text"
                                autoFocus
                                placeholder="Meditar, nadar, ler..."
                                {...register('title')}
                                className={`w-full bg-surface border rounded-md px-3.5 py-3 text-sm text-text placeholder:text-text-placeholder transition-colors duration-quick ${
                                    errors.title
                                        ? 'border-danger'
                                        : 'border-border hover:border-border-hover focus:border-primary'
                                }`}
                            />
                            {errors.title && (
                                <p className="text-xs text-danger">{errors.title.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                          <span className="block text-xs sm:text-sm font-medium text-text">
                            Quantas vezes por semana?
                          </span>

                            <div className="flex items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={handleDecrement}
                                    disabled={frequency <= 1}
                                    aria-label="Diminuir frequência semanal"
                                    className="w-11 h-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed disabled:opacity-40 disabled:cursor-not-allowed text-text flex items-center justify-center transition-colors duration-quick cursor-pointer shrink-0"
                                >
                                    <Minus className="w-4 h-4 stroke-[1.8]" />
                                </button>

                                <div className="flex-1 h-11 rounded-md bg-surface border border-border px-4 flex items-center justify-center gap-1.5 text-sm select-none">
                                    <span className="font-semibold text-text tabular-nums">{frequency}</span>
                                    <span className="text-text-muted">x na semana</span>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleIncrement}
                                    disabled={frequency >= 7}
                                    aria-label="Aumentar frequência semanal"
                                    className="w-11 h-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed disabled:opacity-40 disabled:cursor-not-allowed text-text flex items-center justify-center transition-colors duration-quick cursor-pointer shrink-0"
                                >
                                    <Plus className="w-4 h-4 stroke-[1.8]" />
                                </button>
                            </div>

                            <p className="text-xs text-text-placeholder">
                                De 1 a 7 vezes por semana.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="h-11 rounded-md bg-fill-1 hover:bg-fill-2 active:bg-tint-pressed text-text font-medium text-sm transition-colors duration-quick cursor-pointer"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={!isValid || isSubmitting}
                            className={`h-11 rounded-md font-semibold text-sm flex items-center justify-center gap-2 transition-colors duration-quick ${
                                !isValid || isSubmitting
                                    ? 'bg-fill-1 text-text-disabled cursor-not-allowed'
                                    : 'bg-primary hover:bg-primary-hover active:bg-primary-pressed text-on-primary cursor-pointer'
                            }`}
                        >
                            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                            <span>{isSubmitting ? 'Salvando...' : 'Salvar'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}