import { nb, type Dict } from './nb'
import { en } from './en'

export type Lang = 'nb' | 'en'
export type { Dict }

export const dicts: Record<Lang, Dict> = { nb, en }

/** Path for a page in the given language: href('en', '/smartmat') -> '/en/smartmat'. */
export function href(lang: Lang, path = '/') {
  if (lang === 'nb') return path
  return path === '/' ? '/en' : `/en${path}`
}

/** hreflang alternates for a page path, for <link rel="alternate">. */
export function alternates(lang: Lang, path = '/') {
  return {
    canonical: href(lang, path),
    languages: { nb: href('nb', path), en: href('en', path), 'x-default': href('nb', path) },
  }
}
