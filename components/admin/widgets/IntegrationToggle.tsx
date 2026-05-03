'use client'

import { motion } from 'framer-motion'

interface Props {
  label: string
  projectSlug: string
  integrations: { shopify: boolean; crm: boolean }
  onToggle: (key: 'shopify' | 'crm', value: boolean) => void
  loading?: boolean
}

const INTEGRATION_MAP: Record<string, 'shopify' | 'crm'> = {
  'Shopify Integration': 'shopify',
  'CRM Integration': 'crm'
}

export default function IntegrationToggle({ label, integrations, onToggle, loading }: Props) {
  const key = INTEGRATION_MAP[label] || (label.toLowerCase().includes('shopify') ? 'shopify' : 'crm')
  const enabled = integrations[key] ?? false

  return (
    <motion.div
      data-testid="widget-integration-toggle"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl p-5 flex items-center justify-between"
      style={{
        background: 'var(--bg-elevated)',
        border: `1px solid ${enabled ? 'rgba(99,102,241,0.35)' : 'var(--border)'}`,
        transition: 'border-color 0.3s'
      }}
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
             style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
          {key === 'shopify' ? '🛍️' : '👥'}
        </div>
        <div>
          <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{label}</p>
          <p className="text-xs mt-0.5" style={{ color: enabled ? '#4ade80' : 'var(--text-muted)' }}>
            {enabled ? '● Active' : '○ Inactive'}
          </p>
        </div>
      </div>

      {/* Toggle */}
      <motion.button
        onClick={() => onToggle(key, !enabled)}
        disabled={loading}
        whileTap={{ scale: 0.9 }}
        className="relative w-12 h-6 rounded-full focus:outline-none disabled:opacity-50 flex-shrink-0"
        animate={{ background: enabled ? '#6366f1' : 'rgba(99,102,241,0.15)' }}
        transition={{ duration: 0.25 }}
        style={{ border: '1px solid rgba(99,102,241,0.3)' }}
      >
        <motion.span
          className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-lg"
          animate={{ left: enabled ? '26px' : '2px' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.button>
    </motion.div>
  )
}