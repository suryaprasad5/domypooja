import type { ReactNode } from 'react'
import { CLERK_ON } from '@/lib/clerk-mode'
import ClerkWrap from './ClerkWrap'

/** Wraps children in ClerkProvider only when Clerk is configured. Used on auth/account pages so the rest of the site stays static. */
export default function ClerkMaybe({ children }: { children: ReactNode }) {
  return CLERK_ON ? <ClerkWrap>{children}</ClerkWrap> : <>{children}</>
}
