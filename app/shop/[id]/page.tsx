import ShareButton from '@/components/shared/ShareButton'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProduct, listProducts, inr, placeholderFor } from '@/lib/shop'
import { SERVICES } from '@/data/services'
import Gallery from '@/components/shop/Gallery'
import ProductBuy from '@/components/shop/ProductBuy'
import ProductCard from '@/components/shop/ProductCard'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const p = await getProduct(id).catch(() => null)
  return { title: p ? `${p.name} — DoMyPooja` : 'Product — Pooja Bhandar — DoMyPooja', description: p?.description.slice(0, 150) }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const p = await getProduct(id).catch(() => null)
  if (!p) notFound()
  const images = p.images.length ? p.images : [placeholderFor(p.category)]
  const off = p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0
  const svc = p.relatedService ? SERVICES.find(s => s.id === p.relatedService) : null
  const more = (await listProducts({ category: p.category }).catch(() => [])).filter(x => x.id !== p.id).slice(0, 4)

  return (
    <section style={{ padding: '104px 6% 80px', background: 'var(--ivory)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontSize: '0.84rem', color: 'var(--text-faint)', marginBottom: 18 }}>
          <Link href="/shop" style={{ color: 'var(--saffron-deep)', textDecoration: 'none', fontWeight: 600 }}>Pooja Bhandar</Link> › {p.category}
        </div>
        <div className="prod-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
          <Gallery images={images} name={p.name} />
          <div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>{p.category}</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 700, color: 'var(--text-dark)', lineHeight: 1.15, margin: '4px 0 14px' }}>{p.name}</h1>
            <div style={{ marginBottom: 12 }}><ShareButton title={p.name} text={`${p.name} on DoMyPooja Pooja Bhandar`} /></div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
              <strong style={{ fontSize: '1.9rem', color: 'var(--text-dark)' }}>{inr(p.price)}</strong>
              {off > 0 && p.mrp && <><span style={{ color: 'var(--text-faint)', textDecoration: 'line-through' }}>{inr(p.mrp)}</span><span style={{ color: 'var(--teal)', fontWeight: 700, fontSize: '0.9rem' }}>{off}% off</span></>}
            </div>
            <div style={{ fontSize: '0.84rem', marginBottom: 20, color: p.stock < 1 ? '#B91C1C' : p.stock <= 5 ? '#B45309' : '#166534', fontWeight: 600 }}>
              {p.stock < 1 ? 'Out of stock' : p.stock <= 5 ? `Only ${p.stock} left` : 'In stock'}
            </div>
            <ProductBuy productId={p.id} stock={p.stock} />
            <p style={{ color: 'var(--text-body)', lineHeight: 1.8, margin: '24px 0 0', fontSize: '0.96rem' }}>{p.description}</p>
            <div style={{ marginTop: 20, padding: '12px 14px', background: 'var(--ivory-warm)', borderRadius: 10, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              📦 Delivered to your address by courier. Shipping charges and payment details are confirmed with you on WhatsApp.
            </div>
            {svc && (
              <Link href={`/puja/${svc.id}`} style={{ display: 'block', marginTop: 14, padding: '12px 14px', border: '1.5px solid var(--border-warm)', borderRadius: 10, color: 'var(--saffron-deep)', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none' }}>
                🙏 Need a Purohit for {svc.name}? View the pooja →
              </Link>
            )}
          </div>
        </div>
        {more.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: 16 }}>More in {p.category}</h2>
            <div className="shop-grid">{more.map(m => <ProductCard key={m.id} p={m} />)}</div>
          </div>
        )}
      </div>
      <style>{`.shop-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px}@media(max-width:860px){.prod-layout{grid-template-columns:1fr!important;gap:24px!important}}@media(max-width:560px){.shop-grid{grid-template-columns:repeat(2,1fr);gap:12px}}`}</style>
    </section>
  )
}
