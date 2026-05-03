'use client'

import { motion } from 'framer-motion'

interface Props {
  label: string
  value: number | string
  icon?: string
}

export default function StatsCard({ label, value, icon }: Props) {
  return (
    <motion.div
      data-testid="widget-stats-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, boxShadow: '0 8px 32px rgba(99,102,241,0.2)' }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl p-5 flex items-center gap-4"
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)'
      }}
    >
      {icon && (
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
             style={{
               background: 'rgba(99,102,241,0.12)',
               border: '1px solid rgba(99,102,241,0.2)'
             }}>
          {icon}
        </div>
      )}
      <div>
        <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
        <motion.p
          className="text-2xl font-bold"
          style={{ color: 'var(--text-primary)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          {value}
        </motion.p>
      </div>
    </motion.div>
  )
}