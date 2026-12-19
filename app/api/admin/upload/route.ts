import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { bad, requireAdmin } from '@/lib/admin-api'
import { r2Enabled, putR2 } from '@/lib/r2'

export const dynamic = 'force-dynamic'
const TYPES = ['image/jpeg', 'image/png', 'image/webp']

export async function POST(req: Request) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  let file: File | null = null
  try { const f = (await req.formData()).get('file'); file = f instanceof File ? f : null } catch { return bad('Invalid upload') }
  if (!file) return bad('No file')
  if (!TYPES.includes(file.type)) return bad('Please upload a JPG, PNG or WebP image')
  if (r2Enabled()) {
    if (file.size > 4_000_000) return bad('Image is too large (max about 4 MB)')
    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg'
    try {
      const url = await putR2(`shop/uploads/${crypto.randomUUID()}.${ext}`, await file.arrayBuffer(), file.type)
      return NextResponse.json({ ok: true, url })
    } catch { return bad('Photo upload failed. Please try again.', 502) }
  }
  if (file.size > 1_800_000) return bad('Image is too large (max about 1.8 MB)')
  const b64 = Buffer.from(await file.arrayBuffer()).toString('base64')
  const rows = (await sql()`insert into product_images (content_type, data_b64) values (${file.type}, ${b64}) returning id`) as unknown as { id: string }[]
  return NextResponse.json({ ok: true, url: `/api/shop/image/${rows[0].id}` })
}
