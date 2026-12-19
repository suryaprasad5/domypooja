import Link from 'next/link'
import { listProducts, SHOP_CATEGORIES, inr, placeholderFor } from '@/lib/shop'
import { card, th, td, btn } from '@/components/admin/ui'
import MovePhotosButton from '@/components/admin/MovePhotosButton'

export default async function AdminProducts({ searchParams }: { searchParams: Promise<{ cat?: string; q?: string }> }) {
  const sp = await searchParams
  const cat = (SHOP_CATEGORIES as readonly string[]).includes(sp.cat ?? '') ? sp.cat! : 'all'
  const q = (sp.q ?? '').slice(0, 60)
  const products = await listProducts({ category: cat, q, includeInactive: true, sort: 'new' })
  return (
    <>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
        <form style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
          <input name="q" defaultValue={q} placeholder="Search products…" style={{ padding: '9px 14px', border: '1.5px solid var(--border)', borderRadius: 999, minWidth: 200, fontFamily: 'var(--font-body)' }} />
          <select name="cat" defaultValue={cat} style={{ padding: '9px 14px', border: '1.5px solid var(--border)', borderRadius: 999, background: 'white', fontFamily: 'var(--font-body)' }}>
            <option value="all">All categories</option>
            {SHOP_CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <button style={{ ...btn, background: 'white', color: 'var(--saffron-deep)', border: '1.5px solid var(--saffron)' }}>Filter</button>
        </form>
        <MovePhotosButton />
        <Link href="/admin/products/new" style={btn}>+ Add product</Link>
      </div>
      <div style={{ ...card, padding: 0, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 720 }}>
          <thead><tr><th style={th}></th><th style={th}>Product</th><th style={th}>Category</th><th style={th}>Price</th><th style={th}>Stock</th><th style={th}>Status</th><th style={th}></th></tr></thead>
          <tbody>
            {products.length === 0 && <tr><td style={td} colSpan={7}>No products found.</td></tr>}
            {products.map(p => (
              <tr key={p.id}>
                <td style={{ ...td, width: 64 }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.images[0] || placeholderFor(p.category)} alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }} /></td>
                <td style={{ ...td, fontWeight: 600 }}>{p.name}{p.featured && <span style={{ marginLeft: 6, fontSize: '0.7rem', color: 'var(--gold)' }}>★ featured</span>}</td>
                <td style={td}>{p.category}</td>
                <td style={td}>{inr(p.price)}{p.mrp ? <span style={{ color: 'var(--text-faint)', textDecoration: 'line-through', marginLeft: 6, fontSize: '0.8rem' }}>{inr(p.mrp)}</span> : null}</td>
                <td style={{ ...td, color: p.stock < 1 ? '#B91C1C' : p.stock <= 5 ? '#B45309' : 'inherit', fontWeight: p.stock <= 5 ? 700 : 400 }}>{p.stock}</td>
                <td style={td}>{p.active ? 'Live' : <span style={{ color: 'var(--text-faint)' }}>Hidden</span>}</td>
                <td style={td}><Link href={`/admin/products/${p.id}`} style={{ color: 'var(--saffron-deep)', fontWeight: 600 }}>Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
