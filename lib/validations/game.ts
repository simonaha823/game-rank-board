import { z } from 'zod'

export const searchSchema = z.object({
  query: z.string().max(100),
  category: z.string().optional(),
})

export type SearchFormValues = z.infer<typeof searchSchema>
