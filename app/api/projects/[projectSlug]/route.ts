import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { getProjectBySlug, getProductInstance } from '@/lib/services/project.service'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ projectSlug: string }> }
) {
  try {
    const { projectSlug } = await params
    const user = await getSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const project = await getProjectBySlug(projectSlug, user)
    if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const instance = await getProductInstance(project._id.toString(), user)

    return NextResponse.json({ project, instance })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}