import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { bad, requireAdmin, parseProduct } from '@/lib/admin-api'
import { placeholderFor } from '@/lib/shop'

export const dynamic = 'force-dynamic'

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  const { id } = await params
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return bad('Invalid request') }
  const p = parseProduct(b)
  if (typeof p === 'string') return bad(p)
  const images = p.images.length ? p.images : [placeholderFor(p.category)]
  const r = (await sql().query(
    `update products set name=$2, category=$3, description=$4, price=$5, mrp=$6, stock=$7, images=$8::text[],
            related_service=$9, featured=$10, active=$11, updated_at=now()
     where id=$1 returning id`,
    [id, p.name, p.category, p.description, p.price, p.mrp, p.stock, images, p.relatedService, p.featured, p.active])) as unknown[]
  if (!r.length) return bad('Product not found', 404)
  return NextResponse.json({ ok: true })
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  const { id } = await params
  // Old orders keep their own copy of the name and price, so deleting is safe. Carts lose the item.
  await sql().transaction((txn) => [
    txn`delete from cart_items where item_type = 'product' and product_id = ${id}`,
    txn`delete from products where id = ${id}`,
  ])
  return NextResponse.json({ ok: true })
}
