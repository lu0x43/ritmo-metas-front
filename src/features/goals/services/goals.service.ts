import type { WeeklySummary } from '../types/goals.types'

export type MockDashboardScenario = 'default' | 'empty' | 'error'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const MOCK_WEEK_DATA: WeeklySummary = {
    weekRangeLabel: '22 a 28 de novembro',
    completedTotal: 19,
    desiredTotal: 32,
    goals: [
        { id: 'g1', title: 'Meditar', desiredWeeklyFrequency: 5, completedCount: 3 },
        { id: 'g2', title: 'Praticar exercício', desiredWeeklyFrequency: 4, completedCount: 2 },
        { id: 'g3', title: 'Ler 20 páginas do livro do cl...', desiredWeeklyFrequency: 3, completedCount: 1 },
        { id: 'g4', title: 'Acordar às 6h', desiredWeeklyFrequency: 7, completedCount: 4 },
        { id: 'g5', title: 'Beber 2 litros de água', desiredWeeklyFrequency: 7, completedCount: 5 },
        { id: 'g6', title: 'Nadar', desiredWeeklyFrequency: 2, completedCount: 1 },
        { id: 'g7', title: 'Estudar inglês', desiredWeeklyFrequency: 3, completedCount: 2 },
        { id: 'g8', title: 'Ligar para a vó', desiredWeeklyFrequency: 1, completedCount: 1 },
    ],
    completionsByDay: [
        {
            date: '2026-11-26',
            label: 'Hoje',
            formattedDate: '26 de novembro',
            items: [
                { id: 'c1', goalId: 'g5', title: 'Beber 2 litros de água', completedAt: '2026-11-26T21:40:00' },
                { id: 'c2', goalId: 'g1', title: 'Meditar', completedAt: '2026-11-26T19:05:00' },
                { id: 'c3', goalId: 'g3', title: 'Ler 20 páginas do li...', completedAt: '2026-11-26T12:30:00' },
                { id: 'c4', goalId: 'g2', title: 'Praticar exercício', completedAt: '2026-11-26T07:15:00' },
                { id: 'c5', goalId: 'g4', title: 'Acordar às 6h', completedAt: '2026-11-26T06:02:00' },
            ],
        },
        {
            date: '2026-11-25',
            label: 'Ontem',
            formattedDate: '25 de novembro',
            items: [
                { id: 'c6', goalId: 'g8', title: 'Ligar para a vó', completedAt: '2026-11-25T20:11:00' },
                { id: 'c7', goalId: 'g5', title: 'Beber 2 litros de água', completedAt: '2026-11-25T18:47:00' },
                { id: 'c8', goalId: 'g7', title: 'Estudar inglês', completedAt: '2026-11-25T14:00:00' },
                { id: 'c9', goalId: 'g4', title: 'Acordar às 6h', completedAt: '2026-11-25T06:10:00' },
            ],
        },
    ],
}

export const goalsService = {
    async getWeeklySummary(scenario: MockDashboardScenario = 'default'): Promise<WeeklySummary> {
        await delay(700)

        if (scenario === 'error') {
            throw new Error('Não foi possível carregar o resumo da sua semana. Tente novamente.')
        }

        if (scenario === 'empty') {
            return {
                weekRangeLabel: '22 a 28 de novembro',
                completedTotal: 0,
                desiredTotal: 0,
                goals: [],
                completionsByDay: [],
            }
        }

        return MOCK_WEEK_DATA
    },
}