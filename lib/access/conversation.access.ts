import type { SessionUser } from '@/types'

export function canViewConversation(
  user: SessionUser,
  projectId: string,
  conversationUserId: string
): boolean {
  // Admin can view all conversations in their project
  if (user.role === 'admin' && user.projectIds.includes(projectId)) return true
  // Member can only view their own conversations
  return user.id === conversationUserId
}

export function canCreateConversation(
  user: SessionUser,
  projectId: string
): boolean {
  return user.projectIds.includes(projectId)
}

export function canSendMessage(
  user: SessionUser,
  projectId: string,
  conversationUserId: string
): boolean {
  return canViewConversation(user, projectId, conversationUserId)
}