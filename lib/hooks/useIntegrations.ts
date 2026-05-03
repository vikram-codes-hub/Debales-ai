'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

async function fetchIntegrations(projectSlug: string) {
  const res = await fetch(`/api/projects/${projectSlug}`)
  if (!res.ok) throw new Error('Failed to fetch integrations')
  const data = await res.json()
  return data.instance?.integrations || { shopify: false, crm: false }
}

async function updateIntegrations(
  projectSlug: string,
  integrations: { shopify: boolean; crm: boolean }
) {
  const res = await fetch(`/api/projects/${projectSlug}/integrations`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(integrations)
  })
  if (!res.ok) throw new Error('Failed to update integrations')
  return res.json()
}

export function useIntegrations(projectSlug: string) {
  return useQuery({
    queryKey: ['integrations', projectSlug],
    queryFn: () => fetchIntegrations(projectSlug),
    enabled: !!projectSlug
  })
}

export function useUpdateIntegrations(projectSlug: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: { shopify: boolean; crm: boolean }) =>
      updateIntegrations(projectSlug, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['integrations', projectSlug] })
      qc.invalidateQueries({ queryKey: ['project', projectSlug] })
    }
  })
}