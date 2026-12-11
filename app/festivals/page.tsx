import Link from 'next/link'
import { FESTIVALS, FESTIVAL_YEAR_LABEL, parts } from '@/data/festivals'
import { istToday } from '@/lib/dates'

export const revalidate = 86400
export const metadata = { title: `Festival Calendar ${FESTIVAL_YEAR_LABEL} — DoMyPooja` }

export default function FestivalsPage() {
  const today = istToday()
  const groups = new Map<string, typeof FESTIVALS>()
  for (const f of FESTIVALS) { const p = parts(f.date); const k = `${p.mon} ${p.y}`; groups.set(k, [...(groups.get(k) ?? []), f]) }
  return (
    <main style={{ padding:'120px 6% 80px', background:'var(--ivory)', minHeight:'100vh' }}>
      <div style={{ maxWidth:860, margin:'0 auto' }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4vw,3rem)', fontWeight:700, color:'var(--text-dark)', textAlign:'center' }}>Festival Calendar {FESTIVAL_YEAR_LABEL}</h1>
        <p style={{ textAlign:'center', color:'var(--text-muted)', margin:'10px 0 36px' }}>Karnataka (Kannada panchanga) dates for Bengaluru. Tithi timings can vary by a day — your Purohit/Pandit will confirm the exact Muhurtam.</p>
        {[...groups.entries()].map(([month, list]) => (
          <div key={month} style={{ marginBottom:26 }}>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', color:'var(--saffron-deep)', marginBottom:10 }}>{month}</h2>
            {list.map(f => { const p = parts(f.date); return (
              <div key={f.date + f.name} className="fest-row" style={{ display:'flex', gap:16, alignItems:'center', background:'white', border:'1px solid var(--border-warm)', borderRadius:14, padding:'12px 16px', marginBottom:10, opacity: f.date < today ? 0.5 : 1 }}>
                <div style={{ minWidth:56, textAlign:'center', color:'var(--saffron-deep)' }}>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'1.7rem', fontWeight:700, lineHeight:1 }}>{String(p.d).padStart(2,'0')}</div>
                  <div style={{ fontSize:'0.7rem', textTransform:'uppercase' }}>{p.dow.slice(0,3)}</div>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, color:'var(--text-dark)' }}>{f.name}</div>
                  <div style={{ fontSize:'0.82rem', color:'var(--text-muted)' }}>{f.note}</div>
                </div>
                <Link href={f.serviceId ? `/puja/${f.serviceId}` : '/puja-services'} style={{ color:'var(--saffron)', fontWeight:600, fontSize:'0.82rem', textDecoration:'none', whiteSpace:'nowrap' }}>Book →</Link>
              </div>
            )})}
          </div>
        ))}
      </div>
    </main>
  )
}
