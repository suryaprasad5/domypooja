import Link from 'next/link'

// Badge-only free-tools offer shown at the top of the home page. Tapping it opens /free-tools.
export default function FreeToolsHighlight() {
  return (
    <div style={{ position: 'absolute', top: 84, right: 'clamp(10px,3vw,40px)', zIndex: 40 }}>
      <Link href="/free-tools" aria-label="Special free offer: check your Taarabala, Chandrabala and Gurubala for free" className="ft-burst"
        style={{ position: 'relative', display: 'block', width: 'clamp(84px,20vw,112px)', height: 'clamp(84px,20vw,112px)', textDecoration: 'none', zIndex: 5 }}>
        <svg viewBox="0 0 100 100" aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(0 4px 6px rgba(185,28,28,0.35))' }}>
          <polygon points="50.0,2.0 58.0,14.9 70.8,6.8 72.4,21.9 87.5,20.1 82.4,34.4 96.8,39.3 86.0,50.0 96.8,60.7 82.4,65.6 87.5,79.9 72.4,78.1 70.8,93.2 58.0,85.1 50.0,98.0 42.0,85.1 29.2,93.2 27.6,78.1 12.5,79.9 17.6,65.6 3.2,60.7 14.0,50.0 3.2,39.3 17.6,34.4 12.5,20.1 27.6,21.9 29.2,6.8 42.0,14.9" fill="#E11D2E" stroke="#B91C1C" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <span style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', lineHeight: 1, textAlign: 'center' }}>
          <span style={{ fontSize: 'clamp(1.4rem,5vw,1.9rem)', fontWeight: 900, fontFamily: 'var(--font-display)', margin: '2px 0 3px' }}>FREE</span>
          <span style={{ fontSize: '0.58rem', fontWeight: 800, letterSpacing: '1px' }}>TOOLS</span>
        </span>
      </Link>
      <style>{`
        @keyframes ftPulse { 0%,100% { transform: scale(1) rotate(0deg) } 50% { transform: scale(1.07) rotate(4deg) } }
        .ft-burst { animation: ftPulse 2.6s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .ft-burst { animation: none } }
      `}</style>
    </div>
  )
}
