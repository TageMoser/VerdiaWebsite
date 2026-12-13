import { BrandMark } from '@/components/brand-mark'
import { dicts, href, type Lang } from '@/lib/i18n'

// `path` is the current page without the language prefix ('/' or '/smartmat'),
// so the NO | EN switch can link to the same page in the other language.
export function SiteHeader({ lang, path = '/' }: { lang: Lang; path?: string }) {
  const t = dicts[lang].header
  const home = href(lang, '/')
  const other: Lang = lang === 'nb' ? 'en' : 'nb'
  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl sm:gap-6 border border-[#E0E5E1]/70 bg-white/90 px-3.5 py-2.5 sm:px-5 shadow-[0_4px_20px_rgba(32,55,46,0.04)] backdrop-blur-xl lg:px-6">
        <a href={`${home}#top`} className="flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3" aria-label={t.toTop}>
          <BrandMark className="h-6 w-auto" />
          <span className="text-base font-semibold tracking-tight sm:text-lg">
            Verdan<span className="hidden text-muted-foreground min-[375px]:inline"> Medical</span>
          </span>
        </a>
        <nav aria-label={t.menu} className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
          {t.nav.map(([label, hash]) => (
            <a key={hash} href={`${home}${hash}`} className="transition hover:text-foreground">
              {label}
            </a>
          ))}
          <a href={href(lang, '/smartmat')} className="transition hover:text-foreground">
            {t.download}
          </a>
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a href={href(other, path)} hrefLang={other} lang={other} title={t.switchTo} aria-label={t.switchTo} className="rounded-lg px-1.5 py-1.5 text-xs font-semibold text-muted-foreground ring-1 ring-black/10 transition hover:text-foreground sm:hidden">
            {other === 'nb' ? 'NO' : 'EN'}
          </a>
          <div role="group" aria-label={t.switchLabel} className="hidden sm:flex items-center rounded-xl bg-background p-0.5 text-xs font-semibold ring-1 ring-black/5">
            {(['nb', 'en'] as const).map((l) =>
              l === lang ? (
                <span key={l} aria-current="true" className="rounded-[0.6rem] bg-white px-2 py-1.5 text-foreground shadow-sm ring-1 ring-black/5">
                  {l === 'nb' ? 'NO' : 'EN'}
                </span>
              ) : (
                <a key={l} href={href(other, path)} hrefLang={other} lang={other} title={t.switchTo} className="rounded-[0.6rem] px-2 py-1.5 text-muted-foreground transition hover:text-foreground">
                  {l === 'nb' ? 'NO' : 'EN'}
                </a>
              ),
            )}
          </div>
          <a href={`${home}#kontakt`} className="whitespace-nowrap rounded-xl bg-ink px-3.5 py-2 text-sm sm:px-4 font-medium text-white transition hover:bg-brand-strong">
            {t.cta}
          </a>
        </div>
      </div>
    </header>
  )
}
