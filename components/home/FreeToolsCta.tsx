import Link from 'next/link'

export default function FreeToolsCta() {
  return (
    <section style={{ padding: '10px 6% 40px', background: 'var(--ivory)' }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 18, flexWrap: 'wrap', borderRadius: 22, padding: 'clamp(20px,3vw,30px) clamp(18px,3vw,36px)',
        background: 'linear-gradient(135deg,#0F766E,#0D5C55)', color: 'white',
        boxShadow: '0 10px 34px rgba(15,118,110,0.25)',
      }}>
        <div style={{ minWidth: 0, flex: '1 1 320px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#FDBA74', marginBottom: 6 }}>🎁 Free for everyone</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.35rem,3vw,1.9rem)', fontWeight: 700, lineHeight: 1.2, margin: 0 }}>
            Check your Taarabala, Chandrabala &amp; Gurubala
          </h2>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.92, margin: '8px 0 0' }}>
            Is the day favourable for you? Know in seconds, plus Panchaka and Kuja Dosha checks, before you plan your pooja.
          </p>
        </div>
        <Link href="/free-tools" style={{
          flex: '0 0 auto', background: 'linear-gradient(135deg,var(--saffron),var(--saffron-deep))', color: 'white',
          textDecoration: 'none', padding: '14px 28px', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem',
          boxShadow: '0 4px 14px rgba(0,0,0,0.25)', whiteSpace: 'nowrap',
        }}>Try Free Tools ✦</Link>
      </div>
    </section>
  )
}
