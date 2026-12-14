'use client'
import { useEffect, useState } from 'react'

const ORIGIN = 'https://www.maghaastrology.com'
const TOOLS = [
  { id: 'tara', label: 'Taarabala · Chandrabala · Gurubala', short: 'Tara / Chandra / Guru Bala', desc: 'Check whether the day suits your birth star and moon sign.', path: '/free-tool-1.html' },
  { id: 'panchaka', label: 'Panchaka Calculator', short: 'Panchaka', desc: 'Find Panchaka periods before starting an important work.', path: '/free-tool-2.html' },
  { id: 'kuja', label: 'Kuja Dosha Calculator', short: 'Kuja Dosha', desc: 'Check Kuja (Manglik) Dosha in a horoscope with basic remedies.', path: '/free-tool-3.html' },
]

export default function FreeToolsEmbed() {
  const [active, setActive] = useState(0)
  const [height, setHeight] = useState<number | null>(null)
  const tool = TOOLS[active]
  const src = `${ORIGIN}${tool.path}?embed=1`

  useEffect(() => { setHeight(null) }, [active])
  useEffect(() => {
    // Optional: the tool page can report its height so the frame fits without inner scrolling.
    function onMsg(e: MessageEvent) {
      if (e.origin !== ORIGIN) return
      const h = (e.data && typeof e.data === 'object') ? (e.data as { magha_embed_height?: unknown }).magha_embed_height : null
      if (typeof h === 'number' && h > 200 && h < 5000) setHeight(Math.ceil(h))
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [])

  return (
    <div>
      <div role="tablist" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
        {TOOLS.map((t, i) => (
          <button key={t.id} role="tab" aria-selected={i === active} onClick={() => setActive(i)} style={{
            padding: '10px 18px', borderRadius: 999, cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.88rem',
            border: i === active ? '1.5px solid var(--saffron)' : '1.5px solid var(--border-warm)',
            background: i === active ? 'var(--saffron)' : 'white', color: i === active ? 'white' : 'var(--text-muted)',
          }}>{t.short}</button>
        ))}
      </div>
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-dark)' }}>{tool.label}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{tool.desc}</div>
          </div>
          <a href={`${ORIGIN}${tool.path}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--saffron-deep)' }}>Open in a new tab ↗</a>
        </div>
        <iframe key={tool.id} src={src} title={tool.label} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          style={{ width: '100%', height: height ?? 'min(1100px, 150vh)', border: 0, display: 'block', background: 'white' }} />
      </div>
      <p style={{ fontSize: '0.78rem', color: 'var(--text-faint)', marginTop: 10 }}>
        These tools are provided by <a href={ORIGIN} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--saffron-deep)' }}>Magha Vedic Astro &amp; Vastu Solutions</a>. If the tool does not appear, use “Open in a new tab”.
      </p>
    </div>
  )
}
