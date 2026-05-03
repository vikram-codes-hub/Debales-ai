'use client'

import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

interface Conversation {
  _id: string
  title: string
  createdAt: string
}

interface Props {
  conversations: Conversation[]
  activeId?: string
  projectSlug: string
}

export default function ConversationList({ conversations, activeId, projectSlug }: Props) {
  const router = useRouter()

  if (!conversations.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="px-3 py-6 text-center"
      >
        <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
             style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
          <svg className="w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>No conversations yet</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)', opacity: 0.6 }}>Start a new chat above</p>
      </motion.div>
    )
  }

  return (
    <div data-testid="conversation-list" className="px-2 space-y-0.5">
      <p className="text-xs font-semibold px-2 py-2 uppercase tracking-wider"
         style={{ color: 'var(--text-muted)' }}>
        History
      </p>
      <AnimatePresence initial={false}>
        {conversations.map((conv, i) => {
          const isActive = activeId === conv._id
          return (
            <motion.button
              key={conv._id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              onClick={() => router.push(`/${projectSlug}/chat/${conv._id}`)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-150
                         relative overflow-hidden group"
              style={isActive ? {
                background: 'rgba(99,102,241,0.18)',
                border: '1px solid rgba(99,102,241,0.35)',
                color: '#fff'
              } : {
                background: 'transparent',
                border: '1px solid transparent',
                color: 'var(--text-secondary)'
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.08)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.2)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = 'transparent'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'transparent'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
                }
              }}
            >
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full"
                  style={{ background: 'linear-gradient(to bottom, #6366f1, #8b5cf6)' }}
                />
              )}
              <p className="truncate font-medium text-xs leading-snug pl-1">{conv.title}</p>
              <p className="text-xs mt-0.5 pl-1 truncate opacity-50">
                {new Date(conv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </motion.button>
          )
        })}
      </AnimatePresence>
    </div>
  )
}