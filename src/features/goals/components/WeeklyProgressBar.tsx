interface WeeklyProgressBarProps {
    completed: number
    total: number
}

export function WeeklyProgressBar({ completed, total }: WeeklyProgressBarProps) {
    const percentage = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0

    return (
        <div className="space-y-3">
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
    )
}