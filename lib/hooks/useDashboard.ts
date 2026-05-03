'use client'

import { useQuery } from '@tanstack/react-query'

async function fetchDashboard(projectSlug: string) {
  const res = await fetch(`/api/admin/${projectSlug}/dashboard`)
  if (!res.ok) throw new Error('Failed to fetch dashboard')
  return res.json()
}

export function useDashboard(projectSlug: string) {
  return useQuery({
    queryKey: ['dashboard', projectSlug],
    queryFn: () => fetchDashboard(projectSlug),
    enabled: !!projectSlug
  })
}