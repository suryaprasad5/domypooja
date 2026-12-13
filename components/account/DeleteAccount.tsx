'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DeleteAccount() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function del() {
    setBusy(true); setErr('')
    const r = await fetch('/api/account', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ confirm: text }) })
    if (!r.ok) { setErr((await r.json().catch(() => ({}))).error || 'Could not delete account'); setBusy(false); return }
    window.dispatchEvent(new Event('dmp:cart'))
    router.push('/'); router.refresh()
  }
  return (
    <div style={{ marginTop: 40, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
      {!open ? (
        <button onClick={() => setOpen(true)} style={{ background: 'none', border: 'none', color: '#B91C1C', fontSize: '0.82rem', textDecoration: 'underline', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>Delete my account</button>
      ) : (
        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 14, padding: 16, maxWidth: 460 }}>
          <div style={{ fontSize: '0.86rem', color: '#7F1D1D', marginBottom: 10 }}>This removes your personal details and signs you out. Past bookings and orders are kept without your name for our records. This cannot be undone. Type <strong>DELETE</strong> to confirm.</div>
          <input value={text} onChange={e => setText(e.target.value)} aria-label="Type DELETE" style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #FCA5A5', marginRight: 8, minWidth: 0 }} />
          <button onClick={del} disabled={text !== 'DELETE' || busy} style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: text === 'DELETE' ? '#B91C1C' : '#FCA5A5', color: 'white', fontWeight: 700, cursor: 'pointer' }}>{busy ? 'Deleting…' : 'Delete account'}</button>
          <button onClick={() => { setOpen(false); setText('') }} style={{ marginLeft: 8, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>Cancel</button>
          {err && <div style={{ color: '#B91C1C', fontSize: '0.8rem', marginTop: 8 }}>{err}</div>}
        </div>
      )}
    </div>
  )
}
