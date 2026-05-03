'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import ChatShell from '@/components/chat/ChatShell'
import MessageList from '@/components/chat/MessageList'
import MessageInput from '@/components/chat/MessageInput'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { useMessages, useSendMessage } from '@/lib/hooks/useMessages'

export default function ConversationPage({
  params
}: {
  params: Promise<{ projectSlug: string; conversationId: string }>
}) {
  const { projectSlug, conversationId } = use(params)
  const { data, isLoading, isError } = useMessages(conversationId)
  const sendMutation = useSendMessage(conversationId)

  function handleSend(content: string) {
    sendMutation.mutate(content)
  }

  return (
    <ChatShell
      projectSlug={projectSlug}
      activeConversationId={conversationId}
    >
      <motion.div
        data-testid="conversation-view"
        className="flex flex-col h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div
          className="px-6 py-4 flex-shrink-0 flex items-center gap-3"
          style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}
        >
          <div className="w-2 h-2 rounded-full flex-shrink-0"
               style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
          <h2 className="font-medium text-sm truncate" style={{ color: 'var(--text-primary)' }}>
            {data?.conversation?.title || 'Conversation'}
          </h2>
          {sendMutation.isPending && (
            <div className="ml-auto flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span>AI is typing</span>
            </div>
          )}
        </div>

        {/* Messages */}
        {isError ? (
          <ErrorState message="Could not load messages." />
        ) : isLoading ? (
          <EmptyState title="Loading messages..." />
        ) : (
          <MessageList
            messages={data?.messages || []}
            isLoading={sendMutation.isPending}
          />
        )}

        {/* Input */}
        <MessageInput
          onSend={handleSend}
          disabled={sendMutation.isPending || isLoading}
        />
      </motion.div>
    </ChatShell>
  )
}