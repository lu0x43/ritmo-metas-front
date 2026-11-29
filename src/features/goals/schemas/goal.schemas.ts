import { z } from 'zod'

export const createGoalSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, 'Dê um nome para a meta.')
        .max(60, 'Use no máximo 60 caracteres para o nome da atividade.'),
    desiredWeeklyFrequency: z
        .number({ error: 'Escolha de 1 a 7 vezes.' })
        .int('Escolha de 1 a 7 vezes.')
        .min(1, 'Escolha de 1 a 7 vezes.')
        .max(7, 'Escolha de 1 a 7 vezes.'),
})

export type CreateGoalFormData = z.infer<typeof createGoalSchema>