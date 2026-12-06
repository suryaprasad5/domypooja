import type { ReactNode, CSSProperties } from 'react'

/** Inline **bold** and *italic* */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i} style={{ color: 'var(--text-dark)' }}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}

const p: CSSProperties = { fontSize: '1.04rem', lineHeight: 1.85, color: 'var(--text-body)', margin: '0 0 18px' }
const h2: CSSProperties = { fontFamily: 'var(--font-display)', fontSize: 'clamp(1.45rem,2.6vw,1.8rem)', fontWeight: 700, color: 'var(--text-dark)', margin: '40px 0 12px', lineHeight: 1.25 }
const list: CSSProperties = { margin: '0 0 20px', paddingLeft: 24, fontSize: '1.02rem', lineHeight: 1.8, color: 'var(--text-body)' }
const li: CSSProperties = { marginBottom: 9, paddingLeft: 4 }

export default function ArticleBody({ lines }: { lines: string[] }) {
  const out: ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const l = lines[i]
    if (l.startsWith('## ')) { out.push(<h2 key={i} style={h2}>{l.slice(3)}</h2>); i++; continue }
    if (l.startsWith('> ')) {
      out.push(<div key={i} style={{ background: 'var(--ivory-warm)', borderLeft: '4px solid var(--saffron)', borderRadius: 10, padding: '14px 18px', margin: '0 0 22px', fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>{inline(l.slice(2))}</div>)
      i++; continue
    }
    if (l.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].startsWith('- ')) { items.push(lines[i].slice(2)); i++ }
      out.push(<ul key={`u${i}`} style={{ ...list, listStyle: 'disc' }}>{items.map((t, k) => <li key={k} style={li}>{inline(t)}</li>)}</ul>)
      continue
    }
    if (/^\d+\.\s/.test(l)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s/, '')); i++ }
      out.push(<ol key={`o${i}`} style={list}>{items.map((t, k) => <li key={k} style={li}>{inline(t)}</li>)}</ol>)
      continue
    }
    out.push(<p key={i} style={p}>{inline(l)}</p>)
    i++
  }
  return <>{out}</>
}
