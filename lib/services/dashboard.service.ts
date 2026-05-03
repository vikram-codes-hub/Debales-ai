import { connectDB } from '@/lib/db/mongoose'
import { DashboardConfig } from '@/lib/db/models/DashboardConfig'
import { Project } from '@/lib/db/models/Project'
import { Conversation } from '@/lib/db/models/Conversation'
import { Message } from '@/lib/db/models/Message'
import { User } from '@/lib/db/models/User'
import { canAdminProject } from '@/lib/access/project.access'
import type { SessionUser } from '@/types'

export async function getDashboardConfig(projectSlug: string, user: SessionUser) {
  await connectDB()
  const project = await Project.findOne({ slug: projectSlug }).lean()
  if (!project) return null

  if (!canAdminProject(user, project._id.toString())) {
    throw new Error('Forbidden')
  }

  const config = await DashboardConfig.findOne({ projectId: project._id }).lean()
  return config
}

export async function getDashboardStats(projectSlug: string, user: SessionUser) {
  await connectDB()
  const project = await Project.findOne({ slug: projectSlug }).lean()
  if (!project) return null

  if (!canAdminProject(user, project._id.toString())) {
    throw new Error('Forbidden')
  }

  const projectId = project._id

  const [totalConversations, totalUsers, conversations] = await Promise.all([
    Conversation.countDocuments({ projectId }),
    User.countDocuments({ projectIds: projectId }),
    Conversation.find({ projectId }).sort({ createdAt: -1 }).limit(5).lean()
  ])

  const conversationIds = conversations.map(c => c._id)
  const totalMessages = await Message.countDocuments({
    conversationId: { $in: conversationIds }
  })

  return {
    totalConversations,
    totalMessages,
    totalUsers,
    recentConversations: conversations
  }
}