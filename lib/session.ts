import { cookies } from 'next/headers'
import { connectDB } from './db/mongoose'
import { User } from './db/models/User'
import type { SessionUser } from '@/types'

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const userId = cookieStore.get('session_user_id')?.value

  if (!userId) return null

  await connectDB()
  const user = await User.findById(userId).lean()
  if (!user) return null

  return {
    id: user._id.toString(),
    name: user.name as string,
    email: user.email as string,
    role: user.role as 'admin' | 'member',
    projectIds: (user.projectIds || []).map((id: any) => id.toString())
  }
}