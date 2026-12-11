import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { bad, requireAdmin } from '@/lib/admin-api'
import { isUuid } from '@/lib/validate'

export const dynamic = 'force-dynamic'
const STATUS = ['requested', 'confirmed', 'completed', 'cancelled']
const PAY = ['pending', 'paid']

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  const { id } = await params
  if (!isUuid(id)) return bad('Invalid id')
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return bad('Invalid request') }
  const status = typeof b.status === 'string' && STATUS.includes(b.status) ? b.status : null
  const pay = typeof b.paymentStatus === 'string' && PAY.includes(b.paymentStatus) ? b.paymentStatus : null
  const q = b.quotedAmount === '' || b.quotedAmount == null ? null : Number(b.quotedAmount)
  if (q !== null && (!Number.isInteger(q) || q < 0 || q > 100_000_000)) return bad('Quote must be a whole number of rupees')
  if (!status || !pay) return bad('Invalid status')
  const r = (await sql()`update orders set status = ${status}, payment_status = ${pay}, quoted_amount = ${q}, updated_at = now()
                         where id = ${id}::uuid returning id`) as unknown[]
  if (!r.length) return bad('Not found', 404)
  return NextResponse.json({ ok: true })
}
