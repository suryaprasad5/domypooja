import { Suspense } from 'react'
import ClerkAuth from '@/components/auth/ClerkAuth'
import { CLERK_ON } from '@/lib/clerk-mode'
import { redirect } from 'next/navigation'
import { getSessionUserId } from '@/lib/auth'
import LoginForm from '@/components/auth/LoginForm'

export const metadata = { title: 'Log in — DoMyPooja' }
export const dynamic = 'force-dynamic'

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams
  const safe = next && next.startsWith('/') && !next.startsWith('//') ? next : '/account'
  if (await getSessionUserId()) redirect('/account')
  if (CLERK_ON) return <ClerkAuth mode="login" next={safe} />
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  )
}
