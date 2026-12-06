import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { POSTS, getPost, readMinutes } from '@/data/blog'
import { Q } from '@/data/quotes'
import { SERVICES } from '@/data/services'
import SanskritQuote from '@/components/shared/SanskritQuote'
import { SaName } from '@/components/shared/Sa'
import ArticleBody from '@/components/blog/ArticleBody'

export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return { title: `${post.title} — DoMyPooja`, description: post.excerpt }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = post.relatedServices.map(id => SERVICES.find(s => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s)
  const more = POSTS.filter(p => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <section style={{ padding: '124px 8% 56px', background: 'linear-gradient(160deg,#1C1009 0%,#2D1506 60%,#0D5C55 100%)', color: 'white', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <span style={{ fontFamily: 'var(--font-devan)', fontSize: '46vw', color: 'rgba(255,255,255,0.025)', lineHeight: 1 }}>ॐ</span>
        </div>
        <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', marginBottom: 18, flexWrap: 'wrap' }}>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Home</Link><span>/</span>
            <Link href="/blog" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>Blog</Link><span>/</span>
            <span>{post.category}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem,4.4vw,3.1rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: 16 }}>{post.title}</h1>
          <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.65)', marginBottom: 26 }}>
            DoMyPooja Editorial Team · {post.date} · {readMinutes(post)} min read
          </div>
          <SanskritQuote quote={Q[post.quote]} variant="dark" compact />
        </div>
      </section>

      <article style={{ padding: '54px 6% 30px', background: 'var(--ivory)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <ArticleBody lines={post.body} />

          {related.length > 0 && (
            <div style={{ margin: '44px 0 8px', padding: 24, background: 'white', border: '1px solid var(--border-warm)', borderRadius: 18 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 14 }}>Related poojas</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 12 }}>
                {related.map(s => (
                  <Link key={s.id} href={`/puja/${s.id}`} style={{ textDecoration: 'none', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 14px 12px', background: 'var(--ivory-warm)', display: 'block' }}>
                    <div style={{ fontSize: '1.6rem' }}>{s.emoji}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-dark)', lineHeight: 1.25, marginTop: 4 }}>{s.name}</div>
                    <SaName id={s.id} size="xs" mb={4} />
                    <div style={{ fontSize: '0.78rem', color: 'var(--saffron-deep)', fontWeight: 600 }}>View details →</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div style={{ margin: '34px 0 0', padding: '18px 0', borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 8 }}>Further reading</div>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: '0.88rem', lineHeight: 1.9 }}>
              {post.references.map(r => (
                <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--saffron-deep)' }}>{r.label}</a></li>
              ))}
            </ul>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-faint)', lineHeight: 1.6, marginTop: 12 }}>
              This article is general guidance written for readers in the South Indian tradition. Customs differ between families and sampradayas; please confirm specifics with your family Purohit.
            </p>
          </div>
        </div>
      </article>

      <section style={{ padding: '30px 6% 90px', background: 'var(--ivory)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: 16, textAlign: 'center' }}>More to read</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {more.map(m => (
              <Link key={m.slug} href={`/blog/${m.slug}`} style={{ textDecoration: 'none', background: 'white', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', display: 'block' }}>
                <div style={{ background: m.bg, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.4rem' }}>{m.emoji}</div>
                <div style={{ padding: '14px 16px 16px' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--saffron)', fontWeight: 700, marginBottom: 4 }}>{m.category}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-dark)', lineHeight: 1.3 }}>{m.title}</div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <Link href="/blog" style={{ color: 'var(--saffron-deep)', fontWeight: 600, textDecoration: 'none' }}>← All articles</Link>
          </div>
        </div>
      </section>
    </>
  )
}
