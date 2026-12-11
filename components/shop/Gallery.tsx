'use client'
import { useState } from 'react'

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0)
  return (
    <div>
      <div style={{ aspectRatio: '1 / 1', borderRadius: 18, overflow: 'hidden', background: 'var(--ivory-warm)', border: '1px solid var(--border)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[i]} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
      {images.length > 1 && (
        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          {images.map((src, n) => (
            <button key={src + n} type="button" onClick={() => setI(n)} aria-label={`Image ${n + 1}`} style={{ width: 64, height: 64, borderRadius: 10, overflow: 'hidden', padding: 0, cursor: 'pointer', border: `2px solid ${n === i ? 'var(--saffron)' : 'var(--border)'}`, background: 'white' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
