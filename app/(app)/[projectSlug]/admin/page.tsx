import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { connectDB } from '@/lib/db/mongoose'
import { Project } from '@/lib/db/models/Project'
import AdminDashboardClient from './AdminDashboardClient'

export default async function AdminPage({
  params
}: {
  params: Promise<{ projectSlug: string }>
}) {
  const { projectSlug } = await params
  const session = await getSession()

  // Server-side admin guard
  if (!session || session.role !== 'admin') {
    redirect(`/${projectSlug}/chat`)
  }

  await connectDB()
  const project = await Project.findOne({ slug: projectSlug }).lean()
  if (!project) redirect('/login')

  const hasAccess = session.projectIds.includes(project._id.toString())
  if (!hasAccess) redirect('/login')

  return <AdminDashboardClient projectSlug={projectSlug} />
}