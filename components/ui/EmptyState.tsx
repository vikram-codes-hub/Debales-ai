'use client'

import { motion } from 'framer-motion'

export default function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-8"
         style={{ background: 'var(--bg-primary)' }}>
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{
          background: 'rgba(99,102,241,0.1)',
          border: '1px solid rgba(99,102,241,0.2)',
          boxShadow: '0 0 32px rgba(99,102,241,0.1)'
        }}
      >
        <motion.span
          className="text-3xl"
          animate={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          💬
        </motion.span>
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="font-semibold text-base mb-2"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </motion.h3>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="text-sm max-w-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}