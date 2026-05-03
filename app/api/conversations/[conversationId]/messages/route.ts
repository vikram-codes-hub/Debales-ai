import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { sendMessage } from '@/lib/services/message.service'
import { SendMessageSchema } from '@/lib/validators/message.schema'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const { conversationId } = await params
    const user = await getSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const { content } = SendMessageSchema.parse(body)

    const message = await sendMessage(conversationId, content, user)
    return NextResponse.json({ message }, { status: 201 })
  } catch (err: any) {
    if (err.message === 'Forbidden') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
    if (err.message === 'Not found') {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}