import { getAllShopOrders, SHOP_STATUSES, SHOP_STATUS_LABEL, inr } from '@/lib/shop'
import { bookingMonths } from '@/lib/admin-lists'
import BookingEditor from '@/components/admin/BookingEditor'
import { card, th, td, btn, smallInput } from '@/components/admin/ui'

const STATUSES = SHOP_STATUSES.map(v => ({ v, l: SHOP_STATUS_LABEL[v] }))
const PAYMENTS = [{ v: 'pending', l: 'Payment pending' }, { v: 'paid', l: 'Paid' }, { v: 'refunded', l: 'Refunded' }]

export default async function AdminOrders({ searchParams }: { searchParams: Promise<{ month?: string; status?: string }> }) {
  const sp = await searchParams
  const month = /^\d{4}-\d{2}$/.test(sp.month ?? '') ? sp.month! : null
  const status = (SHOP_STATUSES as readonly string[]).includes(sp.status ?? '') ? sp.status! : null
  const [all, months] = await Promise.all([getAllShopOrders(month), bookingMonths()])
  const rows = status ? all.filter(o => o.status === status) : all
  const total = rows.filter(r => r.status !== 'cancelled').reduce((t, r) => t + r.subtotal, 0)
  return (
    <>
      <form style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14 }}>
        <select name="month" defaultValue={month ?? ''} style={smallInput} aria-label="Month"><option value="">All months</option>{months.map(m => <option key={m} value={m}>{m}</option>)}</select>
        <select name="status" defaultValue={status ?? ''} style={smallInput} aria-label="Status"><option value="">All statuses</option>{STATUSES.map(s => <option key={s.v} value={s.v}>{s.l}</option>)}</select>
        <button style={{ ...btn, padding: '8px 18px' }}>Filter</button>
        <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{rows.length} order{rows.length === 1 ? '' : 's'} · value {inr(total)}</span>
      </form>
      <div style={{ ...card, padding: 0, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
          <thead><tr><th style={th}>Order</th><th style={th}>Customer</th><th style={th}>Items</th><th style={th}>Ship to</th><th style={th}>Update</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td style={td} colSpan={5}>No product orders in this selection.</td></tr>}
            {rows.map(r => (
              <tr key={r.id}>
                <td style={td}><strong>{r.orderNo}</strong><div style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>{r.placedAt}</div><div style={{ marginTop: 4, fontWeight: 700 }}>{inr(r.subtotal)}</div></td>
                <td style={td}>{r.fullName}<div style={{ fontSize: '0.8rem' }}><a href={`tel:${r.phone}`} style={{ color: 'var(--saffron-deep)' }}>{r.phone}</a></div></td>
                <td style={td}>{r.items.map((i, n) => <div key={n}>{i.name} <span style={{ color: 'var(--text-faint)' }}>× {i.quantity} · {inr(i.unitPrice * i.quantity)}</span></div>)}</td>
                <td style={td}>{[r.addressLine, r.area, r.city, r.state, r.pincode].filter(Boolean).join(', ')}{r.notes && <div style={{ fontSize: '0.76rem', fontStyle: 'italic' }}>“{r.notes}”</div>}</td>
                <td style={td}><BookingEditor endpoint={`/api/admin/orders/${r.id}`} status={r.status} payment={r.paymentStatus} statuses={STATUSES} payments={PAYMENTS} withQuote={false} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
