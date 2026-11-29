import type { WeeklySummary } from '../types/goals.types'

export type MockDashboardScenario =
    | 'default'
    | 'single'
    | 'many'
    | 'unstarted'
    | 'completed'
    | 'empty'
    | 'error'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const MOCK_DEFAULT_DATA: WeeklySummary = {
    weekRangeLabel: '22 a 28 de novembro',
    nextWeekStartLabel: '29 de novembro',
    completedTotal: 19,
    desiredTotal: 32,
    goals: [
        { id: 'g1', title: 'Meditar', desiredWeeklyFrequency: 5, completedCount: 3, completedToday: true },
        { id: 'g2', title: 'Praticar exercício', desiredWeeklyFrequency: 4, completedCount: 2, completedToday: true },
        { id: 'g3', title: 'Ler 20 páginas do livro do cl...', desiredWeeklyFrequency: 3, completedCount: 1, completedToday: true },
        { id: 'g4', title: 'Acordar às 6h', desiredWeeklyFrequency: 7, completedCount: 4, completedToday: true },
        { id: 'g5', title: 'Beber 2 litros de água', desiredWeeklyFrequency: 7, completedCount: 5, completedToday: true },
        { id: 'g6', title: 'Nadar', desiredWeeklyFrequency: 2, completedCount: 1, completedToday: false },
        { id: 'g7', title: 'Estudar inglês', desiredWeeklyFrequency: 3, completedCount: 2, completedToday: false },
        { id: 'g8', title: 'Ligar para a vó', desiredWeeklyFrequency: 1, completedCount: 1, completedToday: false },
    ],
    completionsByDay: [
        {
            date: '2026-11-26',
            label: 'Hoje',
            formattedDate: '26 de novembro',
            items: [
                { id: 'c1', goalId: 'g5', title: 'Beber 2 litros de água', completedAt: '21:40', isToday: true },
                { id: 'c2', goalId: 'g1', title: 'Meditar', completedAt: '19:05', isToday: true },
                { id: 'c3', goalId: 'g3', title: 'Ler 20 páginas do li...', completedAt: '12:30', isToday: true },
                { id: 'c4', goalId: 'g2', title: 'Praticar exercício', completedAt: '07:15', isToday: true },
                { id: 'c5', goalId: 'g4', title: 'Acordar às 6h', completedAt: '06:02', isToday: true },
            ],
        },
        {
            date: '2026-11-25',
            label: 'Ontem',
            formattedDate: '25 de novembro',
            items: [
                { id: 'c6', goalId: 'g8', title: 'Ligar para a vó', completedAt: '20:11' },
                { id: 'c7', goalId: 'g5', title: 'Beber 2 litros de água', completedAt: '18:47' },
                { id: 'c8', goalId: 'g7', title: 'Estudar inglês', completedAt: '14:00' },
                { id: 'c9', goalId: 'g4', title: 'Acordar às 6h', completedAt: '06:10' },
            ],
        },
        {
            date: '2026-11-24',
            label: 'Terça',
            formattedDate: '24 de novembro',
            items: [
                { id: 'c10', goalId: 'g6', title: 'Nadar', completedAt: '19:30' },
                { id: 'c11', goalId: 'g5', title: 'Beber 2 litros de água', completedAt: '17:22' },
                { id: 'c12', goalId: 'g1', title: 'Meditar', completedAt: '08:00' },
                { id: 'c13', goalId: 'g4', title: 'Acordar às 6h', completedAt: '06:05' },
            ],
        },
        {
            date: '2026-11-23',
            label: 'Segunda',
            formattedDate: '23 de novembro',
            items: [
                { id: 'c14', goalId: 'g5', title: 'Beber 2 litros de água', completedAt: '16:40' },
                { id: 'c15', goalId: 'g7', title: 'Estudar inglês', completedAt: '15:10' },
                { id: 'c16', goalId: 'g2', title: 'Praticar exercício', completedAt: '07:20' },
            ],
        },
        {
            date: '2026-11-22',
            label: 'Domingo',
            formattedDate: '22 de novembro',
            items: [
                { id: 'c17', goalId: 'g5', title: 'Beber 2 litros de água', completedAt: '15:00' },
                { id: 'c18', goalId: 'g1', title: 'Meditar', completedAt: '10:12' },
                { id: 'c19', goalId: 'g4', title: 'Acordar às 6h', completedAt: '06:30' },
            ],
        },
    ],
}

const MOCK_SINGLE_DATA: WeeklySummary = {
    weekRangeLabel: '22 a 28 de novembro',
    nextWeekStartLabel: '29 de novembro',
    completedTotal: 1,
    desiredTotal: 5,
    goals: [
        { id: 'g1', title: 'Meditar', desiredWeeklyFrequency: 5, completedCount: 1, completedToday: true },
    ],
    completionsByDay: [
        {
            date: '2026-11-26',
            label: 'Hoje',
            formattedDate: '26 de novembro',
            items: [
                { id: 'c1', goalId: 'g1', title: 'Meditar', completedAt: '07:40', isToday: true },
            ],
        },
    ],
}

const MOCK_MANY_DATA: WeeklySummary = {
    weekRangeLabel: '22 a 28 de novembro',
    nextWeekStartLabel: '29 de novembro',
    completedTotal: 30,
    desiredTotal: 59,
    goals: [
        ...MOCK_DEFAULT_DATA.goals,
        { id: 'g9', title: 'Caminhar 30 minutos', desiredWeeklyFrequency: 5, completedCount: 2, completedToday: false },
        { id: 'g10', title: 'Tomar vitaminas', desiredWeeklyFrequency: 7, completedCount: 4, completedToday: false },
        { id: 'g11', title: 'Escrever no diário', desiredWeeklyFrequency: 3, completedCount: 1, completedToday: false },
        { id: 'g12', title: 'Arrumar a casa', desiredWeeklyFrequency: 2, completedCount: 1, completedToday: false },
        { id: 'g13', title: 'Desligar o celular às 22h', desiredWeeklyFrequency: 7, completedCount: 3, completedToday: false },
        { id: 'g14', title: 'Alongar', desiredWeeklyFrequency: 3, completedCount: 0, completedToday: false },
    ],
    completionsByDay: MOCK_DEFAULT_DATA.completionsByDay.slice(0, 2),
}

const MOCK_UNSTARTED_DATA: WeeklySummary = {
    weekRangeLabel: '22 a 28 de novembro',
    nextWeekStartLabel: '29 de novembro',
    completedTotal: 0,
    desiredTotal: 32,
    goals: MOCK_DEFAULT_DATA.goals.map((g) => ({
        ...g,
        completedCount: 0,
        completedToday: false,
    })),
    completionsByDay: [],
}

const MOCK_COMPLETED_DATA: WeeklySummary = {
    weekRangeLabel: '22 a 28 de novembro',
    nextWeekStartLabel: '29 de novembro',
    completedTotal: 32,
    desiredTotal: 32,
    goals: MOCK_DEFAULT_DATA.goals.map((g) => ({
        ...g,
        completedCount: g.desiredWeeklyFrequency,
        completedToday: true,
    })),
    completionsByDay: MOCK_DEFAULT_DATA.completionsByDay.slice(0, 2),
}

export const goalsService = {
    async getWeeklySummary(scenario: MockDashboardScenario = 'default'): Promise<WeeklySummary> {
        await delay(500)

        if (scenario === 'error') {
            throw new Error('Não foi possível carregar o resumo da sua semana.')
        }

        if (scenario === 'empty') {
            return {
                weekRangeLabel: '22 a 28 de novembro',
                nextWeekStartLabel: '29 de novembro',
                completedTotal: 0,
                desiredTotal: 0,
                goals: [],
                completionsByDay: [],
            }
        }

        if (scenario === 'single') return structuredClone(MOCK_SINGLE_DATA)
        if (scenario === 'many') return structuredClone(MOCK_MANY_DATA)
        if (scenario === 'unstarted') return structuredClone(MOCK_UNSTARTED_DATA)
        if (scenario === 'completed') return structuredClone(MOCK_COMPLETED_DATA)

        return structuredClone(MOCK_DEFAULT_DATA)
    },

    async createGoal(payload: { title: string; desiredWeeklyFrequency: number }) {
        await delay(500)

        if (!navigator.onLine) {
            throw new Error('Não deu pra salvar a meta. Confira a conexão e tente de novo.')
        }

        return {
            id: `g-${Date.now()}`,
            title: payload.title.trim(),
            desiredWeeklyFrequency: payload.desiredWeeklyFrequency,
            completedCount: 0,
            completedToday: false,
        }
    },
}