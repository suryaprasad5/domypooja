/** DoMyPooja wordmark — D, M and P in saffron, the rest in dark (or light on dark backgrounds). */
export default function Brand({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const rest = tone === 'light' ? '#2B2724' : 'rgba(255,255,255,0.92)'
  const accent = 'var(--saffron)'
  return (
    <span aria-label="DoMyPooja" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '-0.3px' }}>
      <span style={{ color: accent }}>D</span><span style={{ color: rest }}>o</span>
      <span style={{ color: accent }}>M</span><span style={{ color: rest }}>y</span>
      <span style={{ color: accent }}>P</span><span style={{ color: rest }}>ooja</span>
    </span>
  )
}
