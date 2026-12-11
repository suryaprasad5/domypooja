import { sql } from '@/lib/db'
import { isUuid } from '@/lib/validate'

export const dynamic = 'force-dynamic'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!isUuid(id)) return new Response('Not found', { status: 404 })
  const rows = (await sql()`select content_type, data_b64 from product_images where id = ${id}::uuid`) as unknown as { content_type: string; data_b64: string }[]
  const r = rows[0]
  if (!r) return new Response('Not found', { status: 404 })
  return new Response(Buffer.from(r.data_b64, 'base64'), {
    headers: { 'Content-Type': r.content_type, 'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable' },
  })
}
