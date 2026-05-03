import type { SessionUser } from '@/types'

export function canViewProject(
  user: SessionUser,
  projectId: string
): boolean {
  return user.projectIds.includes(projectId)
}

export function canAdminProject(
  user: SessionUser,
  projectId: string
): boolean {
  return user.role === 'admin' && user.projectIds.includes(projectId)
}

export function canManageIntegrations(
  user: SessionUser,
  projectId: string
): boolean {
  return canAdminProject(user, projectId)
}