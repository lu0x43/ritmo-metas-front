import {Check, Plus} from 'lucide-react'
import type {WeeklyGoal} from '../types/goals.types'

interface GoalPillListProps {
    goals: WeeklyGoal[]
    disabled?: boolean
    onCompleteGoal: (goalId: string) => void
    onManageGoals: () => void
}

export function GoalPillList({
                                 goals,
                                 disabled = false,
                                 onCompleteGoal,
                                 onManageGoals,
                             }: GoalPillListProps) {
    return (
        <div className="border-t border-divider pt-5 space-y-6">
            <div className="flex flex-wrap gap-2.5">
                {goals.map((goal) => {
                    const isWeeklyCompleted = goal.completedCount >= goal.desiredWeeklyFrequency
                    const isDoneToday = Boolean(goal.completedToday) && !isWeeklyCompleted
                    const isActionable = !isWeeklyCompleted && !disabled

                    return (
                        <button
                            key={goal.id}
                            type="button"
                            disabled={!isActionable}
                            onClick={() => onCompleteGoal(goal.id)}
                            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm border transition-colors duration-quick ${
                                isWeeklyCompleted
                                    ? 'bg-fill-1 border-border text-text-muted cursor-default'
                                    : isDoneToday
                                        ? 'bg-transparent border-border text-text-muted cursor-default'
                                        : disabled
                                            ? 'bg-transparent border-dashed border-border text-text-disabled cursor-not-allowed'
                                            : 'bg-transparent border-dashed border-border hover:border-border-hover hover:bg-tint-hover-soft active:bg-tint-pressed text-text cursor-pointer'
                            }`}
                        >
                            {isWeeklyCompleted ? (
                                <Check className="w-3.5 h-3.5 text-primary stroke-[2.2] shrink-0"/>
                            ) : isDoneToday ? (
                                <Check className="w-3.5 h-3.5 text-text-muted stroke-[2] shrink-0"/>
                            ) : (
                                <Plus className="w-3.5 h-3.5 text-text-muted stroke-[2] shrink-0"/>
                            )}

                            <span className="truncate max-w-[200px] sm:max-w-[230px]">{goal.title}</span>

                            <span
                                className={`text-xs tabular-nums shrink-0 ${
                                    isWeeklyCompleted ? 'text-primary font-medium' : 'text-text-placeholder'
                                }`}
                            >
                {goal.completedCount}/{goal.desiredWeeklyFrequency}
              </span>
                        </button>
                    )
                })}
            </div>

            <div>
                <button
                    type="button"
                    onClick={onManageGoals}
                    className="text-xs sm:text-sm text-text-muted hover:text-text underline underline-offset-4 transition-colors duration-quick cursor-pointer"
                >
                    Gerenciar metas
                </button>
            </div>
        </div>
    )
}