import { CheckCircle2 } from 'lucide-react'
import type { DailyCompletions } from '../types/goals.types'

interface DailyHistoryListProps {
    days: DailyCompletions[]
    disabled?: boolean
    onUndoCompletion: (completionId: string, goalId: string) => void
}

export function DailyHistoryList({
                                     days,
                                     disabled = false,
                                     onUndoCompletion,
                                 }: DailyHistoryListProps) {
    return (
        <div className="space-y-6">
            <h2 className="text-lg sm:text-xl font-semibold text-text tracking-tight">Sua semana</h2>

            {days.length === 0 ? (
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed max-w-md">
                    Você ainda não completou nenhuma meta nesta semana. Quando fizer uma, toque nela aqui em
                    cima.
                </p>
            ) : (
                <div className="space-y-6">
                    {days.map((day) => (
                        <div key={day.date} className="space-y-3">
                            {/* Cabeçalho do dia: Hoje (26 de novembro) */}
                            <h3 className="text-base sm:text-lg font-medium text-text flex items-baseline gap-2">
                                <span>{day.label}</span>
                                <span className="text-xs font-normal text-text-placeholder">
                  ({day.formattedDate})
                </span>
                            </h3>

                            {/* Lista de conclusões do dia */}
                            <ul className="space-y-3">
                                {day.items.map((item) => (
                                    <li
                                        key={item.id}
                                        className="flex items-center justify-between lg:justify-start gap-2.5 text-xs sm:text-sm"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 stroke-[1.8]" />

                                            {/* Texto Desktop */}
                                            <p className="hidden lg:block text-text-muted truncate">
                                                Você completou{' '}
                                                <span className="text-text font-medium">{item.title}</span> às{' '}
                                                <span>{item.completedAt}</span>
                                            </p>

                                            {/* Título Mobile */}
                                            <span className="lg:hidden text-text font-medium truncate">
                        {item.title}
                      </span>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            {/* Horário Mobile */}
                                            <span className="lg:hidden text-text-muted tabular-nums text-xs">
                        {item.completedAt}
                      </span>

                                            {!disabled && (
                                                <button
                                                    type="button"
                                                    onClick={() => onUndoCompletion(item.id, item.goalId)}
                                                    className="text-xs text-text-placeholder hover:text-text-muted underline underline-offset-2 transition-colors duration-quick cursor-pointer"
                                                >
                                                    Desfazer
                                                </button>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}