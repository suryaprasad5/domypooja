import Link from 'next/link'
import { redirect, notFound } from 'next/navigation'
import { getAdminUser } from '@/lib/admin'
import { getCurrentUser } from '@/lib/auth'

export const metadata = { title: 'Admin — DoMyPooja', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

const TABS = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/bookings', label: 'Service bookings' },
  { href: '/admin/orders', label: 'Product orders' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const me = await getCurrentUser()
  if (!me) redirect('/login?next=/admin')
  const admin = await getAdminUser()
  // Not an admin: behave as if the page does not exist (no hint that an admin area is here).
  if (!admin) notFound()
  return (
    <section style={{ padding: '96px 4% 60px', background: 'var(--ivory)', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 6 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem,3vw,2.2rem)', fontWeight: 700, color: 'var(--text-dark)' }}>Admin</h1>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>{admin.fullName} · {admin.email}</span>
        </div>
        <nav style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '10px 0 24px' }} aria-label="Admin sections">
          {TABS.map(t => (
            <Link key={t.href} href={t.href} style={{ padding: '8px 18px', borderRadius: 999, border: '1.5px solid var(--border)', background: 'white', color: 'var(--text-body)', textDecoration: 'none', fontSize: '0.86rem', fontWeight: 600 }}>{t.label}</Link>
          ))}
        </nav>
        {children}
      </div>
    </section>
  )
}
