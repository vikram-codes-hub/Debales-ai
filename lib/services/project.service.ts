import { connectDB } from '@/lib/db/mongoose'
import { Project } from '@/lib/db/models/Project'
import { ProductInstance } from '@/lib/db/models/ProductInstance'
import { canViewProject, canManageIntegrations } from '@/lib/access/project.access'
import { UpdateIntegrationsSchema } from '@/lib/validators/project.schema'
import type { SessionUser } from '@/types'
import type { z } from 'zod'

export async function getProjectBySlug(slug: string, user: SessionUser) {
  await connectDB()
  const project = await Project.findOne({ slug }).lean()
  if (!project) return null

  if (!canViewProject(user, project._id.toString())) return null
  return project
}

export async function getProductInstance(projectId: string, user: SessionUser) {
  await connectDB()
  if (!canViewProject(user, projectId)) return null

  const instance = await ProductInstance.findOne({ projectId }).lean()
  return instance
}

export async function updateIntegrations(
  projectSlug: string,
  data: z.infer<typeof UpdateIntegrationsSchema>,
  user: SessionUser
) {
  await connectDB()
  const project = await Project.findOne({ slug: projectSlug }).lean()
  if (!project) return null

  if (!canManageIntegrations(user, project._id.toString())) {
    throw new Error('Forbidden')
  }

  const updated = await ProductInstance.findOneAndUpdate(
    { projectId: project._id },
    { $set: { integrations: data } },
    { new: true }
  ).lean()

  return updated
}