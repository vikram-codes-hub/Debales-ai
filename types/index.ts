export type UserRole = 'admin' | 'member'

export type WidgetType = 'stats-card' | 'integration-toggle' | 'conversation-table' | 'activity-feed'

export interface SessionUser {
  id: string
  name: string
  email: string
  role: UserRole
  projectIds: string[]
}