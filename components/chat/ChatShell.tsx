'use client'

import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import ConversationList from './ConversationList'
import NewChatButton from './NewChatButton'
import { useConversations, useCreateConversation } from '@/lib/hooks/useConversations'
import Spinner from '@/components/ui/Spinner'

interface Props {
  projectSlug: string
  activeConversationId?: string
  children: React.ReactNode
  isAdmin?: boolean
}

export default function ChatShell({ projectSlug, activeConversationId, children, isAdmin }: Props) {
  const router = useRouter()
  const { data, isLoading } = useConversations(projectSlug)
  const createMutation = useCreateConversation(projectSlug)

  async function handleNewChat() {
    const result = await createMutation.mutateAsync('New Conversation')
    if (result?.conversation?._id) {
      router.push(`/${projectSlug}/chat/${result.conversation._id}`)
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/login', { method: 'DELETE' })
    router.push('/login')
  }

  return (
    <div data-testid="chat-shell" className="flex h-screen overflow-hidden"
         style={{ background: 'var(--bg-primary)' }}>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-64 flex-shrink-0 flex flex-col"
        style={{
          background: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border)'
        }}
      >
        {/* Header */}
        <div className="p-4 flex-shrink-0"
             style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                 style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-white font-semibold text-sm leading-tight">Debales AI</p>
              <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{projectSlug}</p>
            </div>
          </div>
        </div>

        {/* New Chat */}
        <div className="p-3 flex-shrink-0">
          <NewChatButton
            onClick={handleNewChat}
            loading={createMutation.isPending}
          />
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto py-1">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Spinner size="sm" />
            </div>
          ) : (
            <ConversationList
              conversations={data?.conversations || []}
              activeId={activeConversationId}
              projectSlug={projectSlug}
            />
          )}
        </div>

        {/* Footer */}
        <div className="p-3 flex-shrink-0 space-y-1"
             style={{ borderTop: '1px solid var(--border)' }}>
          {isAdmin && (
            <motion.button
              whileHover={{ x: 3 }}
              onClick={() => router.push(`/${projectSlug}/admin`)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs
                         transition-colors duration-150"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.1)'
                ;(e.currentTarget as HTMLElement).style.color = '#a5b4fc'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent'
                ;(e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
              }}
            >
              <span>⚙️</span>
              <span>Admin Dashboard</span>
            </motion.button>
          )}
          <motion.button
            whileHover={{ x: 3 }}
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors duration-150"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)'
              ;(e.currentTarget as HTMLElement).style.color = '#f87171'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'transparent'
              ;(e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
            }}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Logout</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  )
}