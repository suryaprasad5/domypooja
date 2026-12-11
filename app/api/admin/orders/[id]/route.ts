import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { bad, requireAdmin } from '@/lib/admin-api'
import { isUuid } from '@/lib/validate'
import { SHOP_STATUSES } from '@/lib/shop'

export const dynamic = 'force-dynamic'
const PAY = ['pending', 'paid', 'refunded']

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  const { id } = await params
  if (!isUuid(id)) return bad('Invalid id')
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return bad('Invalid request') }
  const status = typeof b.status === 'string' && (SHOP_STATUSES as readonly string[]).includes(b.status) ? b.status : null
  const pay = typeof b.paymentStatus === 'string' && PAY.includes(b.paymentStatus) ? b.paymentStatus : null
  if (!status || !pay) return bad('Invalid status')
  // Cancelling an order puts its stock back (only the first time it is cancelled).
  await sql().transaction((txn) => [
    txn`update products p set stock = p.stock + i.quantity, updated_at = now()
        from shop_order_items i join shop_orders o on o.id = i.order_id
        where i.product_id = p.id and o.id = ${id}::uuid and o.status <> 'cancelled' and ${status} = 'cancelled'`,
    txn`update shop_orders set status = ${status}, payment_status = ${pay}, updated_at = now() where id = ${id}::uuid`,
  ])
  return NextResponse.json({ ok: true })
}
