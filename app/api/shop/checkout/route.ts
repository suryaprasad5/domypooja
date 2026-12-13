import { NextResponse } from 'next/server'
import { randomUUID } from 'node:crypto'
import { sql } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'
import { istToday } from '@/lib/dates'
import { str } from '@/lib/validate'
import { shopOrderWaUrl } from '@/lib/whatsapp'

export const dynamic = 'force-dynamic'
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status })

interface Row { productId: string; quantity: number; name: string; price: number; stock: number; active: boolean; image: string }

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) return bad('Please log in', 401)
  if (!/^[6-9]\d{9}$/.test(user.phone)) return bad('Please add your mobile number in My Account before checkout', 400)

  let b: Record<string, unknown>
  try { b = await req.json() } catch { return bad('Invalid request') }

  const addressLine = str(b.addressLine, 250)
  const area = str(b.area, 80) || null
  const city = str(b.city, 60)
  const state = str(b.state, 60) || null
  const pincode = str(b.pincode, 6).replace(/\D/g, '')
  const notes = str(b.notes, 400) || null
  if (addressLine.length < 5) return bad('Please enter the delivery address')
  if (city.length < 2) return bad('Please enter the city')
  if (pincode.length !== 6) return bad('Pincode must be 6 digits')

  try {
    const rows = (await sql()`
      select c.product_id as "productId", c.quantity, p.name, p.price, p.stock, p.active,
             coalesce(p.images[1], '') as image
      from cart_items c join products p on p.id = c.product_id
      where c.user_id = ${user.id}::uuid and c.item_type = 'product' order by c.created_at`) as unknown as Row[]
    if (!rows.length) return bad('Your cart has no products')

    // Check stock and availability up front so the customer gets a clear message.
    const problems = rows.filter(r => !r.active || r.stock < r.quantity)
    if (problems.length) {
      return bad(`Not enough stock for: ${problems.map(p => p.name).join(', ')}. Please update your cart.`, 409)
    }

    const subtotal = rows.reduce((t, r) => t + r.price * r.quantity, 0)
    const seq = (await sql()`select nextval('shop_order_seq')::int as n`) as unknown as { n: number }[]
    const orderNo = `DMS-${istToday().replaceAll('-', '')}-${seq[0].n}`
    const orderId = randomUUID()

    // One atomic transaction. The stock check constraint (stock >= 0) rolls everything back if two
    // customers buy the last piece at the same time. Prices are re-read from the products table.
    await sql().transaction((txn) => [
      txn`insert into shop_orders (id, order_no, user_id, full_name, phone, address_line, area, city, state, pincode, notes, subtotal)
          values (${orderId}::uuid, ${orderNo}, ${user.id}::uuid, ${user.fullName}, ${user.phone}, ${addressLine}, ${area}, ${city}, ${state}, ${pincode}, ${notes}, ${subtotal})`,
      txn`insert into shop_order_items (order_id, product_id, name, unit_price, quantity, image)
          select ${orderId}::uuid, p.id, p.name, p.price, c.quantity, coalesce(p.images[1], '')
          from cart_items c join products p on p.id = c.product_id
          where c.user_id = ${user.id}::uuid and c.item_type = 'product'`,
      txn`update products p set stock = p.stock - c.quantity, updated_at = now()
          from cart_items c
          where c.product_id = p.id and c.user_id = ${user.id}::uuid and c.item_type = 'product'`,
      txn`delete from cart_items where user_id = ${user.id}::uuid and item_type = 'product'`,
    ])

    const whatsappUrl = shopOrderWaUrl({
      orderNo, fullName: user.fullName, phone: user.phone,
      items: rows.map(r => ({ name: r.name, quantity: r.quantity, unitPrice: r.price })),
      subtotal, addressLine, area, city, state, pincode, notes,
    })
    return NextResponse.json({ ok: true, orderNo, subtotal, whatsappUrl })
  } catch (e) {
    console.error('shop checkout failed', e)
    return bad('Could not place your order. Someone may have bought the last piece — please review your cart and try again.', 409)
  }
}
