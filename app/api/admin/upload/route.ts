import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { bad, requireAdmin } from '@/lib/admin-api'

export const dynamic = 'force-dynamic'
const TYPES = ['image/jpeg', 'image/png', 'image/webp']

export async function POST(req: Request) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  let file: File | null = null
  try { const f = (await req.formData()).get('file'); file = f instanceof File ? f : null } catch { return bad('Invalid upload') }
  if (!file) return bad('No file')
  if (!TYPES.includes(file.type)) return bad('Please upload a JPG, PNG or WebP image')
  if (file.size > 1_800_000) return bad('Image is too large (max about 1.8 MB)')
  const b64 = Buffer.from(await file.arrayBuffer()).toString('base64')
  const rows = (await sql()`insert into product_images (content_type, data_b64) values (${file.type}, ${b64}) returning id`) as unknown as { id: string }[]
  return NextResponse.json({ ok: true, url: `/api/shop/image/${rows[0].id}` })
}
