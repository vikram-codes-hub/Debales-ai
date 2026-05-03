'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

async function fetchMessages(conversationId: string) {
  const res = await fetch(`/api/conversations/${conversationId}`)
  if (!res.ok) throw new Error('Failed to fetch messages')
  return res.json()
}

async function sendMessage(conversationId: string, content: string) {
  const res = await fetch(`/api/conversations/${conversationId}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  })
  if (!res.ok) throw new Error('Failed to send message')
  return res.json()
}

export function useMessages(conversationId: string) {
  return useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () => fetchMessages(conversationId),
    enabled: !!conversationId
  })
}

export function useSendMessage(conversationId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (content: string) => sendMessage(conversationId, content),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages', conversationId] })
    }
  })
}