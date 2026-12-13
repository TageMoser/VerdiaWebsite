import { BrandMark } from '@/components/brand-mark'

const nav = [
  ['Slik virker det', '/#slik-virker-det'],
  ['Produktet', '/#produkt'],
  ['Tid spart', '/#tid'],
  ['Personvern', '/#personvern'],
  ['Pilot', '/#pilot'],
  ['Last ned', '/smartmat'],
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl sm:gap-6 border border-[#E0E5E1]/70 bg-white/90 px-3.5 py-2.5 sm:px-5 shadow-[0_4px_20px_rgba(32,55,46,0.04)] backdrop-blur-xl lg:px-6">
        <a href="/#top" className="flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3" aria-label="Verdan Medical, til toppen">
          <BrandMark className="h-6 w-auto" />
          <span className="text-base font-semibold tracking-tight sm:text-lg">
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
        <a href="/#kontakt" className="shrink-0 whitespace-nowrap rounded-xl bg-ink px-3.5 py-2 text-sm sm:px-4 font-medium text-white transition hover:bg-brand-strong">
          Snakk med oss
        </a>
      </div>
    </header>
  )
}
