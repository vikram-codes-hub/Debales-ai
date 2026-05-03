import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { getConversationById } from '@/lib/services/conversation.service'
import { Message } from '@/lib/db/models/Message'
import { connectDB } from '@/lib/db/mongoose'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const { conversationId } = await params
    const user = await getSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const conversation = await getConversationById(conversationId, user)
    if (!conversation) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    await connectDB()
    const messages = await Message.find({ conversationId }).sort({ createdAt: 1 }).lean()

    return NextResponse.json({ conversation, messages })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}