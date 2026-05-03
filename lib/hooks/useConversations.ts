'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

async function fetchConversations(projectSlug: string) {
  const res = await fetch(`/api/conversations?projectSlug=${projectSlug}`)
  if (!res.ok) throw new Error('Failed to fetch conversations')
  return res.json()
}

async function createConversation(projectSlug: string, title: string) {
  const res = await fetch(`/api/conversations?projectSlug=${projectSlug}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, productInstanceId: 'default' })
  })
  if (!res.ok) throw new Error('Failed to create conversation')
  return res.json()
}

export function useConversations(projectSlug: string) {
  return useQuery({
    queryKey: ['conversations', projectSlug],
    queryFn: () => fetchConversations(projectSlug),
    enabled: !!projectSlug
  })
}

export function useCreateConversation(projectSlug: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (title: string) => createConversation(projectSlug, title),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['conversations', projectSlug] })
    }
  })
}