import BalaCalculators from '@/components/tools/BalaCalculators'
import { BUSINESS } from '@/data/business'

export const metadata = {
  title: 'Free Tools — Taarabala, Chandrabala, Gurubala, Panchaka & Kuja Dosha | DoMyPooja',
  description: 'Free Taarabala, Chandrabala, Gurubala, Panchaka and Kuja Dosha calculators. Check your Nakshatra and Rashi before planning a pooja or ceremony.',
}

export default function Page() {
  return (
    <section style={{ padding: '110px 6% 80px', background: 'var(--ivory)', minHeight: '70vh' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem,4vw,2.7rem)', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 8 }}>Free Tools</h1>
        <p style={{ fontSize: '0.96rem', lineHeight: 1.8, color: 'var(--text-body)', marginBottom: 22 }}>
          Check your Taarabala, Chandrabala, Gurubala, Panchaka and Kuja Dosha for any day before you plan a ceremony. For an auspicious day, our Muhurtam guidance is free for all users —{' '}
          <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" style={{ color: 'var(--saffron-deep)', fontWeight: 600 }}>ask us on WhatsApp</a>.
        </p>
        <BalaCalculators />
      </div>
    </section>
  )
}
