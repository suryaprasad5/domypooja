import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { bad, requireAdmin } from '@/lib/admin-api'
import { r2Enabled, putR2 } from '@/lib/r2'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

/** One-time: copies /shop/photos/*.webp into R2 and points products at the R2 URLs. Safe to run again. */
export async function POST(req: Request) {
  try { return await run(req) } catch (e) { return bad(`Move failed: ${e instanceof Error ? e.message : 'unknown error'}`, 500) }
}

async function run(req: Request) {
  if (!(await requireAdmin())) return bad('Admin only', 403)
  if (!r2Enabled()) return bad('Cloudflare R2 is not configured yet', 400)
  const origin = new URL(req.url).origin
  const rows = (await sql()`select id, images from products where exists (select 1 from unnest(images) i where i like '/shop/photos/%')`) as unknown as { id: string; images: string[] }[]
  const done = new Map<string, string>()
  let moved = 0
  for (const r of rows) {
    const next: string[] = []
    for (const img of r.images) {
      const m = /^\/shop\/photos\/([\w.-]+\.webp)$/.exec(img)
      if (!m) { next.push(img); continue }
      if (!done.has(img)) {
        const res = await fetch(`${origin}${img}`)
        if (!res.ok) return bad(`Could not read ${img}`, 502)
        done.set(img, await putR2(`shop/photos/${m[1]}`, await res.arrayBuffer(), 'image/webp'))
      }
      next.push(done.get(img)!)
    }
    await sql().query('update products set images=$2::text[] where id=$1', [r.id, next])
    moved++
  }
  return NextResponse.json({ ok: true, products: moved, photos: done.size })
}
