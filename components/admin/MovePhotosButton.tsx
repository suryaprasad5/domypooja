'use client'
import { useState } from 'react'
import { btn } from '@/components/admin/ui'

export default function MovePhotosButton() {
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  async function run() {
    if (!confirm('Copy the built-in product photos to Cloudflare and switch products to use them?')) return
    setBusy(true); setMsg('')
    try {
      const r = await fetch('/api/admin/migrate-photos', { method: 'POST' })
      const j = await r.json()
      setMsg(r.ok ? `Done: ${j.photos} photos moved, ${j.products} products updated.` : (j.error || 'Failed'))
    } catch { setMsg('Failed. Please try again.') }
    setBusy(false)
  }
  return (
    <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}>
      <button type="button" onClick={run} disabled={busy} style={{ ...btn, background: 'white', color: 'var(--saffron-deep)', border: '1.5px solid var(--saffron)' }}>{busy ? 'Moving…' : 'Move photos to Cloudflare'}</button>
      {msg && <span style={{ fontSize: '0.8rem' }}>{msg}</span>}
    </span>
  )
}
