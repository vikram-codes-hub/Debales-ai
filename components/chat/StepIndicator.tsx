'use client'

import { motion } from 'framer-motion'

export default function StepIndicator({ steps }: { steps: string[] }) {
  if (!steps?.length) return null
  return (
    <div className="flex flex-col gap-1 mb-1.5">
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="flex items-center gap-2 text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
               style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
          <span>{step}</span>
        </motion.div>
      ))}
    </div>
  )
}