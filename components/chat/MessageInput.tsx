'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  onSend: (content: string) => void
  disabled?: boolean
}

export default function MessageInput({ onSend, disabled }: Props) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleSend() {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function handleInput() {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 160) + 'px'
  }

  const canSend = !!value.trim() && !disabled

  return (
    <div
      data-testid="message-input"
      className="flex-shrink-0 px-4 pb-4 pt-3"
      style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-primary)' }}
    >
      <motion.div
        animate={{
          boxShadow: focused
            ? '0 0 0 1.5px rgba(99,102,241,0.5), 0 8px 32px rgba(99,102,241,0.15)'
            : '0 0 0 1px rgba(99,102,241,0.15)'
        }}
        transition={{ duration: 0.2 }}
        className="flex items-end gap-3 rounded-2xl px-4 py-3"
        style={{ background: 'var(--bg-elevated)' }}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          placeholder="Ask anything..."
          rows={1}
          className="flex-1 bg-transparent text-sm resize-none outline-none leading-relaxed
                     max-h-40 disabled:opacity-50 placeholder-slate-600"
          style={{ color: 'var(--text-primary)' }}
        />

        <motion.button
          onClick={handleSend}
          disabled={!canSend}
          whileHover={canSend ? { scale: 1.08 } : {}}
          whileTap={canSend ? { scale: 0.92 } : {}}
          animate={{
            background: canSend
              ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
              : 'rgba(99,102,241,0.15)'
          }}
          transition={{ duration: 0.2 }}
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
                     disabled:cursor-not-allowed"
          style={{ boxShadow: canSend ? '0 4px 16px rgba(99,102,241,0.35)' : 'none' }}
        >
          <AnimatePresence mode="wait">
            {disabled ? (
              <motion.div
                key="spinner"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                className="w-4 h-4 border-2 border-indigo-300 border-t-transparent rounded-full animate-spin"
              />
            ) : (
              <motion.svg
                key="arrow"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke={canSend ? 'white' : '#6366f1'}
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>

      <p className="text-center text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
        Enter to send · Shift+Enter for new line
      </p>
    </div>
  )
}