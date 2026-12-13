import type { ReactNode } from 'react'
import Link from 'next/link'
import { BUSINESS as B } from '@/data/business'

export type Section = { h: string; body: ReactNode }

export default function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: Section[] }) {
  return (
    <section style={{ padding: '110px 6% 80px', background: 'var(--ivory)', minHeight: '70vh' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem,4vw,2.7rem)', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 6 }}>{title}</h1>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-faint)', marginBottom: 18 }}>Last updated: {B.lastUpdated}</p>
        <p style={{ fontSize: '0.96rem', lineHeight: 1.8, color: 'var(--text-body)', marginBottom: 26 }}>{intro}</p>
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 18, padding: 'clamp(18px,4vw,34px)' }}>
          {sections.map((s, i) => (
            <div key={s.h} style={{ marginBottom: i === sections.length - 1 ? 0 : 26 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--text-dark)', marginBottom: 8 }}>{i + 1}. {s.h}</h2>
              <div className="legal-body" style={{ fontSize: '0.92rem', lineHeight: 1.8, color: 'var(--text-body)' }}>{s.body}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.8 }}>
          <strong style={{ color: 'var(--text-dark)' }}>Contact us:</strong> {B.brand}{B.legalName ? ` (${B.legalName})` : ''}, {B.address}.{' '}
          Email <a href={`mailto:${B.email}`} style={{ color: 'var(--saffron-deep)' }}>{B.email}</a> · Phone/WhatsApp <a href={B.whatsapp} style={{ color: 'var(--saffron-deep)' }}>{B.phone}</a>
          {B.gstin ? <> · GSTIN {B.gstin}</> : null}
        </div>
        <div style={{ marginTop: 18, display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.84rem' }}>
          {[['/privacy-policy', 'Privacy Policy'], ['/terms', 'Terms of Use'], ['/cancellation-refund', 'Cancellation & Refund'], ['/shipping-policy', 'Shipping Policy']].map(([h, l]) => (
            <Link key={h} href={h} style={{ color: 'var(--saffron-deep)', fontWeight: 600 }}>{l}</Link>
          ))}
        </div>
      </div>
      <style>{`.legal-body ul{padding-left:20px;margin:8px 0}.legal-body li{margin-bottom:5px}.legal-body p{margin-bottom:8px}`}</style>
    </section>
  )
}
