import { listBookings, bookingMonths } from '@/lib/admin-lists'
import { inr } from '@/lib/shop'
import BookingEditor from '@/components/admin/BookingEditor'
import { card, th, td, btn, smallInput } from '@/components/admin/ui'

const STATUSES = [{ v: 'requested', l: 'Awaiting confirmation' }, { v: 'confirmed', l: 'Confirmed' }, { v: 'completed', l: 'Completed' }, { v: 'cancelled', l: 'Cancelled' }]
const PAYMENTS = [{ v: 'pending', l: 'Payment pending' }, { v: 'paid', l: 'Paid' }]

export default async function AdminBookings({ searchParams }: { searchParams: Promise<{ month?: string; status?: string }> }) {
  const sp = await searchParams
  const month = /^\d{4}-\d{2}$/.test(sp.month ?? '') ? sp.month! : null
  const status = STATUSES.some(s => s.v === sp.status) ? sp.status! : null
  const [rows, months] = await Promise.all([listBookings(month, status), bookingMonths()])
  const total = rows.filter(r => r.status !== 'cancelled').reduce((t, r) => t + (r.quotedAmount ?? 0), 0)
  return (
    <>
      <form style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14 }}>
        <select name="month" defaultValue={month ?? ''} style={smallInput} aria-label="Month"><option value="">All months</option>{months.map(m => <option key={m} value={m}>{m}</option>)}</select>
        <select name="status" defaultValue={status ?? ''} style={smallInput} aria-label="Status"><option value="">All statuses</option>{STATUSES.map(s => <option key={s.v} value={s.v}>{s.l}</option>)}</select>
        <button style={{ ...btn, padding: '8px 18px' }}>Filter</button>
        <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{rows.length} booking{rows.length === 1 ? '' : 's'} · quoted total {inr(total)}</span>
      </form>
      <div style={{ ...card, padding: 0, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
          <thead><tr><th style={th}>Booking</th><th style={th}>Customer</th><th style={th}>Poojas</th><th style={th}>Ceremony</th><th style={th}>Update</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td style={td} colSpan={5}>No service bookings in this selection.</td></tr>}
            {rows.map(r => (
              <tr key={r.id}>
                <td style={td}><strong>{r.orderNo}</strong><div style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>{r.placedAt}</div>{r.quotedAmount != null && <div style={{ fontSize: '0.8rem', marginTop: 4 }}>Quote: <strong>{inr(r.quotedAmount)}</strong></div>}</td>
                <td style={td}>{r.fullName}<div style={{ fontSize: '0.8rem' }}><a href={`tel:${r.phone}`} style={{ color: 'var(--saffron-deep)' }}>{r.phone}</a></div><div style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>{r.email}</div></td>
                <td style={td}>{r.items.map((i, n) => <div key={n}>{i.serviceName}{i.packageName ? <span style={{ color: 'var(--text-faint)' }}> · {i.packageName}</span> : null}</div>)}
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-faint)', marginTop: 4 }}>{[r.saamagri && 'Saamagri', r.alankara && 'Alankara', r.muhurtam && 'Muhurtam help'].filter(Boolean).join(' · ') || 'No add-ons'}</div></td>
                <td style={td}>{r.ceremonyDate ?? 'Date via Muhurtam'}{r.ceremonyTime ? <div style={{ fontSize: '0.8rem' }}>{r.ceremonyTime}</div> : null}
                  <div style={{ fontSize: '0.8rem', marginTop: 4 }}>{[r.venue, r.area, r.pincode].filter(Boolean).join(', ')}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>Language: {r.language}</div>{r.notes && <div style={{ fontSize: '0.76rem', fontStyle: 'italic' }}>“{r.notes}”</div>}</td>
                <td style={td}><BookingEditor endpoint={`/api/admin/bookings/${r.id}`} status={r.status} payment={r.paymentStatus} quote={r.quotedAmount} statuses={STATUSES} payments={PAYMENTS} withQuote /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
