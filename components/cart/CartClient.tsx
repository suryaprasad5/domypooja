'use client'
import { useState } from 'react'
import Link from 'next/link'
import { removeFromCart, removeProductFromCart, setProductQuantity } from '@/lib/cart-client'
import { inr, placeholderFor, type CartProduct } from '@/lib/shop'
import { LANGUAGES, TIME_SLOTS } from '@/lib/config'
import { label, input, errorBox } from '@/components/auth/styles'
import SanskritQuote from '@/components/shared/SanskritQuote'
import { Q } from '@/data/quotes'
import { Sa, SaName } from '@/components/shared/Sa'

interface Item { serviceId: string; serviceName: string; packageName: string | null; priceRange: string | null }
interface Defaults { addressLine: string; area: string; pincode: string; language: string; city: string }

const qtyBtn: React.CSSProperties = { width: 28, height: 28, borderRadius: '50%', border: '1.5px solid var(--border)', background: 'white', cursor: 'pointer', fontFamily: 'var(--font-body)' }
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })

export default function CartClient({ initialItems, initialProducts, defaults }: { initialItems: Item[]; initialProducts: CartProduct[]; defaults: Defaults }) {
  const [items, setItems] = useState(initialItems)
  const [products, setProducts] = useState(initialProducts)
  const [shop, setShop] = useState({ addressLine: defaults.addressLine, area: defaults.area, city: defaults.city, state: 'Karnataka', pincode: defaults.pincode, notes: '' })
  const [shopError, setShopError] = useState('')
  const [shopBusy, setShopBusy] = useState(false)
  const [shopDone, setShopDone] = useState<{ orderNo: string; url: string; total: number } | null>(null)
  const total = products.reduce((t, p) => t + p.price * p.quantity, 0)
  const unavailable = products.some(p => !p.active || p.stock < p.quantity)

  async function changeQty(id: string, q: number) {
    const r = await setProductQuantity(id, q)
    if (r.ok) setProducts(prev => prev.map(p => p.productId === id ? { ...p, quantity: r.quantity ?? q } : p))
  }
  async function removeProduct(id: string) {
    const r = await removeProductFromCart(id)
    if (r.ok) setProducts(prev => prev.filter(p => p.productId !== id))
  }
  async function shopCheckout(e: React.FormEvent) {
    e.preventDefault()
    setShopBusy(true); setShopError('')
    try {
      const res = await fetch('/api/shop/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(shop) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) { setShopError(data.error || 'Could not place your order'); setShopBusy(false); return }
      setProducts([]); setShopDone({ orderNo: data.orderNo, url: data.whatsappUrl, total: data.subtotal })
      window.dispatchEvent(new Event('dmp:cart'))
      window.open(data.whatsappUrl, '_blank')
    } catch { setShopError('Network error. Please try again.') }
    setShopBusy(false)
  }
  const [f, setF] = useState({
    ceremonyDate: '', ceremonyTime: TIME_SLOTS[1] as string, venueAddress: defaults.addressLine, area: defaults.area,
    pincode: defaults.pincode, language: defaults.language, saamagri: false, alankara: false, muhurtam: false, notes: '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<{ orderNo: string; url: string } | null>(null)

  const upd = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF(p => ({ ...p, [k]: v }))

  async function remove(id: string) {
    const r = await removeFromCart(id)
    if (r.ok) setItems(prev => prev.filter(i => i.serviceId !== id))
  }

  async function checkout(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, ceremonyDate: f.muhurtam && !f.ceremonyDate ? null : f.ceremonyDate }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) { setError(data.error || 'Could not place your order'); setBusy(false); return }
      setItems([]); setDone({ orderNo: data.orderNo, url: data.whatsappUrl })
      window.dispatchEvent(new Event('dmp:cart'))
      window.open(data.whatsappUrl, '_blank')   // may be blocked by the browser — the button below always works
    } catch {
      setError('Network error. Please try again.')
    }
    setBusy(false)
  }

  const wrap: React.CSSProperties = { minHeight: '100vh', padding: '104px 6% 80px', background: 'var(--ivory)' }
  const card: React.CSSProperties = { background: 'white', border: '1px solid var(--border)', borderRadius: 18, padding: 24 }

  const serviceDone = done && (
      <>
        <div style={{ ...card, maxWidth: 560, margin: '30px auto', textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: '3rem' }}>🙏</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--text-dark)', margin: '6px 0' }}>Request saved!</h1>
<Sa t={"Request saved!"} tone="light" size="lg" mb={4} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: 6 }}>
            Your order <strong>{done.orderNo}</strong> is in your account. Please send the pre-filled message on WhatsApp so we can confirm the details and share your quotation.
          </p>
          <a href={done.url} target="_blank" rel="noreferrer" style={{ display: 'block', margin: '22px 0 12px', padding: 15, borderRadius: 999, background: '#25D366', color: 'white', fontWeight: 700, textDecoration: 'none' }}>💬 Send on WhatsApp</a>
          <Link href="/account" style={{ color: 'var(--saffron-deep)', fontWeight: 600, fontSize: '0.9rem' }}>View my orders →</Link>
        </div>
      </>
  )

  const shopDoneCard = shopDone && (
    <div style={{ ...card, maxWidth: 560, margin: '30px auto', textAlign: 'center', padding: 36 }}>
      <div style={{ fontSize: '3rem' }}>📦</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--text-dark)', margin: '6px 0' }}>Order saved!</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: 6 }}>
        Your shop order <strong>{shopDone.orderNo}</strong> ({inr(shopDone.total)}) is in your account. Please send the pre-filled message on WhatsApp so we can confirm shipping and share the payment details.
      </p>
      <a href={shopDone.url} target="_blank" rel="noreferrer" style={{ display: 'block', margin: '22px 0 12px', padding: 15, borderRadius: 999, background: '#25D366', color: 'white', fontWeight: 700, textDecoration: 'none' }}>💬 Send on WhatsApp</a>
      <Link href="/account" style={{ color: 'var(--saffron-deep)', fontWeight: 600, fontSize: '0.9rem' }}>View my orders →</Link>
    </div>
  )

  if (items.length === 0 && products.length === 0) {
    if (done || shopDone) {
      return <section style={wrap}>{serviceDone}{shopDoneCard}</section>
    }
    return (
      <section style={wrap}>
        <div style={{ ...card, maxWidth: 520, margin: '30px auto', textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: '3rem' }}>🛒</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--text-dark)', margin: '6px 0' }}>Your cart is empty</h1>
<Sa t={"Your cart is empty"} tone="light" size="lg" mb={4} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 20 }}>Add poojas from our services, or products from Pooja Bhandar, and come back to check out.</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/puja-services" style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 999, background: 'var(--saffron)', color: 'white', fontWeight: 700, textDecoration: 'none' }}>Browse services</Link>
            <Link href="/shop" style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 999, border: '2px solid var(--saffron)', color: 'var(--saffron-deep)', fontWeight: 700, textDecoration: 'none' }}>Visit Pooja Bhandar</Link>
          </div>
        </div>
      </section>
    )
  }

  const check = (k: 'saamagri' | 'alankara' | 'muhurtam', title: string, sub: string) => (
    <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 12px', border: `1.5px solid ${f[k] ? 'var(--saffron)' : 'var(--border)'}`, borderRadius: 10, cursor: 'pointer', background: f[k] ? 'rgba(249,115,22,0.05)' : 'white' }}>
      <input type="checkbox" checked={f[k]} onChange={e => upd(k, e.target.checked)} style={{ marginTop: 3, accentColor: 'var(--saffron)' }} />
      <span><strong style={{ fontSize: '0.88rem', color: 'var(--text-dark)' }}>{title}</strong><br /><span style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>{sub}</span></span>
    </label>
  )

  return (
    <section style={wrap}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.4rem)', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 2 }}>My cart &amp; checkout</h1>
<Sa t={"My cart & checkout"} tone="light" size="lg" mb={6} />
        <div style={{ marginBottom: 22 }}><SanskritQuote quote={Q.shraddhaya} align="left" compact /></div>
        {(done || shopDone) && <div>{serviceDone}{shopDoneCard}</div>}
        {items.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 26, alignItems: 'start' }} className="cart-layout">
          <div style={card}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 6 }}>Poojas ({items.length})</h2>
            {items.map(i => (
              <div key={i.serviceId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '14px 0', borderBottom: '1px dashed var(--border)' }}>
                <div>
                  <Link href={`/puja/${i.serviceId}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-dark)', textDecoration: 'none' }}>{i.serviceName}</Link>
                  <SaName id={i.serviceId} size="xs" mb={2} />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faint)', marginTop: 2 }}>
                    {i.packageName ? `${i.packageName}${/^(Silver|Gold|Diamond|Platinum)/.test(i.packageName) ? ' package' : ''}` : 'Quotation on request'}
                  </div>
                </div>
                <button onClick={() => remove(i.serviceId)} aria-label={`Remove ${i.serviceName}`} style={{ background: 'none', border: '1.5px solid var(--border)', borderRadius: 999, padding: '5px 12px', color: 'var(--text-muted)', fontSize: '0.76rem', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>Remove</button>
              </div>
            ))}
            <div style={{ marginTop: 16, background: 'var(--ivory-warm)', borderRadius: 10, padding: '12px 14px', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              💡 No payment now. We share a quotation (including Saamagri and Alankara, if you opt) on WhatsApp.
            </div>
          </div>

          <form onSubmit={checkout} style={{ ...card, display: 'grid', gap: 14 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Ceremony details</h2>
<Sa t={"Ceremony details"} tone="light" size="md" mb={4} />
            {error && <div style={errorBox} role="alert">{error}</div>}

            {check('muhurtam', 'Help me fix the Muhurtam', '🎁 FREE for all users — we will suggest an auspicious day')}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={label} htmlFor="date">Date{f.muhurtam ? ' (optional)' : ' *'}</label>
                <input id="date" type="date" min={today()} required={!f.muhurtam} value={f.ceremonyDate} onChange={e => upd('ceremonyDate', e.target.value)} style={input} />
              </div>
              <div>
                <label style={label} htmlFor="time">Preferred time</label>
                <select id="time" value={f.ceremonyTime} onChange={e => upd('ceremonyTime', e.target.value)} style={input}>
                  {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label style={label} htmlFor="venue">Venue address (Bengaluru) *</label>
              <input id="venue" required minLength={5} value={f.venueAddress} onChange={e => upd('venueAddress', e.target.value)} style={input} placeholder="Flat no., building, street" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div><label style={label} htmlFor="area">Area</label><input id="area" value={f.area} onChange={e => upd('area', e.target.value)} style={input} /></div>
              <div><label style={label} htmlFor="pin">Pincode</label><input id="pin" inputMode="numeric" maxLength={6} value={f.pincode} onChange={e => upd('pincode', e.target.value)} style={input} /></div>
            </div>
            <div>
              <label style={label} htmlFor="lang">Language of the Purohit/Pandit</label>
              <select id="lang" value={f.language} onChange={e => upd('language', e.target.value)} style={input}>{LANGUAGES.map(l => <option key={l}>{l}</option>)}</select>
            </div>

            {check('saamagri', 'I need Saamagri', 'We arrange the pooja materials')}
            {check('alankara', 'I need Alankara / Decoration', 'Flowers, mandap and decoration')}

            <div>
              <label style={label} htmlFor="notes">Notes (optional)</label>
              <textarea id="notes" rows={3} maxLength={500} value={f.notes} onChange={e => upd('notes', e.target.value)} style={{ ...input, resize: 'vertical' }} placeholder="Anything we should know — family customs, number of guests…" />
            </div>

            <button type="submit" disabled={busy} style={{ padding: 15, borderRadius: 999, border: 'none', background: '#25D366', color: 'white', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', fontFamily: 'var(--font-body)', opacity: busy ? 0.7 : 1 }}>
              {busy ? 'Saving…' : '💬 Check out on WhatsApp'}
            </button>
            <p style={{ fontSize: '0.74rem', color: 'var(--text-faint)', textAlign: 'center' }}>Your request is saved to your account first, then WhatsApp opens with the details pre-filled.</p>
          </form>
        </div>
        )}

        {products.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 26, alignItems: 'start', marginTop: items.length > 0 ? 34 : 0 }} className="cart-layout">
            <div style={card}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 6 }}>Pooja Bhandar products ({products.length})</h2>
              {products.map(p => {
                const bad = !p.active || p.stock < p.quantity
                return (
                  <div key={p.productId} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 0', borderBottom: '1px dashed var(--border)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image || placeholderFor(p.category)} alt="" style={{ width: 64, height: 64, borderRadius: 10, objectFit: 'cover', flexShrink: 0, background: 'var(--ivory-warm)' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Link href={`/shop/${p.productId}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-dark)', textDecoration: 'none' }}>{p.name}</Link>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{inr(p.price)} each</div>
                      {bad && <div style={{ fontSize: '0.76rem', color: '#B91C1C', marginTop: 2 }}>{!p.active ? 'No longer available' : `Only ${p.stock} in stock`} — please adjust</div>}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                        <button type="button" aria-label="Decrease" onClick={() => p.quantity > 1 && changeQty(p.productId, p.quantity - 1)} style={qtyBtn}>−</button>
                        <strong style={{ minWidth: 20, textAlign: 'center', fontSize: '0.9rem' }}>{p.quantity}</strong>
                        <button type="button" aria-label="Increase" onClick={() => changeQty(p.productId, p.quantity + 1)} style={qtyBtn}>+</button>
                        <button onClick={() => removeProduct(p.productId)} aria-label={`Remove ${p.name}`} style={{ marginLeft: 8, background: 'none', border: 'none', color: 'var(--text-faint)', fontSize: '0.76rem', cursor: 'pointer', textDecoration: 'underline', fontFamily: 'var(--font-body)' }}>Remove</button>
                      </div>
                    </div>
                    <strong style={{ color: 'var(--text-dark)' }}>{inr(p.price * p.quantity)}</strong>
                  </div>
                )
              })}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: '1.05rem' }}>
                <span style={{ fontWeight: 600 }}>Subtotal</span><strong>{inr(total)}</strong>
              </div>
              <div style={{ marginTop: 12, background: 'var(--ivory-warm)', borderRadius: 10, padding: '12px 14px', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                📦 Shipping charges are confirmed on WhatsApp. Payment details are shared after we confirm your order.
              </div>
            </div>

            <form onSubmit={shopCheckout} style={{ ...card, display: 'grid', gap: 14 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Delivery address</h2>
              {shopError && <div style={errorBox} role="alert">{shopError}</div>}
              <div><label style={label} htmlFor="s-addr">Address *</label><input id="s-addr" required minLength={5} value={shop.addressLine} onChange={e => setShop(p => ({ ...p, addressLine: e.target.value }))} style={input} placeholder="Flat no., building, street" /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div><label style={label} htmlFor="s-area">Area</label><input id="s-area" value={shop.area} onChange={e => setShop(p => ({ ...p, area: e.target.value }))} style={input} /></div>
                <div><label style={label} htmlFor="s-city">City *</label><input id="s-city" required value={shop.city} onChange={e => setShop(p => ({ ...p, city: e.target.value }))} style={input} /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div><label style={label} htmlFor="s-state">State</label><input id="s-state" value={shop.state} onChange={e => setShop(p => ({ ...p, state: e.target.value }))} style={input} /></div>
                <div><label style={label} htmlFor="s-pin">Pincode *</label><input id="s-pin" required inputMode="numeric" maxLength={6} value={shop.pincode} onChange={e => setShop(p => ({ ...p, pincode: e.target.value }))} style={input} /></div>
              </div>
              <div><label style={label} htmlFor="s-notes">Notes (optional)</label><textarea id="s-notes" rows={2} maxLength={400} value={shop.notes} onChange={e => setShop(p => ({ ...p, notes: e.target.value }))} style={{ ...input, resize: 'vertical' }} /></div>
              <button type="submit" disabled={shopBusy || unavailable} style={{ padding: 15, borderRadius: 999, border: 'none', background: '#25D366', color: 'white', fontWeight: 700, fontSize: '1rem', cursor: unavailable ? 'not-allowed' : 'pointer', fontFamily: 'var(--font-body)', opacity: shopBusy || unavailable ? 0.6 : 1 }}>
                {shopBusy ? 'Saving…' : `💬 Place order · ${inr(total)}`}
              </button>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-faint)', textAlign: 'center' }}>Your order is saved to your account first, then WhatsApp opens with the details pre-filled.</p>
            </form>
          </div>
        )}
      </div>
      <style>{`@media(max-width:960px){.cart-layout{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
