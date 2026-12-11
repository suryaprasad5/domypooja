import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { getSessionUserId } from '@/lib/auth'
import { SERVICES } from '@/data/services'
import { PUJA_DETAILS } from '@/data/puja-details'

export const dynamic = 'force-dynamic'

const unauthorized = () => NextResponse.json({ error: 'Please log in' }, { status: 401 })

async function count(userId: string) {
  const r = (await sql()`select coalesce(sum(case when item_type = 'product' then quantity else 1 end), 0)::int as n from cart_items where user_id = ${userId}::uuid`) as unknown as { n: number }[]
  return r[0]?.n ?? 0
}

export async function GET() {
  const uid = await getSessionUserId()
  if (!uid) return unauthorized()
  const items = await sql()`
    select service_id as "serviceId", service_name as "serviceName",
           package_name as "packageName", price_range as "priceRange"
    from cart_items where user_id = ${uid}::uuid and item_type = 'service' order by created_at`
  return NextResponse.json({ items })
}

export async function POST(req: Request) {
  const uid = await getSessionUserId()
  if (!uid) return unauthorized()

  let b: { serviceId?: unknown; serviceIds?: unknown; packageName?: unknown; productId?: unknown; quantity?: unknown }
  try { b = await req.json() } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }) }

  // Physical product from the shop — price and stock always come from our database.
  if (typeof b.productId === 'string') {
    const qty = Math.min(20, Math.max(1, Math.floor(Number(b.quantity) || 1)))
    const rows = (await sql()`select id, stock, active from products where id = ${b.productId}`) as unknown as { id: string; stock: number; active: boolean }[]
    const p = rows[0]
    if (!p || !p.active) return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    if (p.stock < 1) return NextResponse.json({ error: 'Sorry, this item is out of stock' }, { status: 409 })
    await sql()`
      insert into cart_items (user_id, service_id, service_name, item_type, product_id, quantity)
      values (${uid}::uuid, ${'product:' + p.id}, ${p.id}, 'product', ${p.id}, ${Math.min(qty, p.stock)})
      on conflict (user_id, service_id)
      do update set quantity = least(cart_items.quantity + excluded.quantity, ${p.stock}, 20)`
    return NextResponse.json({ ok: true, count: await count(uid) })
  }

  const ids: string[] = Array.isArray(b.serviceIds)
    ? b.serviceIds.filter((x): x is string => typeof x === 'string').slice(0, 30)
    : typeof b.serviceId === 'string' ? [b.serviceId] : []
  if (!ids.length) return NextResponse.json({ error: 'No service selected' }, { status: 400 })

  let added = 0
  for (const id of ids) {
    const svc = SERVICES.find(s => s.id === id)   // name/price always come from our own data, never from the client
    if (!svc) continue
    const validPkgs = PUJA_DETAILS[id]?.packages.map(p => p.name) ?? []
    const pkg = ids.length === 1 && typeof b.packageName === 'string' && validPkgs.includes(b.packageName) ? b.packageName : null
    await sql()`
      insert into cart_items (user_id, service_id, service_name, package_name, price_range)
      values (${uid}::uuid, ${svc.id}, ${svc.name}, ${pkg}, null)
      on conflict (user_id, service_id)
      do update set package_name = coalesce(excluded.package_name, cart_items.package_name)`
    added++
  }
  if (!added) return NextResponse.json({ error: 'Service not found' }, { status: 404 })
  return NextResponse.json({ ok: true, count: await count(uid) })
}

export async function PATCH(req: Request) {
  const uid = await getSessionUserId()
  if (!uid) return unauthorized()
  let b: { productId?: unknown; quantity?: unknown }
  try { b = await req.json() } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }) }
  if (typeof b.productId !== 'string') return NextResponse.json({ error: 'productId required' }, { status: 400 })
  const rows = (await sql()`select stock from products where id = ${b.productId}`) as unknown as { stock: number }[]
  const stock = rows[0]?.stock ?? 0
  const qty = Math.min(20, stock, Math.max(1, Math.floor(Number(b.quantity) || 1)))
  await sql()`update cart_items set quantity = ${qty} where user_id = ${uid}::uuid and item_type = 'product' and product_id = ${b.productId}`
  return NextResponse.json({ ok: true, quantity: qty, count: await count(uid) })
}

export async function DELETE(req: Request) {
  const uid = await getSessionUserId()
  if (!uid) return unauthorized()
  const productId = new URL(req.url).searchParams.get('productId')
  if (productId) {
    await sql()`delete from cart_items where user_id = ${uid}::uuid and item_type = 'product' and product_id = ${productId}`
    return NextResponse.json({ ok: true, count: await count(uid) })
  }
  const serviceId = new URL(req.url).searchParams.get('serviceId')
  if (!serviceId) return NextResponse.json({ error: 'serviceId required' }, { status: 400 })
  await sql()`delete from cart_items where user_id = ${uid}::uuid and service_id = ${serviceId}`
  return NextResponse.json({ ok: true, count: await count(uid) })
}
