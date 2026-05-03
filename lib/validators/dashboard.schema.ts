import { z } from 'zod'

export const WidgetSchema = z.object({
  type: z.enum(['stats-card', 'integration-toggle', 'conversation-table', 'activity-feed']),
  label: z.string(),
  order: z.number()
})

export const SectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  widgets: z.array(WidgetSchema)
})

export const DashboardConfigSchema = z.object({
  sections: z.array(SectionSchema)
})

export type DashboardConfigInput = z.infer<typeof DashboardConfigSchema>