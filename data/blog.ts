import type { BlogPost } from './blog-types'
import { post as grihaPravesh } from './blog-posts/griha-pravesh'
import { post as satyanarayan } from './blog-posts/satyanarayan'
import { post as homaVsPuja } from './blog-posts/homa-vs-puja'
import { post as ganapatiHoma } from './blog-posts/maha-ganapati-homa'
import { post as navagraha } from './blog-posts/navagraha'
import { post as samskaras } from './blog-posts/sixteen-samskaras'

export type { BlogPost }

export const POSTS: BlogPost[] = [grihaPravesh, satyanarayan, homaVsPuja, ganapatiHoma, navagraha, samskaras]

export const getPost = (slug: string) => POSTS.find(p => p.slug === slug)

/** Rough reading time from the body text. */
export function readMinutes(p: BlogPost) {
  const words = p.body.join(' ').split(/\s+/).length
  return Math.max(3, Math.round(words / 200))
}
