import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { updateIntegrations } from '@/lib/services/project.service'
import { UpdateIntegrationsSchema } from '@/lib/validators/project.schema'

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ projectSlug: string }> }
) {
  try {
    const { projectSlug } = await params
    const user = await getSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const data = UpdateIntegrationsSchema.parse(body)

    const updated = await updateIntegrations(projectSlug, data, user)
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json({ instance: updated })
  } catch (err: any) {
    if (err.message === 'Forbidden') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}