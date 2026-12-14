import FreeToolsEmbed from '@/components/tools/FreeToolsEmbed'

export const metadata = {
  title: 'Free Astrology Tools — DoMyPooja',
  description: 'Free Taarabala, Chandrabala, Gurubala, Panchaka and Kuja Dosha calculators to help plan your pooja and ceremonies.',
}

export default function Page() {
  return (
    <section style={{ padding: '110px 6% 80px', background: 'var(--ivory)', minHeight: '70vh' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem,4vw,2.7rem)', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 8 }}>Free Astrology Tools</h1>
        <p style={{ fontSize: '0.96rem', lineHeight: 1.8, color: 'var(--text-body)', marginBottom: 22 }}>
          Check Tara, Chandra and Guru Bala, Panchaka and Kuja Dosha before you plan a ceremony. For an auspicious day, our Muhurtam guidance is free for all users. <a href="/contact" style={{ color: 'var(--saffron-deep)', fontWeight: 600 }}>Ask us</a>.
        </p>
        <FreeToolsEmbed />
      </div>
    </section>
  )
}
