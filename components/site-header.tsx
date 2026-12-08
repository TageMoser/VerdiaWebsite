import { BrandMark } from '@/components/brand-mark'

const nav = [
  ['Slik virker det', '#slik-virker-det'],
  ['Produktet', '#produkt'],
  ['Personvern', '#personvern'],
  ['Pilot', '#pilot'],
  ['Spørsmål', '#sporsmal'],
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-3" aria-label="Verdan Medical, til toppen">
          <BrandMark className="h-6 w-auto text-brand" />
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
        <a href="#kontakt" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong">
          Snakk med oss
        </a>
      </div>
    </header>
  )
}
