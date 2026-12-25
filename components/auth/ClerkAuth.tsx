'use client'
import { SignIn, SignUp } from '@clerk/nextjs'
import AuthShell from './AuthShell'

export default function ClerkAuth({ mode, next }: { mode: 'login' | 'signup'; next: string }) {
  const common = { routing: 'hash' as const, forceRedirectUrl: next }
  return (
    <AuthShell
      title={mode === 'login' ? 'Welcome to DoMyPooja' : 'Create your account'}
      subtitle={mode === 'login' ? 'Log in or create your account to book poojas, shop and save your details.' : 'Sign up to book poojas and order from Pooja Bhandar. We will verify your email.'}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        {mode === 'login'
          ? <SignIn {...common} signUpUrl="/signup" />
          : <SignUp {...common} signInUrl="/login" />}
      </div>
      <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-faint)', marginTop: 14 }}>
        By continuing you agree to our <a href="/terms" style={{ color: 'var(--saffron-deep)' }}>Terms</a> and <a href="/privacy-policy" style={{ color: 'var(--saffron-deep)' }}>Privacy Policy</a>.
      </p>
    </AuthShell>
  )
}
