import { BrandMark } from '@/components/brand-mark'

const nav = [
  ['Slik virker det', '#slik-virker-det'],
  ['Tid spart', '#tid'],
  ['Produktet', '#produkt'],
  ['Personvern', '#personvern'],
  ['Pilot', '#pilot'],
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-2xl border border-[#E0E5E1]/70 bg-white/90 px-5 py-2.5 shadow-[0_4px_20px_rgba(32,55,46,0.04)] backdrop-blur-xl lg:px-6">
        <a href="#top" className="flex items-center gap-3" aria-label="Verdan Medical, til toppen">
          <BrandMark className="h-6 w-auto" />
          <span className="text-lg font-semibold tracking-tight">
            Verdan<span className="text-muted-foreground"> Medical</span>
          </span>
        </a>
        <nav aria-label="Hovedmeny" className="hidden items-center gap-8 text-sm font-medium text-muted-foreground lg:flex">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
        <a href="#kontakt" className="rounded-xl bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-strong">
          Snakk med oss
        </a>
      </div>
    </header>
  )
}
