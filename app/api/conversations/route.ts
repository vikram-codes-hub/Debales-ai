import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { getConversations, createConversation } from '@/lib/services/conversation.service'
import { CreateConversationSchema } from '@/lib/validators/conversation.schema'
import { z } from 'zod'

const QuerySchema = z.object({
  projectSlug: z.string().min(1)
})

export async function GET(req: NextRequest) {
  try {
    const user = await getSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const { projectSlug } = QuerySchema.parse({ projectSlug: searchParams.get('projectSlug') })

    const conversations = await getConversations(projectSlug, user)
    return NextResponse.json({ conversations })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const projectSlug = searchParams.get('projectSlug') || ''

    const body = await req.json()
    const { title } = CreateConversationSchema.parse(body)

    const conversation = await createConversation(projectSlug, title, user)
    return NextResponse.json({ conversation }, { status: 201 })
  } catch (err: any) {
    if (err.message === 'Forbidden') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}