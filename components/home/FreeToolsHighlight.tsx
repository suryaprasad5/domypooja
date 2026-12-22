import Link from 'next/link'

// Eye-catching free-tools banner shown near the top of the home page.
// The calmer FreeToolsCta further down the page stays as it is.
export default function FreeToolsHighlight() {
  return (
    <section style={{ padding: '26px 6% 6px', background: 'var(--ivory)' }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 'clamp(14px,3vw,28px)', flexWrap: 'wrap',
        borderRadius: 22, padding: 'clamp(16px,3vw,26px) clamp(16px,3vw,34px)', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg,#FFF7ED,#FFEDD5)', border: '2px solid var(--saffron)',
        boxShadow: '0 12px 36px rgba(249,115,22,0.22)',
      }}>
        <div className="ft-burst" aria-hidden style={{ position: 'relative', width: 'clamp(84px,18vw,118px)', height: 'clamp(84px,18vw,118px)', flex: '0 0 auto' }}>
          <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(0 4px 6px rgba(185,28,28,0.35))' }}>
            <polygon points="50.0,2.0 58.0,14.9 70.8,6.8 72.4,21.9 87.5,20.1 82.4,34.4 96.8,39.3 86.0,50.0 96.8,60.7 82.4,65.6 87.5,79.9 72.4,78.1 70.8,93.2 58.0,85.1 50.0,98.0 42.0,85.1 29.2,93.2 27.6,78.1 12.5,79.9 17.6,65.6 3.2,60.7 14.0,50.0 3.2,39.3 17.6,34.4 12.5,20.1 27.6,21.9 29.2,6.8 42.0,14.9" fill="#E11D2E" stroke="#B91C1C" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', lineHeight: 1, textAlign: 'center' }}>
            <span style={{ fontSize: 'clamp(0.5rem,1.4vw,0.62rem)', fontWeight: 800, letterSpacing: '1px' }}>SPECIAL</span>
            <span style={{ fontSize: 'clamp(1.3rem,4vw,1.8rem)', fontWeight: 900, fontFamily: 'var(--font-display)', margin: '2px 0' }}>FREE</span>
            <span style={{ fontSize: 'clamp(0.5rem,1.4vw,0.62rem)', fontWeight: 800, letterSpacing: '1px' }}>OFFER</span>
          </div>
        </div>
        <div style={{ minWidth: 0, flex: '1 1 280px' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#B91C1C', marginBottom: 4 }}>🎁 Free Muhurtam · for every user</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem,3vw,1.85rem)', fontWeight: 700, lineHeight: 1.2, margin: 0, color: 'var(--text-dark)' }}>
            Is today good for you? Check your Taarabala, Chandrabala &amp; Gurubala
          </h2>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--text-body, var(--text-dark))', margin: '6px 0 0' }}>
            Free for everyone: also Panchaka and Kuja Dosha checks. Know in seconds, before you plan your pooja.
          </p>
        </div>
        <Link href="/free-tools" style={{
          flex: '0 0 auto', background: 'linear-gradient(135deg,var(--saffron),var(--saffron-deep))', color: 'white',
          textDecoration: 'none', padding: '14px 28px', borderRadius: 12, fontWeight: 800, fontSize: '0.98rem',
          boxShadow: '0 6px 18px rgba(249,115,22,0.4)', whiteSpace: 'nowrap',
        }}>Check Free Now ✦</Link>
      </div>
      <style>{`
        @keyframes ftPulse { 0%,100% { transform: scale(1) rotate(0deg) } 50% { transform: scale(1.07) rotate(4deg) } }
        .ft-burst { animation: ftPulse 2.6s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .ft-burst { animation: none } }
      `}</style>
    </section>
  )
}
