import Link from 'next/link'
import { inr, placeholderFor, type Product } from '@/lib/shop'
import AddProductButton from '@/components/shop/AddProductButton'

export default function ProductCard({ p }: { p: Product }) {
  const img = p.images[0] || placeholderFor(p.category)
  const off = p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0
  return (
    <div className="shop-card" style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Link href={`/shop/${p.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div style={{ position: 'relative', aspectRatio: '1 / 1', background: 'var(--ivory-warm)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt={p.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          {off > 0 && <span style={{ position: 'absolute', top: 10, left: 10, background: 'var(--teal)', color: 'white', fontSize: '0.7rem', fontWeight: 700, padding: '3px 9px', borderRadius: 999 }}>{off}% off</span>}
          {p.stock < 1 && <span style={{ position: 'absolute', top: 10, right: 10, background: '#475569', color: 'white', fontSize: '0.7rem', fontWeight: 700, padding: '3px 9px', borderRadius: 999 }}>Sold out</span>}
        </div>
        <div style={{ padding: '12px 14px 4px' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 700 }}>{p.category}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.08rem', color: 'var(--text-dark)', lineHeight: 1.25, margin: '3px 0 6px', minHeight: '2.5em' }}>{p.name}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <strong style={{ fontSize: '1.12rem', color: 'var(--text-dark)' }}>{inr(p.price)}</strong>
            {off > 0 && p.mrp && <span style={{ fontSize: '0.82rem', color: 'var(--text-faint)', textDecoration: 'line-through' }}>{inr(p.mrp)}</span>}
          </div>
        </div>
      </Link>
      <div style={{ padding: '10px 14px 14px', marginTop: 'auto' }}><AddProductButton productId={p.id} stock={p.stock} /></div>
    </div>
  )
}
