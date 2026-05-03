'use client'

import { motion } from 'framer-motion'

interface Props {
  onClick: () => void
  loading?: boolean
}

export default function NewChatButton({ onClick, loading }: Props) {
  return (
    <motion.button
      onClick={onClick}
      disabled={loading}
      data-testid="new-chat-button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
                 text-white text-sm font-medium transition-all duration-200 disabled:opacity-60"
      style={{
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        boxShadow: '0 4px 16px rgba(99,102,241,0.35)'
      }}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
      ) : (
        <motion.svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </motion.svg>
      )}
      <span>{loading ? 'Creating...' : 'New Chat'}</span>
    </motion.button>
  )
}