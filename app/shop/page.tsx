import Link from 'next/link'
import { listProducts, activeCategories, SHOP_CATEGORIES, type SortKey } from '@/lib/shop'
import ProductCard from '@/components/shop/ProductCard'
import { Sa } from '@/components/shared/Sa'

export const metadata = { title: 'Pooja Bhandar — DoMyPooja', description: 'Pooja kits, agarbatti, dhoop, yantras, rudraksha, crystals and more — delivered to your doorstep.' }
export const dynamic = 'force-dynamic'

const SORTS: { k: SortKey; l: string }[] = [
  { k: 'featured', l: 'Featured' }, { k: 'price-asc', l: 'Price: Low to High' },
  { k: 'price-desc', l: 'Price: High to Low' }, { k: 'new', l: 'Newest' },
]

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ cat?: string; q?: string; sort?: string }> }) {
  const sp = await searchParams
  const cat = (SHOP_CATEGORIES as readonly string[]).includes(sp.cat ?? '') ? sp.cat! : 'all'
  const sort = (SORTS.find(s => s.k === sp.sort)?.k ?? 'featured') as SortKey
  const q = (sp.q ?? '').slice(0, 60)
  let products: Awaited<ReturnType<typeof listProducts>> = []
  let failed = false
  let cats: string[] = [...SHOP_CATEGORIES]
  try { [products, cats] = await Promise.all([listProducts({ category: cat, q, sort }), activeCategories()]) } catch { failed = true }

  const href = (o: { cat?: string; sort?: string; q?: string }) => {
    const p = new URLSearchParams()
    const c = o.cat ?? cat, s = o.sort ?? sort, qq = o.q ?? q
    if (c !== 'all') p.set('cat', c)
    if (s !== 'featured') p.set('sort', s)
    if (qq) p.set('q', qq)
    const str = p.toString()
    return `/shop${str ? `?${str}` : ''}`
  }
  const chip = (active: boolean): React.CSSProperties => ({
    padding: '8px 16px', borderRadius: 999, fontSize: '0.84rem', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap',
    border: `1.5px solid ${active ? 'var(--saffron)' : 'var(--border)'}`, background: active ? 'var(--saffron)' : 'white', color: active ? 'white' : 'var(--text-body)',
  })

  return (
    <>
      <section style={{ background: 'linear-gradient(135deg,#1C1009,#3b1d0a)', padding: '110px 6% 46px', color: 'white' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem,4.5vw,3.5rem)', fontWeight: 700, marginBottom: 2 }}>Pooja Bhandar</h1>
        <Sa t="Pooja Bhandar" tone="dark" size="lg" mb={12} />
        <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 620, lineHeight: 1.7, fontSize: '0.98rem' }}>
          Pooja kits for specific ceremonies, incense, yantras, rudraksha, crystals and lamps — delivered to your doorstep.
        </p>
      </section>

      <section style={{ padding: '30px 6% 80px', background: 'var(--ivory)', minHeight: '60vh' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 10 }}>
            <Link href={href({ cat: 'all' })} style={chip(cat === 'all')}>All</Link>
            {cats.map(c => <Link key={c} href={href({ cat: c })} style={chip(cat === c)}>{c}</Link>)}
          </div>
          <form action="/shop" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '14px 0 22px', alignItems: 'center' }}>
            {cat !== 'all' && <input type="hidden" name="cat" value={cat} />}
            <input name="q" defaultValue={q} placeholder="Search products…" aria-label="Search products" style={{ flex: '1 1 240px', maxWidth: 360, padding: '10px 14px', border: '1.5px solid var(--border)', borderRadius: 999, fontFamily: 'var(--font-body)', fontSize: '0.9rem', background: 'white' }} />
            <select name="sort" defaultValue={sort} aria-label="Sort" style={{ padding: '10px 14px', border: '1.5px solid var(--border)', borderRadius: 999, background: 'white', fontFamily: 'var(--font-body)', fontSize: '0.88rem' }}>
              {SORTS.map(s => <option key={s.k} value={s.k}>{s.l}</option>)}
            </select>
            <button type="submit" style={{ padding: '10px 22px', borderRadius: 999, border: 'none', background: 'var(--saffron)', color: 'white', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>Apply</button>
            <span style={{ color: 'var(--text-faint)', fontSize: '0.84rem' }}>{products.length} product{products.length === 1 ? '' : 's'}</span>
          </form>

          {failed ? (
            <p style={{ color: 'var(--text-muted)' }}>The shop is being set up. Please check back shortly.</p>
          ) : products.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No products found. <Link href="/shop" style={{ color: 'var(--saffron-deep)', fontWeight: 600 }}>See all products</Link></p>
          ) : (
            <div className="shop-grid">
              {products.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
        <style>{`.shop-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px}.shop-card{transition:box-shadow .2s,transform .2s}.shop-card:hover{box-shadow:0 10px 30px rgba(180,83,9,.14);transform:translateY(-2px)}@media(max-width:560px){.shop-grid{grid-template-columns:repeat(2,1fr);gap:12px}}`}</style>
      </section>
    </>
  )
}
