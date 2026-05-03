'use client'

import { motion } from 'framer-motion'

interface Conversation {
  _id: string
  title: string
  createdAt: string
}

interface Props {
  label: string
  conversations: Conversation[]
}

export default function ConversationTable({ label, conversations }: Props) {
  return (
    <motion.div
      data-testid="widget-conversation-table"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
    >
      <div className="px-5 py-4 flex items-center gap-2"
           style={{ borderBottom: '1px solid var(--border)' }}>
        <span className="text-base">💬</span>
        <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{label}</h3>
      </div>

      {conversations.length === 0 ? (
        <div className="px-5 py-8 text-center">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No conversations yet</p>
        </div>
      ) : (
        <div>
          {conversations.map((conv, i) => (
            <motion.div
              key={conv._id || i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="px-5 py-3 flex items-center justify-between"
              style={{ borderBottom: i < conversations.length - 1 ? '1px solid var(--border)' : 'none' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                     style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc' }}>
                  {i + 1}
                </div>
                <p className="text-sm truncate" style={{ color: 'var(--text-primary)' }}>{conv.title}</p>
              </div>
              <p className="text-xs flex-shrink-0 ml-4" style={{ color: 'var(--text-muted)' }}>
                {new Date(conv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}