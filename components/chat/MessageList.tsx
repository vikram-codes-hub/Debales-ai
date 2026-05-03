'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StepIndicator from './StepIndicator'

interface Message {
  _id: string
  role: 'user' | 'assistant'
  content: string
  steps?: string[]
}

interface Props {
  messages: Message[]
  isLoading?: boolean
}

export default function MessageList({ messages, isLoading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div
      data-testid="message-list"
      className="flex-1 overflow-y-auto px-5 py-6 space-y-5"
      style={{ background: 'var(--bg-primary)' }}
    >
      <AnimatePresence initial={false}>
        {messages.map((msg, i) => (
          <motion.div
            key={msg._id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={`flex items-end gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {/* AI Avatar */}
            {msg.role === 'assistant' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-white
                           text-xs font-bold mb-0.5"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
              >
                AI
              </motion.div>
            )}

            <div className={`max-w-[72%] flex flex-col gap-1.5 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              {/* Steps */}
              {msg.role === 'assistant' && msg.steps && msg.steps.length > 0 && (
                <StepIndicator steps={msg.steps} />
              )}

              {/* Bubble */}
              <div
                className="rounded-2xl px-4 py-3 text-sm leading-relaxed"
                style={msg.role === 'user' ? {
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: '#fff',
                  borderBottomRightRadius: '6px',
                  boxShadow: '0 4px 20px rgba(99,102,241,0.3)'
                } : {
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  borderBottomLeftRadius: '6px'
                }}
              >
                {msg.content}
              </div>
            </div>

            {/* User Avatar */}
            {msg.role === 'user' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center
                           text-xs font-bold mb-0.5"
                style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.3)' }}
              >
                U
              </motion.div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Typing indicator */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-end gap-3"
          >
            <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center
                            text-white text-xs font-bold"
                 style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              AI
            </div>
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl rounded-bl-md text-sm"
                 style={{
                   background: 'var(--bg-elevated)',
                   border: '1px solid var(--border)',
                   color: 'var(--text-secondary)'
                 }}>
              <span>Thinking</span>
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: '#6366f1' }}
                    animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={bottomRef} />
    </div>
  )
}