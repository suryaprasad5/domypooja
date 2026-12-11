import Link from 'next/link'
import { monthlyStats, overview, serviceBookingsWithoutQuote, type Kind } from '@/lib/admin-stats'
import { inr } from '@/lib/shop'
import { card, th, td } from '@/components/admin/ui'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const label = (m: string) => `${MONTHS[Number(m.slice(5)) - 1]} ${m.slice(0, 4)}`

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ type?: string; year?: string }> }) {
  const sp = await searchParams
  const kind: Kind = sp.type === 'services' || sp.type === 'products' ? sp.type : 'all'
  const thisYear = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }).slice(0, 4)
  const yearParam = sp.year === 'all' ? null : (sp.year && /^\d{4}$/.test(sp.year) ? sp.year : thisYear)

  const [{ rows, totals, years }, ov, noQuote] = await Promise.all([monthlyStats(kind, yearParam), overview(), serviceBookingsWithoutQuote()])
  const yearOptions = [...new Set([thisYear, ...years])].sort().reverse()
  const q = (o: { type?: string; year?: string }) => {
    const p = new URLSearchParams()
    const t = o.type ?? kind, y = o.year ?? (yearParam ?? 'all')
    if (t !== 'all') p.set('type', t)
    if (y !== thisYear) p.set('year', y)
    return `/admin${p.toString() ? `?${p}` : ''}`
  }
  const seg = (active: boolean): React.CSSProperties => ({ padding: '8px 16px', borderRadius: 999, fontSize: '0.84rem', fontWeight: 600, textDecoration: 'none', border: `1.5px solid ${active ? 'var(--saffron)' : 'var(--border)'}`, background: active ? 'var(--saffron)' : 'white', color: active ? 'white' : 'var(--text-body)' })
  const max = Math.max(1, ...rows.map(r => r.orderValue))
  const KPI = ({ l, v, sub }: { l: string; v: string; sub?: string }) => (
    <div style={card}><div style={{ fontSize: '0.72rem', letterSpacing: '0.8px', textTransform: 'uppercase', color: 'var(--text-faint)', fontWeight: 700 }}>{l}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 700, color: 'var(--text-dark)', lineHeight: 1.2 }}>{v}</div>
      {sub && <div style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>{sub}</div>}</div>
  )
  const showS = kind !== 'products', showP = kind !== 'services'

  return (
    <>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 18 }}>
        <Link href={q({ type: 'all' })} style={seg(kind === 'all')}>All</Link>
        <Link href={q({ type: 'services' })} style={seg(kind === 'services')}>Pooja services</Link>
        <Link href={q({ type: 'products' })} style={seg(kind === 'products')}>Products</Link>
        <span style={{ width: 12 }} />
        {[...yearOptions, 'all'].map(y => (
          <Link key={y} href={q({ year: y })} style={seg((yearParam ?? 'all') === y)}>{y === 'all' ? 'All years' : y}</Link>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginBottom: 22 }}>
        <KPI l="Total bookings" v={String(totals.bookings)} sub="Cancelled excluded" />
        <KPI l="Total transaction value" v={inr(totals.orderValue)} sub={showS ? 'Service value = quotes you entered' : undefined} />
        <KPI l="Collected (paid)" v={inr(totals.collected)} />
        <KPI l="Yet to collect" v={inr(totals.pending)} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginBottom: 26 }}>
        <Link href="/admin/bookings?status=requested" style={{ ...card, textDecoration: 'none', color: 'inherit' }}><strong style={{ fontSize: '1.4rem' }}>{ov.new_bookings}</strong><div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>service bookings awaiting confirmation</div></Link>
        <Link href="/admin/orders?status=placed" style={{ ...card, textDecoration: 'none', color: 'inherit' }}><strong style={{ fontSize: '1.4rem' }}>{ov.new_orders}</strong><div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>product orders awaiting confirmation</div></Link>
        <Link href="/admin/bookings" style={{ ...card, textDecoration: 'none', color: 'inherit' }}><strong style={{ fontSize: '1.4rem' }}>{noQuote}</strong><div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>service bookings with no quote entered</div></Link>
        <Link href="/admin/products" style={{ ...card, textDecoration: 'none', color: 'inherit' }}><strong style={{ fontSize: '1.4rem' }}>{ov.low_stock}</strong><div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>products low or out of stock (of {ov.products})</div></Link>
      </div>

      <div style={{ ...card, padding: 0, overflowX: 'auto' }}>
        <div style={{ padding: '16px 20px 0', fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700 }}>Monthly summary</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
          <thead><tr>
            <th style={th}>Month</th>
            {showS && <th style={th}>Service bookings</th>}
            {showP && <th style={th}>Product orders</th>}
            <th style={th}>Total bookings</th><th style={th}>Transaction value</th><th style={th}>Collected</th><th style={{ ...th, width: '22%' }}></th>
          </tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td style={td} colSpan={7}>No bookings in this selection yet.</td></tr>}
            {rows.map(r => (
              <tr key={r.month}>
                <td style={{ ...td, fontWeight: 600 }}>{label(r.month)}</td>
                {showS && <td style={td}>{r.serviceBookings}</td>}
                {showP && <td style={td}>{r.productOrders}</td>}
                <td style={td}>{r.serviceBookings + r.productOrders}</td>
                <td style={{ ...td, fontWeight: 600 }}>{inr(r.orderValue)}</td>
                <td style={td}>{inr(r.collected)}</td>
                <td style={td}><div style={{ height: 8, borderRadius: 4, background: 'var(--ivory-mid)' }}><div style={{ height: 8, borderRadius: 4, width: `${Math.round((r.orderValue / max) * 100)}%`, background: 'var(--saffron)' }} /></div></td>
              </tr>
            ))}
            {rows.length > 0 && (
              <tr style={{ background: 'var(--ivory-warm)' }}>
                <td style={{ ...td, fontWeight: 700 }}>Total</td>
                {showS && <td style={{ ...td, fontWeight: 700 }}>{rows.reduce((t, r) => t + r.serviceBookings, 0)}</td>}
                {showP && <td style={{ ...td, fontWeight: 700 }}>{rows.reduce((t, r) => t + r.productOrders, 0)}</td>}
                <td style={{ ...td, fontWeight: 700 }}>{totals.bookings}</td><td style={{ ...td, fontWeight: 700 }}>{inr(totals.orderValue)}</td><td style={{ ...td, fontWeight: 700 }}>{inr(totals.collected)}</td><td style={td} />
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: '0.78rem', color: 'var(--text-faint)', marginTop: 12, lineHeight: 1.6 }}>
        Pooja services are quotation-based, so their transaction value is the quote you enter on the Service bookings page. Product value is the order total. &quot;Collected&quot; counts only bookings marked Paid. Online payments are not connected yet — mark payments as Paid manually.
      </p>
    </>
  )
}
