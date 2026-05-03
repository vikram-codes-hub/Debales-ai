import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { getDashboardConfig, getDashboardStats } from '@/lib/services/dashboard.service'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ projectSlug: string }> }
) {
  try {
    const { projectSlug } = await params
    const user = await getSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const [config, stats] = await Promise.all([
      getDashboardConfig(projectSlug, user),
      getDashboardStats(projectSlug, user)
    ])

    if (!config) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json({ config, stats })
  } catch (err: any) {
    if (err.message === 'Forbidden') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}