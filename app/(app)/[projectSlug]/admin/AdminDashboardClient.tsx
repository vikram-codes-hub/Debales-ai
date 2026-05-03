'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import DashboardRenderer from '@/components/admin/DashboardRenderer'
import { useDashboard } from '@/lib/hooks/useDashboard'
import { useIntegrations } from '@/lib/hooks/useIntegrations'
import Spinner from '@/components/ui/Spinner'
import ErrorState from '@/components/ui/ErrorState'

export default function AdminDashboardClient({ projectSlug }: { projectSlug: string }) {
  const router = useRouter()
  const { data: dashData, isLoading: dashLoading, isError: dashError } = useDashboard(projectSlug)
  const { data: integrations, isLoading: intLoading } = useIntegrations(projectSlug)
  const isLoading = dashLoading || intLoading

  return (
    <div data-testid="admin-dashboard" className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>

      {/* Top Nav */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="px-6 py-4 flex items-center justify-between sticky top-0 z-10"
        style={{
          background: 'rgba(13,13,31,0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)'
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-white font-semibold text-sm">Admin Dashboard</h1>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{projectSlug}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.3)' }}>
            Config-driven
          </span>
          <motion.button
            whileHover={{ x: -2 }}
            onClick={() => router.push(`/${projectSlug}/chat`)}
            className="text-sm transition-colors flex items-center gap-1.5"
            style={{ color: 'var(--text-secondary)' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Chat
          </motion.button>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        {isLoading && (
          <div className="flex justify-center items-center py-28">
            <div className="text-center">
              <Spinner size="lg" />
              <p className="text-sm mt-4" style={{ color: 'var(--text-muted)' }}>Loading dashboard...</p>
            </div>
          </div>
        )}

        {dashError && <ErrorState message="Could not load dashboard config from MongoDB." />}

        {!isLoading && !dashError && dashData?.config && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Info banner */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-7 px-4 py-3 rounded-xl flex items-start gap-3"
              style={{
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.2)'
              }}
            >
              <span className="text-lg flex-shrink-0">🗄️</span>
              <p className="text-xs leading-relaxed" style={{ color: '#a5b4fc' }}>
                This dashboard layout is driven by the{' '}
                <code className="px-1.5 py-0.5 rounded text-xs font-mono"
                      style={{ background: 'rgba(99,102,241,0.2)', color: '#c4b5fd' }}>
                  dashboardconfigs
                </code>{' '}
                collection in MongoDB. Edit the document to change what appears here — no redeploy needed.
              </p>
            </motion.div>

            <DashboardRenderer
              sections={dashData.config.sections}
              stats={dashData.stats}
              integrations={integrations || { shopify: false, crm: false }}
              projectSlug={projectSlug}
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}