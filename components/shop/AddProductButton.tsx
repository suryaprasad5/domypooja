'use client'
import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { addProductToCart } from '@/lib/cart-client'
import { haptic } from '@/lib/native'

export default function AddProductButton({ productId, stock, big = false, quantity = 1 }: { productId: string; stock: number; big?: boolean; quantity?: number }) {
  const router = useRouter()
  const pathname = usePathname()
  const [state, setState] = useState<'idle' | 'busy' | 'added' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  if (stock < 1) {
    return <button disabled style={{ width: '100%', padding: big ? 14 : 9, borderRadius: 999, border: '1.5px solid var(--border)', background: '#F8F5F0', color: 'var(--text-faint)', fontWeight: 700, fontSize: big ? '0.95rem' : '0.8rem', fontFamily: 'var(--font-body)' }}>Out of stock</button>
  }

  async function click(e: React.MouseEvent) {
    e.preventDefault(); e.stopPropagation()
    if (state === 'busy') return
    setState('busy'); setMsg('')
    const r = await addProductToCart(productId, quantity)
    if (r.needsLogin) { router.push(`/login?next=${encodeURIComponent(pathname)}`); return }
    if (!r.ok) { setState('error'); setMsg(r.error || 'Try again'); return }
    haptic('success')
    setState('added'); setTimeout(() => setState('idle'), 2200)
  }

  const text = state === 'busy' ? 'Adding…' : state === 'added' ? '✓ Added to cart' : state === 'error' ? 'Try again' : '🛒 Add to cart'
  const st: React.CSSProperties = big
    ? { width: '100%', padding: 14, borderRadius: 999, border: 'none', color: 'white', background: 'linear-gradient(135deg,var(--saffron),var(--saffron-deep))', fontSize: '0.98rem', fontWeight: 700, boxShadow: '0 6px 20px rgba(249,115,22,0.3)' }
    : { width: '100%', padding: '9px 8px', borderRadius: 999, border: '1.5px solid var(--saffron)', color: 'var(--saffron-deep)', background: 'white', fontSize: '0.8rem', fontWeight: 700 }
  if (state === 'added') { st.background = '#DCFCE7'; st.color = '#166534'; st.border = '1.5px solid #86EFAC'; st.boxShadow = 'none' }
  return (
    <>
      <button onClick={click} style={{ ...st, cursor: 'pointer', fontFamily: 'var(--font-body)' }} aria-live="polite">{text}</button>
      {state === 'error' && <div style={{ color: '#B91C1C', fontSize: '0.78rem', marginTop: 6 }}>{msg}</div>}
    </>
  )
}
