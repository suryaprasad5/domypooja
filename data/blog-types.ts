import type { Q } from '@/data/quotes'

export interface BlogPost {
  slug: string
  title: string
  category: string
  emoji: string
  bg: string
  date: string
  excerpt: string
  quote: keyof typeof Q
  /** service ids from data/services.ts shown as "related poojas" under the article */
  relatedServices: string[]
  /** Body mini-format: '## Heading', '- bullet', '1. numbered', '> note', anything else = paragraph. **bold** and *italic* work inline. */
  body: string[]
  references: { label: string; url: string }[]
}
