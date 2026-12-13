'use client'
import { useRouter } from 'next/navigation'
import { useClerk } from '@clerk/nextjs'
import { CLERK_PUBLIC } from '@/lib/clerk-mode'

const btn = { padding: '9px 20px', borderRadius: 999, border: '1.5px solid var(--border-warm)', background: 'white', color: 'var(--text-muted)', fontFamily: 'var(--font-body)', fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer' } as const

function ClerkLogout() {
  const { signOut } = useClerk()
  return <button onClick={async () => { window.dispatchEvent(new Event('dmp:cart')); await signOut({ redirectUrl: '/' }) }} style={btn}>Log out</button>
}

function CookieLogout() {
  const router = useRouter()
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.dispatchEvent(new Event('dmp:cart'))
    router.push('/'); router.refresh()
  }
  return <button onClick={logout} style={btn}>Log out</button>
}

export default function LogoutButton() {
  return CLERK_PUBLIC ? <ClerkLogout /> : <CookieLogout />
}
