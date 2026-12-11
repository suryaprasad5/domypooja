'use client'
import { useState } from 'react'
import AddProductButton from '@/components/shop/AddProductButton'

export default function ProductBuy({ productId, stock }: { productId: string; stock: number }) {
  const [qty, setQty] = useState(1)
  const max = Math.min(stock, 20)
  const btn: React.CSSProperties = { width: 38, height: 38, borderRadius: '50%', border: '1.5px solid var(--border)', background: 'white', fontSize: '1.1rem', cursor: 'pointer', fontFamily: 'var(--font-body)' }
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {stock > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Quantity</span>
          <button type="button" aria-label="Decrease" onClick={() => setQty(q => Math.max(1, q - 1))} style={btn}>−</button>
          <strong style={{ minWidth: 24, textAlign: 'center' }}>{qty}</strong>
          <button type="button" aria-label="Increase" onClick={() => setQty(q => Math.min(max, q + 1))} style={btn}>+</button>
        </div>
      )}
      <AddProductButton productId={productId} stock={stock} big quantity={qty} />
    </div>
  )
}
