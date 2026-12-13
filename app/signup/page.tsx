import { Suspense } from 'react'
import ClerkAuth from '@/components/auth/ClerkAuth'
import { CLERK_ON } from '@/lib/clerk-mode'
import { redirect } from 'next/navigation'
import { getSessionUserId } from '@/lib/auth'
import SignupForm from '@/components/auth/SignupForm'

export const metadata = { title: 'Sign up — DoMyPooja' }
export const dynamic = 'force-dynamic'

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams
  const safe = next && next.startsWith('/') && !next.startsWith('//') ? next : '/account'
  if (await getSessionUserId()) redirect('/account')
  if (CLERK_ON) return <ClerkAuth mode="signup" next={safe} />
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  )
}
