import { BrandMark } from '@/components/brand-mark'
import { dicts, href, type Lang } from '@/lib/i18n'

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = dicts[lang].footer
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3 text-white">
            <BrandMark className="h-6 w-auto" onDark />
            <span className="font-semibold">Verdan Medical</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6">{t.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">{t.contact}</p>
          <a href="mailto:hello@verdanmedical.com" className="mt-3 block hover:text-white">
            hello@verdanmedical.com
          </a>
          <p className="mt-6 font-semibold text-white">{t.forUsers}</p>
          <a href={href(lang, '/smartmat')} className="mt-3 block hover:text-white">
            {t.downloadLink}
          </a>
        </div>
        <div className="text-sm leading-6">
          <p className="font-semibold text-white">{t.regTitle}</p>
          <p className="mt-3">{t.reg}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs lg:px-10">© {new Date().getFullYear()} Verdan Medical</p>
      </div>
    </footer>
  )
}
