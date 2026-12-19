import { AwsClient } from 'aws4fetch'

/** Cloudflare R2 (S3-compatible) helper. Enabled only when all R2_* env vars are set. */
const env = () => ({
  account: process.env.R2_ACCOUNT_ID, key: process.env.R2_ACCESS_KEY_ID, secret: process.env.R2_SECRET_ACCESS_KEY,
  bucket: process.env.R2_BUCKET, pub: (process.env.R2_PUBLIC_URL || '').replace(/\/+$/, ''),
})

export function r2Enabled(): boolean {
  const e = env()
  return !!(e.account && e.key && e.secret && e.bucket && e.pub)
}

/** Uploads a file to R2 and returns its public URL. */
export async function putR2(objectKey: string, body: ArrayBuffer | Uint8Array, contentType: string): Promise<string> {
  const e = env()
  if (!r2Enabled()) throw new Error('R2 is not configured')
  const client = new AwsClient({ accessKeyId: e.key!, secretAccessKey: e.secret!, service: 's3', region: 'auto' })
  const bytes = body instanceof Uint8Array ? body : new Uint8Array(body)
  const res = await client.fetch(`https://${e.account}.r2.cloudflarestorage.com/${e.bucket}/${objectKey}`, {
    method: 'PUT',
    body: bytes as unknown as BodyInit,
    headers: { 'Content-Type': contentType, 'Content-Length': String(bytes.byteLength), 'Cache-Control': 'public, max-age=31536000, immutable' },
  })
  if (!res.ok) throw new Error(`R2 upload failed (${res.status})`)
  return `${e.pub}/${objectKey}`
}
