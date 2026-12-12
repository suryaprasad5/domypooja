'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { SHOP_CATEGORIES, placeholderFor, type Product } from '@/lib/shop'
import { label, input, errorBox } from '@/components/auth/styles'
import { card, btn, btnGhost } from '@/components/admin/ui'

/** Shrinks big photos in the browser so uploads stay small and fast. */
async function resize(file: File): Promise<File> {
  if (!file.type.startsWith('image/') || file.size < 150_000) return file
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, 1000 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  const blob: Blob | null = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.84))
  return blob ? new File([blob], 'photo.jpg', { type: 'image/jpeg' }) : file
}

export default function ProductForm({ product, services }: { product: Product | null; services: { id: string; name: string }[] }) {
  const router = useRouter()
  const [f, setF] = useState({
    name: product?.name ?? '', category: product?.category ?? SHOP_CATEGORIES[0] as string, description: product?.description ?? '',
    price: String(product?.price ?? ''), mrp: product?.mrp ? String(product.mrp) : '', stock: String(product?.stock ?? '0'),
    relatedService: product?.relatedService ?? '', featured: product?.featured ?? false, active: product?.active ?? true,
  })
  const [images, setImages] = useState<string[]>(product?.images ?? [])
  const [urlInput, setUrlInput] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState(false)
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF(p => ({ ...p, [k]: v }))

  async function upload(files: FileList | null) {
    if (!files?.length) return
    setUploading(true); setError('')
    for (const raw of Array.from(files).slice(0, 8)) {
      try {
        const file = await resize(raw)
        const fd = new FormData(); fd.append('file', file)
        const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
        const data = await res.json().catch(() => ({}))
        if (!res.ok) { setError(data.error || 'Upload failed'); break }
        setImages(prev => [...prev.filter(u => !u.startsWith('/shop/ph-')), data.url])
      } catch { setError('Could not read that image'); break }
    }
    setUploading(false)
  }

  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError('')
    const res = await fetch(product ? `/api/admin/products/${product.id}` : '/api/admin/products', {
      method: product ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...f, images }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) { setError(data.error || 'Could not save'); setBusy(false); return }
    router.push('/admin/products'); router.refresh()
  }

  async function remove() {
    if (!product || !confirm(`Delete "${product.name}"? Past orders keep their details.`)) return
    setBusy(true)
    const res = await fetch(`/api/admin/products/${product.id}`, { method: 'DELETE' })
    if (!res.ok) { setError('Could not delete'); setBusy(false); return }
    router.push('/admin/products'); router.refresh()
  }

  const shown = images.length ? images : [placeholderFor(f.category)]
  return (
    <form onSubmit={save} style={{ ...card, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16, maxWidth: 760 }}>
      {error && <div style={errorBox} role="alert">{error}</div>}
      <div><label style={label} htmlFor="p-name">Product name *</label><input id="p-name" required minLength={2} maxLength={120} value={f.name} onChange={e => set('name', e.target.value)} style={input} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(170px,100%),1fr))', gap: 12 }}>
        <div><label style={label} htmlFor="p-cat">Category *</label><select id="p-cat" value={f.category} onChange={e => set('category', e.target.value)} style={input}>{SHOP_CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
        <div><label style={label} htmlFor="p-price">Price (₹) *</label><input id="p-price" type="number" min={0} step={1} required value={f.price} onChange={e => set('price', e.target.value)} style={input} /></div>
        <div><label style={label} htmlFor="p-mrp">MRP (₹, optional)</label><input id="p-mrp" type="number" min={0} step={1} value={f.mrp} onChange={e => set('mrp', e.target.value)} style={input} /></div>
        <div><label style={label} htmlFor="p-stock">Stock *</label><input id="p-stock" type="number" min={0} step={1} required value={f.stock} onChange={e => set('stock', e.target.value)} style={input} /></div>
      </div>
      <div><label style={label} htmlFor="p-desc">Description</label><textarea id="p-desc" rows={5} maxLength={3000} value={f.description} onChange={e => set('description', e.target.value)} style={{ ...input, resize: 'vertical' }} /></div>
      <div>
        <label style={label} htmlFor="p-svc">Linked pooja (optional)</label>
        <select id="p-svc" value={f.relatedService} onChange={e => set('relatedService', e.target.value)} style={input}>
          <option value="">— none —</option>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <div style={{ fontSize: '0.76rem', color: 'var(--text-faint)', marginTop: 4 }}>Shows a link on the product page to book a Purohit for that pooja.</div>
      </div>

      <div>
        <div style={label}>Images (first image is the main photo)</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
          {shown.map((u, i) => (
            <div key={u + i} style={{ position: 'relative', width: 96 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" style={{ width: 96, height: 96, borderRadius: 10, objectFit: 'cover', border: i === 0 ? '2px solid var(--saffron)' : '1px solid var(--border)' }} />
              {images.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: '0.72rem' }}>
                  <button type="button" disabled={i === 0} onClick={() => setImages(a => { const b = [...a]; [b[i - 1], b[i]] = [b[i], b[i - 1]]; return b })} style={{ background: 'none', border: 'none', cursor: i === 0 ? 'default' : 'pointer', color: 'var(--saffron-deep)' }} aria-label="Move earlier">◀</button>
                  <button type="button" onClick={() => setImages(a => a.filter((_, n) => n !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#B91C1C' }}>Remove</button>
                </div>
              )}
            </div>
          ))}
        </div>
        <input type="file" style={{ maxWidth: "100%" }} accept="image/jpeg,image/png,image/webp" multiple onChange={e => { upload(e.target.files); e.target.value = '' }} aria-label="Upload images" />
        {uploading && <span style={{ marginLeft: 10, fontSize: '0.84rem', color: 'var(--text-muted)' }}>Uploading…</span>}
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <input value={urlInput} onChange={e => setUrlInput(e.target.value)} placeholder="…or paste an image link (https://…)" style={{ ...input, flex: 1, minWidth: 0 }} aria-label="Image link" />
          <button type="button" style={btnGhost} onClick={() => { if (/^https:\/\/\S+$/.test(urlInput.trim())) { setImages(a => [...a.filter(u => !u.startsWith('/shop/ph-')), urlInput.trim()]); setUrlInput('') } else setError('Image links must start with https://') }}>Add</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={f.active} onChange={e => set('active', e.target.checked)} style={{ accentColor: 'var(--saffron)' }} /> Visible in shop</label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={f.featured} onChange={e => set('featured', e.target.checked)} style={{ accentColor: 'var(--saffron)' }} /> Featured (shown first)</label>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="submit" disabled={busy || uploading} style={{ ...btn, opacity: busy || uploading ? 0.6 : 1 }}>{busy ? 'Saving…' : product ? 'Save changes' : 'Add product'}</button>
        <button type="button" onClick={() => router.push('/admin/products')} style={btnGhost}>Cancel</button>
        {product && <button type="button" onClick={remove} disabled={busy} style={{ ...btnGhost, color: '#B91C1C', border: '1.5px solid #FECACA', marginLeft: 'auto' }}>Delete</button>}
      </div>
    </form>
  )
}
