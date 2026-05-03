import { z } from 'zod'

export const UpdateIntegrationsSchema = z.object({
  shopify: z.boolean(),
  crm: z.boolean()
})

export type UpdateIntegrationsInput = z.infer<typeof UpdateIntegrationsSchema>