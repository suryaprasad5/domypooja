import Link from 'next/link'
import { Sa, SaInline } from '@/components/shared/Sa'
import { FESTIVALS, parts } from '@/data/festivals'
import { istToday } from '@/lib/dates'

const GRADS = [
  'linear-gradient(135deg,var(--saffron),var(--saffron-deep))', 'linear-gradient(135deg,#0F766E,#0D5C55)',
  'linear-gradient(135deg,#B45309,#92400E)', 'linear-gradient(135deg,#7C3AED,#4C1D95)',
  'linear-gradient(135deg,#B45309,#78350F)', 'linear-gradient(135deg,#1D4ED8,#1E3A8A)',
]

export default function Events() {
  const today = istToday()
  const upcoming = FESTIVALS.filter(f => f.date >= today).slice(0, 6)
  return (
    <section style={{ background:'white', padding:'100px 8%' }}>
      <div style={{ textAlign:'center', marginBottom:64 }}>
        <div style={{ display:'inline-flex',alignItems:'center',gap:8,fontSize:'0.72rem',fontWeight:700,letterSpacing:'2.5px',textTransform:'uppercase',color:'var(--saffron)',marginBottom:14 }}>✦ Festival Calendar<SaInline t="Festival Calendar" /> ✦</div>
        <h2 style={{ fontFamily:'var(--font-display)',fontSize:'clamp(1.9rem,3.5vw,3rem)',fontWeight:700,color:'var(--text-dark)' }}>Upcoming Festivals &amp; Events</h2>
        <Sa t={"Upcoming Festivals & Events"} tone="light" size="md" mb={4} />
        <div style={{ width:60,height:3,background:'linear-gradient(90deg,var(--saffron),#F59E0B)',borderRadius:2,margin:'20px auto' }} />
        <p style={{ fontSize:'1.05rem',color:'var(--text-muted)',maxWidth:540,margin:'0 auto' }}>Book early for auspicious Hindu festivals (Karnataka calendar). Our Purohits/Pandits are available for all major and minor celebrations.</p>
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:22 }} className="events-grid">
        {upcoming.map((f, i) => { const p = parts(f.date); return (
          <div key={f.date + f.name} style={{ background:'white',borderRadius:18,overflow:'hidden',border:'1px solid var(--border)',transition:'all 0.3s' }} className="event-card">
            <div style={{ padding:'22px 24px',display:'flex',gap:16,alignItems:'center',color:'white',background:GRADS[i % GRADS.length] }}>
              <div style={{ background:'rgba(255,255,255,0.2)',borderRadius:12,padding:'8px 14px',textAlign:'center',minWidth:60 }}>
                <div style={{ fontFamily:'var(--font-display)',fontSize:'2rem',lineHeight:1 }}>{String(p.d).padStart(2,'0')}</div>
                <div style={{ fontSize:'0.7rem',textTransform:'uppercase',letterSpacing:1,opacity:0.8 }}>{p.mon} {p.y}</div>
              </div>
              <div>
                <div style={{ fontFamily:'var(--font-display)',fontSize:'1.1rem',marginBottom:3 }}>{f.name}</div>
                <div style={{ fontSize:'0.76rem',opacity:0.75 }}>{p.dow} · Karnataka</div>
              </div>
            </div>
            <div style={{ padding:'18px 24px 22px' }}>
              <p style={{ fontSize:'0.83rem',color:'var(--text-muted)',lineHeight:1.6,marginBottom:14 }}>{f.note}</p>
              <Link href={f.serviceId ? `/puja/${f.serviceId}` : '/puja-services'} style={{ display:'inline-flex',alignItems:'center',gap:4,color:'var(--saffron)',fontSize:'0.82rem',fontWeight:600,textDecoration:'none' }}>Book Puja for this festival →</Link>
            </div>
          </div>
        )})}
      </div>
      <div style={{ textAlign:'center',marginTop:44 }}>
        <Link href="/festivals" style={{ display:'inline-flex',alignItems:'center',gap:8,padding:'13px 30px',borderRadius:'999px',border:'2px solid var(--teal,#0F766E)',color:'var(--teal,#0F766E)',fontWeight:600,textDecoration:'none' }}>View Full Festival Calendar →</Link>
      </div>
      <style>{`.event-card:hover{transform:translateY(-4px);box-shadow:0 8px 32px rgba(249,115,22,0.12)}@media(max-width:900px){.events-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.events-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
