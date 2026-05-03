import { z } from 'zod'

export const CreateConversationSchema = z.object({
  productInstanceId: z.string().min(1),
  title: z.string().optional()
})

export type CreateConversationInput = z.infer<typeof CreateConversationSchema>