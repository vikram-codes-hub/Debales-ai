'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const SEED_USERS = [
  { name: 'Alice Admin', email: 'alice@debales.ai', role: 'admin', project: 'acme-store', initials: 'AA' },
  { name: 'Bob Member', email: 'bob@debales.ai', role: 'member', project: 'acme-store', initials: 'BM' }
]

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function loginAs(email: string, project: string) {
    setLoading(email)
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      if (!res.ok) throw new Error('Login failed')
      router.push(`/${project}/chat`)
    } catch {
      setError('Login failed. Did you run the seed script?')
      setLoading(null)
    }
  }

  return (
    <div className="animated-gradient min-h-screen flex items-center justify-center p-4 relative overflow-hidden">

      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
           style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl pointer-events-none"
           style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo / Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 glow-sm"
               style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold gradient-text">Debales AI</h1>
          <p className="text-slate-400 mt-2 text-sm">Multi-tenant AI Sales Assistant</p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="glass rounded-2xl p-7"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ boxShadow: '0 0 0 1px rgba(99,102,241,0.15), 0 24px 64px rgba(0,0,0,0.5)' }}
        >
          <h2 className="text-lg font-semibold text-white mb-1">Demo Login</h2>
          <p className="text-slate-500 text-sm mb-6">Select a user to login as · No password required</p>

          <div className="space-y-3">
            {SEED_USERS.map((user, i) => (
              <motion.button
                key={user.email}
                onClick={() => loginAs(user.email, user.project)}
                disabled={!!loading}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center gap-4 p-4 rounded-xl text-left
                           transition-all duration-200 disabled:opacity-50 relative overflow-hidden group"
                style={{
                  background: 'rgba(99, 102, 241, 0.07)',
                  border: '1px solid rgba(99, 102, 241, 0.2)'
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(99, 102, 241, 0.14)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(99, 102, 241, 0.4)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(99, 102, 241, 0.07)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(99, 102, 241, 0.2)'
                }}
              >
                {/* Avatar */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center
                                text-white font-bold text-sm flex-shrink-0"
                     style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                  {user.initials}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{user.name}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{user.email}</p>
                </div>

                {/* Role badge */}
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${
                  user.role === 'admin'
                    ? 'text-indigo-300 border border-indigo-500/30'
                    : 'text-slate-400 border border-slate-600/30'
                }`}
                style={{ background: user.role === 'admin' ? 'rgba(99,102,241,0.15)' : 'rgba(100,116,139,0.1)' }}>
                  {user.role}
                </span>

                {/* Loader */}
                {loading === user.email && (
                  <div className="w-4 h-4 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin flex-shrink-0" />
                )}
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-sm text-red-400 text-center"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.p
          className="text-center text-xs text-slate-700 mt-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Demo stub · No real authentication
        </motion.p>
      </motion.div>
    </div>
  )
}