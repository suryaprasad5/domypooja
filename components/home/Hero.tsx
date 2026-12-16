'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { Sa } from '@/components/shared/Sa'
import { TITLES } from '@/data/sanskrit'

const YagnaKunda = dynamic(() => import('./YagnaKunda'), { ssr: false })

const PUJAS = ['Satyanarayan Pooja','Griha Pravesh Pooja','Maha Ganapati Homa','Rudrabhishek Pooja','Marriage','Namakaran','Navaratri Durga Pooja','Office / Business Pooja','Maha Mrityunjaya Homa','Vastu Shanti Pooja','Subscribe for Office Pooja']
const CITIES = ['Bengaluru']

const STATS = [
  { num: 'Thousands',  label: 'Poojas Performed' },
  { num: 'Verified',   label: 'Purohits/Pandits' },
  { num: 'Bengaluru',  label: '& Surroundings' },
  { num: '139+',       label: 'Vedic Services' },
]

export default function Hero() {
  const [puja, setPuja] = useState('')
  const [city, setCity] = useState('')
  const router = useRouter()

  const handleBook = () => {
    if (!puja || !city) { alert('Please select a Pooja and a City to continue.'); return }
    router.push(`/puja-services?puja=${encodeURIComponent(puja)}&city=${encodeURIComponent(city)}`)
  }

  return (
    <>
      {/* ── DESKTOP hero (≥ 768px) ── */}
      <section className="hero-desktop" style={{
        height: '100vh', paddingTop: 72,
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        alignItems: 'center', background: 'var(--ivory)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position:'absolute',inset:0,pointerEvents:'none',
          background:'radial-gradient(ellipse 70% 80% at 15% 50%, rgba(249,115,22,0.07) 0%, transparent 60%), radial-gradient(ellipse 50% 60% at 80% 80%, rgba(15,118,110,0.07) 0%, transparent 60%)',
        }} />
        <div style={{ padding:'0 5% 0 8%', position:'relative', zIndex:2, display:'flex', flexDirection:'column', justifyContent:'center', animation:'fadeUp 0.9s ease both' }}>
          <HeroBadge />
          <HeroHeading />
          <HeroSub />
          <FreeMuhurtamBadge />
          <HeroSearch puja={puja} city={city} setPuja={setPuja} setCity={setCity} onBook={handleBook} />
          <HeroStats />
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'0 4% 0 0', height:'100%', position:'relative', zIndex:2, animation:'fadeUp 1s 0.2s ease both' }}>
          <YagnaKunda />
        </div>
      </section>

      {/* ── MOBILE hero (< 768px) ── */}
      <section className="hero-mobile" style={{
        paddingTop: 72, background: 'var(--ivory)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position:'absolute',inset:0,pointerEvents:'none',
          background:'radial-gradient(ellipse 120% 60% at 50% 0%, rgba(249,115,22,0.07) 0%, transparent 70%)',
        }} />
        <div style={{ display:'flex', justifyContent:'center', padding:'8px 0 0', position:'relative', zIndex:2 }}>
          <div style={{ width:'min(86vw, 340px)', height:'min(86vw, 340px)' }}>
            <YagnaKunda fill />
          </div>
        </div>
        <div style={{ padding:'2px 6% 40px', position:'relative', zIndex:2 }}>
          <HeroBadge />
          <HeroHeading mobile />
          <HeroSub mobile />
          <FreeMuhurtamBadge />
          <HeroSearch puja={puja} city={city} setPuja={setPuja} setCity={setCity} onBook={handleBook} mobile />
          <HeroStats mobile />
        </div>
      </section>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .hero-mobile  { display: none; }
        .hero-desktop { display: grid; }
        @media (max-width: 767px) {
          .hero-desktop { display: none !important; }
          .hero-mobile  { display: block !important; }
        }
        @media (min-width: 768px) and (max-width: 1100px) {
          .hero-desktop { grid-template-columns: 55% 45% !important; }
        }
        @media (max-height: 700px) and (min-width: 768px) {
          .hero-desktop { height: auto !important; min-height: 100vh; padding-bottom: 32px; }
        }
      `}</style>
    </>
  )
}

function HeroBadge() {
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap:8,
      background:'rgba(249,115,22,0.1)', border:'1px solid rgba(249,115,22,0.25)',
      color:'var(--saffron-deep)', padding:'6px 16px', borderRadius:'999px',
      fontSize:'0.72rem', fontWeight:700, letterSpacing:'1.5px', textTransform:'uppercase',
      marginBottom:14, width:'fit-content' }}>
      <span style={{ fontFamily:'var(--font-devan)', fontSize:'1rem' }}>ॐ</span>
      India&apos;s Most Trusted Pooja Platform
    </div>
  )
}

function FreeMuhurtamBadge() {
  return (
    <div style={{
      display:'inline-flex', alignItems:'center', gap:8,
      background:'linear-gradient(135deg,rgba(15,118,110,0.1),rgba(249,115,22,0.08))',
      border:'1px solid rgba(15,118,110,0.3)',
      color:'#0D5C55', padding:'8px 16px', borderRadius:12,
      fontSize:'0.82rem', fontWeight:600, marginBottom:18,
      width:'fit-content', lineHeight:1.4,
    }}>
      <span style={{ fontSize:'1.1rem' }}>🎁</span>
      <span><strong>All users</strong> get Muhurtam (Auspicious Day) selection — <strong>FREE!</strong></span>
    </div>
  )
}

function HeroHeading({ mobile }: { mobile?: boolean }) {
  return (
    <>
    <h1 style={{
      fontFamily:'var(--font-display)',
      fontSize: mobile ? 'clamp(2.2rem,9vw,3rem)' : 'clamp(2rem,3.6vw,3.8rem)',
      fontWeight:700, lineHeight:1.08,
      color:'var(--text-dark)', letterSpacing:'-0.5px',
      marginBottom: 2,
    }}>
      Book{' '}
      <em style={{ fontStyle:'italic', color:'var(--saffron)' }}>Verified Purohits</em>
      <br />for{' '}
      <span style={{ color:'var(--teal)', fontStyle:'normal' }}>Sacred Ceremonies</span>
    </h1>
    <Sa t="Book Verified Purohits for Sacred Ceremonies" bold size="md" mb={mobile ? 12 : 14} />
    </>
  )
}

function HeroSub({ mobile }: { mobile?: boolean }) {
  return (
    <p style={{ fontSize: mobile ? '0.9rem' : '0.95rem',
      color:'var(--text-body, var(--text-dark))', fontWeight:700, lineHeight:1.65,
      maxWidth: mobile ? '100%' : 460,
      marginBottom: mobile ? 14 : 16 }}>
      Authentic Vedic rituals by verified Purohits/Pandits — Saamagri (including Alankara/Decoration) arranged if opted. Serving Bengaluru & surroundings.
    </p>
  )
}

function HeroSearch({ puja, city, setPuja, setCity, onBook, mobile }: {
  puja:string; city:string; setPuja:(v:string)=>void; setCity:(v:string)=>void; onBook:()=>void; mobile?:boolean
}) {
  const PUJAS = ['Satyanarayan Pooja','Griha Pravesh Pooja','Maha Ganapati Homa','Rudrabhishek Pooja','Marriage','Namakaran','Navaratri Durga Pooja','Office / Business Pooja','Maha Mrityunjaya Homa','Vastu Shanti Pooja','Subscribe for Office Pooja']
  const ALL_CITIES = [
    { name:'Bengaluru', available:true },
    { name:'Mumbai', available:false },
    { name:'Delhi NCR', available:false },
    { name:'Hyderabad', available:false },
    { name:'Chennai', available:false },
    { name:'Pune', available:false },
    { name:'Kolkata', available:false },
    { name:'Ahmedabad', available:false },
  ]
  // one fixed height for every control, so the row can never grow tall
  const control: React.CSSProperties = {
    flex: mobile ? '0 0 auto' : 1, minWidth: 0, height: 44, padding: '0 12px',
    border: 'none', background: 'var(--ivory-warm)', borderRadius: 10,
    fontFamily: 'var(--font-body)', fontSize: '0.85rem',
    color: 'var(--text-body)', cursor: 'pointer', outline: 'none',
  }
  return (
    <div style={{
      background:'white', borderRadius:14, padding:5,
      display:'flex', flexDirection: mobile ? 'column' : 'row', alignItems: mobile ? 'stretch' : 'center', gap:5,
      boxShadow:'0 6px 30px rgba(0,0,0,0.09)',
      border:'1px solid var(--border-warm)',
      maxWidth: mobile ? '100%' : 560,
      marginBottom: mobile ? 18 : 22,
    }}>
      <select aria-label="Select a pooja" value={puja} onChange={e => setPuja(e.target.value)} style={control}>
        <option value="">🙏 Select a Pooja</option>
        {PUJAS.map(p => <option key={p}>{p}</option>)}
      </select>
      <select aria-label="Select a city" value={city} onChange={e => setCity(e.target.value)} style={control}>
        <option value="">📍 Select City</option>
        {ALL_CITIES.map(c => (
          <option key={c.name} value={c.available ? c.name : `soon-${c.name}`} disabled={!c.available}>
            {c.available ? c.name : `${c.name} — Coming Soon`}
          </option>
        ))}
      </select>
      <button onClick={onBook} style={{
        flex: mobile ? 'none' : '0 0 auto', height: 44, padding: '0 22px', whiteSpace: 'nowrap',
        background:'linear-gradient(135deg,var(--saffron),var(--saffron-deep))',
        color:'white', border:'none', borderRadius:10, fontFamily:'var(--font-body)',
        fontSize:'0.9rem', fontWeight:700, cursor:'pointer',
        boxShadow:'0 4px 14px rgba(249,115,22,0.3)',
      }}>
        <span style={{ display:'flex', flexDirection:'column', alignItems:'center', lineHeight:1.15 }}>
          Book Now ✦
          <span lang="sa" style={{ fontFamily:'var(--font-devan)', fontSize:'0.68rem', fontWeight:500, opacity:0.95 }}>{TITLES['Book Now']}</span>
        </span>
      </button>
    </div>
  )
}

function HeroStats({ mobile }: { mobile?: boolean }) {
  const STATS = [
    { num:'Thousands', label:'Poojas Performed' },
    { num:'Verified',  label:'Purohits/Pandits' },
    { num:'Bengaluru', label:'& Surroundings' },
    { num:'139+',      label:'Vedic Services' },
  ]
  return (
    <div style={{ display:'grid', gridTemplateColumns: mobile ? 'repeat(2, minmax(0, 1fr))' : '1fr 1fr 1fr 1fr', gap: mobile ? '16px 12px' : 24 }}>
      {STATS.map(s => (
        <div key={s.label}>
          <div style={{
            fontFamily:'var(--font-display)',
            fontSize: mobile ? 'clamp(1.1rem,5vw,1.5rem)' : 'clamp(1.2rem,1.8vw,1.6rem)',
            fontWeight:700, color:'var(--saffron)', lineHeight:1,
          }}>{s.num}</div>
          <div style={{ fontSize:'0.65rem', color:'var(--text-faint)', fontWeight:600, marginTop:3, letterSpacing:'0.3px', lineHeight:1.3 }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}
