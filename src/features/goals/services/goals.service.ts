import {api} from '../../../lib/api'
import type {
    DailyCompletions,
    WeeklyGoal,
    WeeklySummary,
} from '../types/goals.types'

interface ApiWeekGoal {
    id: string
    title: string
    desiredWeeklyFrequency: number
    completionCount: number
    completedToday: boolean
}

interface ApiCompletionItem {
    id: string
    goalId: string
    title: string
    completedAt: string
}

interface ApiCurrentWeekResponse {
    weekStartsAt: string
    weekEndsAt: string
    completed: number
    total: number
    goals: ApiWeekGoal[]
    completionsByDay: Record<string, ApiCompletionItem[]>
}

const WEEKDAY_LABELS = [
    'Domingo',
    'Segunda',
    'Terça',
    'Quarta',
    'Quinta',
    'Sexta',
    'Sábado',
]

function parseLocalDateKey(dateKey: string): Date {
    const [year, month, day] = dateKey.split('-').map(Number)
    return new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1)
}

function getLocalDateKey(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

function formatDayAndMonth(date: Date): string {
    return date.toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
    })
}

function formatWeekRangeLabel(startIso: string, endIso: string): string {
    const start = new Date(startIso)
    const end = new Date(endIso)
    const startDay = start.getDate()
    const endDay = end.getDate()
    const startMonth = start.toLocaleDateString('pt-BR', {month: 'long'})
    const endMonth = end.toLocaleDateString('pt-BR', {month: 'long'})

    if (startMonth === endMonth) {
        return `${startDay} a ${endDay} de ${endMonth}`
    }

    return `${startDay} de ${startMonth} a ${endDay} de ${endMonth}`
}

function formatNextWeekStartLabel(endIso: string): string {
    const nextSunday = new Date(endIso)
    nextSunday.setDate(nextSunday.getDate() + 1)
    return formatDayAndMonth(nextSunday)
}

function buildDayLabel(date: Date, todayKey: string, yesterdayKey: string): string {
    const key = getLocalDateKey(date)
    if (key === todayKey) return 'Hoje'
    if (key === yesterdayKey) return 'Ontem'
    return WEEKDAY_LABELS[date.getDay()] ?? ''
}

export const goalsService = {
    async getWeeklySummary(): Promise<WeeklySummary> {
        const response = await api.get<ApiCurrentWeekResponse>('/weeks/current')
        const data = response.data

        const now = new Date()
        const todayKey = getLocalDateKey(now)
        const yesterday = new Date(now)
        yesterday.setDate(now.getDate() - 1)
        const yesterdayKey = getLocalDateKey(yesterday)

        const goals: WeeklyGoal[] = data.goals.map((goal) => ({
            id: goal.id,
            title: goal.title,
            desiredWeeklyFrequency: goal.desiredWeeklyFrequency,
            completedCount: goal.completionCount,
            completedToday: goal.completedToday,
        }))

        const completionsByDay: DailyCompletions[] = Object.entries(data.completionsByDay)
            .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
            .map(([dateKey, items]) => {
                const parsedDate = parseLocalDateKey(dateKey)
                const isToday = dateKey === todayKey

                return {
                    date: dateKey,
                    label: buildDayLabel(parsedDate, todayKey, yesterdayKey),
                    formattedDate: formatDayAndMonth(parsedDate),
                    items: items.map((item) => ({
                        id: item.id,
                        goalId: item.goalId,
                        title: item.title,
                        completedAt: new Date(item.completedAt).toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit',
                        }),
                        isToday,
                    })),
                }
            })

        return {
            weekRangeLabel: formatWeekRangeLabel(data.weekStartsAt, data.weekEndsAt),
            nextWeekStartLabel: formatNextWeekStartLabel(data.weekEndsAt),
            completedTotal: data.completed,
            desiredTotal: data.total,
            goals,
            completionsByDay,
        }
    },

    async createGoal(payload: {
        title: string
        desiredWeeklyFrequency: number
    }): Promise<WeeklyGoal> {
        const response = await api.post<{
            goal: {
                id: string
                title: string
                desiredWeeklyFrequency: number
            }
        }>('/goals', {
            title: payload.title.trim(),
            desiredWeeklyFrequency: payload.desiredWeeklyFrequency,
        })

        return {
            id: response.data.goal.id,
            title: response.data.goal.title,
            desiredWeeklyFrequency: response.data.goal.desiredWeeklyFrequency,
            completedCount: 0,
            completedToday: false,
        }
    },

    async updateGoal(
        goalId: string,
        payload: { title: string; desiredWeeklyFrequency: number },
    ): Promise<{ id: string; title: string; desiredWeeklyFrequency: number }> {
        const response = await api.put<{
            goal: {
                id: string
                title: string
                desiredWeeklyFrequency: number
            }
        }>(`/goals/${goalId}`, {
            title: payload.title.trim(),
            desiredWeeklyFrequency: payload.desiredWeeklyFrequency,
        })

        return response.data.goal
    },

    async deleteGoal(goalId: string): Promise<{ id: string }> {
        await api.delete(`/goals/${goalId}`)
        return {id: goalId}
    },

    async completeGoal(goalId: string): Promise<{
        id: string
        goalId: string
        completedAt: string
    }> {
        const response = await api.post<{
            completion: {
                id: string
                goalId: string
                completedAt: string
            }
        }>(`/goals/${goalId}/completions`)

        return response.data.completion
    },

    async undoCompletion(completionId: string): Promise<void> {
        await api.delete(`/completions/${completionId}`)
    },
}