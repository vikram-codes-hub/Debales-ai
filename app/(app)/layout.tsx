import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'

// Route group layout — no dynamic params available here.
// Only guards that a session exists; project-level access is checked in [projectSlug]/layout.tsx.
export default async function AppGroupLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session) redirect('/login')
  return <>{children}</>
}