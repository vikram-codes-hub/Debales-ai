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

export default function ActivityFeed({ label, conversations }: Props) {
  return (
    <motion.div
      data-testid="widget-activity-feed"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
    >
      <div className="px-5 py-4 flex items-center gap-2"
           style={{ borderBottom: '1px solid var(--border)' }}>
        <span className="text-base">⚡</span>
        <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{label}</h3>
      </div>

      <div className="px-5 py-4 space-y-4">
        {conversations.length === 0 ? (
          <p className="text-sm text-center py-4" style={{ color: 'var(--text-muted)' }}>No recent activity</p>
        ) : (
          conversations.map((conv, i) => (
            <motion.div
              key={conv._id || i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-start gap-3"
            >
              <div className="relative flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full" style={{ background: '#6366f1' }} />
                {i < conversations.length - 1 && (
                  <div className="absolute left-[3px] top-3 w-px h-6"
                       style={{ background: 'rgba(99,102,241,0.2)' }} />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm truncate" style={{ color: 'var(--text-primary)' }}>{conv.title}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {new Date(conv.createdAt).toLocaleString('en-US', {
                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}
                </p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}