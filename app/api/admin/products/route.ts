import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { bad, requireAdmin, parseProduct, slugify } from '@/lib/admin-api'
import { placeholderFor } from '@/lib/shop'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return bad('Invalid request') }
  const p = parseProduct(b)
  if (typeof p === 'string') return bad(p)
  const base = slugify(p.name) || 'product'
  let id = base
  for (let n = 2; n < 50; n++) {
    const e = (await sql()`select 1 from products where id = ${id}`) as unknown[]
    if (!e.length) break
    id = `${base}-${n}`
  }
  const images = p.images.length ? p.images : [placeholderFor(p.category)]
  await sql().query(
    `insert into products (id, name, category, description, price, mrp, stock, images, related_service, featured, active)
     values ($1,$2,$3,$4,$5,$6,$7,$8::text[],$9,$10,$11)`,
    [id, p.name, p.category, p.description, p.price, p.mrp, p.stock, images, p.relatedService, p.featured, p.active])
  return NextResponse.json({ ok: true, id })
}
