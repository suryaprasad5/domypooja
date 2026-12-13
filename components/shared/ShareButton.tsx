'use client'
import { useState } from 'react'
import { shareLink } from '@/lib/native'

export default function ShareButton({ title, text, path }: { title: string; text: string; path?: string }) {
  const [msg, setMsg] = useState('')
  async function go() {
    const url = path ? new URL(path, window.location.origin).toString() : window.location.href
    const r = await shareLink(title, text, url)
    setMsg(r === 'copied' ? 'Link copied' : r === 'failed' ? '' : '')
    if (r === 'copied') setTimeout(() => setMsg(''), 2000)
  }
  return (
    <button onClick={go} type="button" style={{ padding: '8px 16px', borderRadius: 999, border: '1.5px solid var(--border-warm)', background: 'white', color: 'var(--text-muted)', fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>
      ↗ Share{msg ? ` · ${msg}` : ''}
    </button>
  )
}
