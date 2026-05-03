'use client'

import { useQuery } from '@tanstack/react-query'

async function fetchProject(projectSlug: string) {
  const res = await fetch(`/api/projects/${projectSlug}`)
  if (!res.ok) throw new Error('Failed to fetch project')
  return res.json()
}

export function useProject(projectSlug: string) {
  return useQuery({
    queryKey: ['project', projectSlug],
    queryFn: () => fetchProject(projectSlug),
    enabled: !!projectSlug
  })
}