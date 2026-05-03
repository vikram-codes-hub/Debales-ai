import { connectDB } from '@/lib/db/mongoose'
import { Message } from '@/lib/db/models/Message'
import { ProductInstance } from '@/lib/db/models/ProductInstance'
import { getConversationById } from './conversation.service'
import { canSendMessage } from '@/lib/access/conversation.access'
import { getIntegrationContext } from './integration.service'
import { callGemini } from '@/lib/gemini'
import type { SessionUser } from '@/types'

export async function sendMessage(
  conversationId: string,
  content: string,
  user: SessionUser
) {
  await connectDB()

  const conversation = await getConversationById(conversationId, user)
  if (!conversation) throw new Error('Not found')

  const allowed = canSendMessage(
    user,
    conversation.projectId.toString(),
    conversation.userId.toString()
  )
  if (!allowed) throw new Error('Forbidden')

  // Save user message
  await Message.create({
    conversationId,
    role: 'user',
    content,
    steps: []
  })

  // Get integration context
  const instance = await ProductInstance.findById(conversation.productInstanceId).lean()
  const integrationContext = instance
    ? getIntegrationContext(instance.integrations)
    : 'No integrations enabled.'

  // Build steps for UI
  const steps = ['Analyzing request...']
  if (instance?.integrations?.shopify) steps.push('Fetching Shopify data...')
  if (instance?.integrations?.crm) steps.push('Fetching CRM data...')
  steps.push('Generating response...')

  // Call Gemini
  const systemPrompt = `You are an AI Sales Assistant for a business.
You have access to the following business data:

${integrationContext}

Answer the user's question using this data when relevant. Be concise and helpful.`

  const aiContent = await callGemini(systemPrompt, content)

  // Save assistant message
  const assistantMessage = await Message.create({
    conversationId,
    role: 'assistant',
    content: aiContent,
    steps
  })

  return assistantMessage
}