export interface WeeklyGoal {
    id: string
    title: string
    desiredWeeklyFrequency: number
    completedCount: number
    completedToday?: boolean
}

export interface CompletedGoalItem {
    id: string
    goalId: string
    title: string
    completedAt: string
    isToday?: boolean
}

export interface DailyCompletions {
    date: string
    label: string
    formattedDate: string
    items: CompletedGoalItem[]
}

export interface WeeklySummary {
    weekRangeLabel: string
    nextWeekStartLabel: string
    completedTotal: number
    desiredTotal: number
    goals: WeeklyGoal[]
    completionsByDay: DailyCompletions[]
}