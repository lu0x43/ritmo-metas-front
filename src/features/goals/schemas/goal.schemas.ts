import { z } from 'zod'

export const createGoalSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, 'Informe qual atividade você quer praticar.')
        .max(60, 'Use no máximo 60 caracteres para o nome da atividade.'),
    desiredWeeklyFrequency: z
        .number()
        .int()
        .min(1, 'Mínimo de 1 vez por semana.')
        .max(7, 'Máximo de 7 vezes por semana.'),
})

export type CreateGoalFormData = z.infer<typeof createGoalSchema>