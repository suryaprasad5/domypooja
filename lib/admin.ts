import { getCurrentUser, type UserProfile } from '@/lib/auth'

/** Admins are the emails listed (comma-separated) in the ADMIN_EMAILS environment variable. */
export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false
  const list = (process.env.ADMIN_EMAILS ?? '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean)
  return list.includes(email.toLowerCase())
}

export async function getAdminUser(): Promise<UserProfile | null> {
  const u = await getCurrentUser()
  return u && isAdminEmail(u.email) ? u : null
}
