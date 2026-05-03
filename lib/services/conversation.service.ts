import { connectDB } from '@/lib/db/mongoose'
import { Conversation } from '@/lib/db/models/Conversation'
import { Project } from '@/lib/db/models/Project'
import { ProductInstance } from '@/lib/db/models/ProductInstance'
import { canCreateConversation, canViewConversation } from '@/lib/access/conversation.access'
import type { SessionUser } from '@/types'

export async function getConversations(projectSlug: string, user: SessionUser) {
  await connectDB()
  const project = await Project.findOne({ slug: projectSlug }).lean()
  if (!project) return []

  const projectId = project._id.toString()

  // Admins see all, members see only their own
  const filter: any = { projectId: project._id }
  if (user.role === 'member') filter.userId = user.id

  const conversations = await Conversation.find(filter)
    .sort({ createdAt: -1 })
    .lean()

  return conversations
}

export async function createConversation(
  projectSlug: string,
  title: string = 'New Conversation',
  user: SessionUser
) {
  await connectDB()
  const project = await Project.findOne({ slug: projectSlug }).lean()
  if (!project) throw new Error('Project not found')

  const projectId = project._id.toString()
  if (!canCreateConversation(user, projectId)) throw new Error('Forbidden')

  const instance = await ProductInstance.findOne({ projectId: project._id }).lean()
  if (!instance) throw new Error('Product instance not found')

  const conversation = await Conversation.create({
    projectId: project._id,
    productInstanceId: instance._id,
    userId: user.id,
    title
  })

  return conversation
}

export async function getConversationById(
  conversationId: string,
  user: SessionUser
) {
  await connectDB()
  const conversation = await Conversation.findById(conversationId).lean()
  if (!conversation) return null

  const allowed = canViewConversation(
    user,
    conversation.projectId.toString(),
    conversation.userId.toString()
  )
  if (!allowed) return null

  return conversation
}