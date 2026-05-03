import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { connectDB } from '@/lib/db/mongoose'
import { Project } from '@/lib/db/models/Project'

export default async function ProjectSlugLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ projectSlug: string }>
}) {
  const { projectSlug } = await params
  const session = await getSession()
  if (!session) redirect('/login')

  // Verify the user has access to this specific project
  await connectDB()
  const project = await Project.findOne({ slug: projectSlug }).lean()

  if (!project) redirect('/login')

  const hasAccess = session.projectIds.includes(project._id.toString())
  if (!hasAccess) redirect('/login')

  return <>{children}</>
}