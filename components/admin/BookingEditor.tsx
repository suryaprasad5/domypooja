'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { smallInput, btn } from '@/components/admin/ui'

interface Opt { v: string; l: string }

/** Inline editor for one booking/order: status, payment and (for services) the quoted amount. */
export default function BookingEditor({ endpoint, status, payment, quote, statuses, payments, withQuote }: {
  endpoint: string; status: string; payment: string; quote?: number | null
  statuses: Opt[]; payments: Opt[]; withQuote: boolean
}) {
  const router = useRouter()
  const [s, setS] = useState(status)
  const [p, setP] = useState(payment)
  const [q, setQ] = useState(quote != null ? String(quote) : '')
  const [state, setState] = useState<'idle' | 'busy' | 'saved' | 'error'>('idle')
  const [err, setErr] = useState('')
  const dirty = s !== status || p !== payment || (withQuote && q !== (quote != null ? String(quote) : ''))

  async function save() {
    setState('busy'); setErr('')
    const res = await fetch(endpoint, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: s, paymentStatus: p, quotedAmount: q }) })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) { setState('error'); setErr(data.error || 'Could not save'); return }
    setState('saved'); router.refresh()
    setTimeout(() => setState('idle'), 1800)
  }
  return (
    <div style={{ display: 'grid', gap: 6, minWidth: 170 }}>
      <select value={s} onChange={e => setS(e.target.value)} style={smallInput} aria-label="Status">{statuses.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
      <select value={p} onChange={e => setP(e.target.value)} style={smallInput} aria-label="Payment">{payments.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
      {withQuote && <input type="number" min={0} step={1} value={q} onChange={e => setQ(e.target.value)} placeholder="Quote ₹" style={smallInput} aria-label="Quoted amount in rupees" />}
      <button onClick={save} disabled={!dirty || state === 'busy'} style={{ ...btn, padding: '7px 14px', opacity: !dirty || state === 'busy' ? 0.5 : 1 }}>{state === 'busy' ? 'Saving…' : state === 'saved' ? '✓ Saved' : 'Save'}</button>
      {err && <div style={{ color: '#B91C1C', fontSize: '0.76rem' }}>{err}</div>}
    </div>
  )
}
