import { getSession } from '@/lib/session'
import ChatShell from '@/components/chat/ChatShell'
import EmptyState from '@/components/ui/EmptyState'

export default async function ChatPage({
  params
}: {
  params: Promise<{ projectSlug: string }>
}) {
  const { projectSlug } = await params
  const session = await getSession()

  return (
    <ChatShell
      projectSlug={projectSlug}
      isAdmin={session?.role === 'admin'}
    >
      <EmptyState
        title="Start a conversation"
        description="Click New Chat to begin talking with the AI assistant"
      />
    </ChatShell>
  )
}