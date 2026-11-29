import { CheckCircle2 } from 'lucide-react'

interface WeeklyProgressBarProps {
    completed: number
    total: number
    nextWeekStartLabel: string
}

export function WeeklyProgressBar({
                                      completed,
                                      total,
                                      nextWeekStartLabel,
                                  }: WeeklyProgressBarProps) {
    const percentage = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0
    const isWeekCompleted = total > 0 && completed >= total

    return (
        <div className="space-y-4">
            <div className="space-y-3">
                {/* Barra de progresso */}
                <div
                    role="progressbar"
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="w-full h-2 bg-fill-1 rounded-full overflow-hidden"
                >
                    <div
                        className="h-full bg-primary rounded-full transition-all duration-fast ease-ritmo"
                        style={{ width: `${percentage}%` }}
                    />
                </div>

                {/* Resumo textual */}
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <p className="text-text-muted">
                        Você completou{' '}
                        <span className="text-text font-medium">{completed}</span> de{' '}
                        <span className="text-text font-medium">{total}</span> vezes nesta semana.
                    </p>
                    <span className="text-text font-medium tabular-nums shrink-0">
            {percentage}%
          </span>
                </div>
            </div>

            {/* Card de Celebração — Semana Fechada (100%) */}
            {isWeekCompleted && (
                <div
                    role="status"
                    className="bg-primary-soft border border-primary/20 rounded-md p-4 flex items-start gap-3"
                >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5 stroke-[1.8]" />
                    <div className="space-y-1">
                        <h2 className="text-sm sm:text-base font-semibold text-text leading-snug">
                            Semana fechada
                        </h2>
                        <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                            Você completou as {total} vezes que planejou. A próxima semana começa domingo,{' '}
                            {nextWeekStartLabel}.
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}