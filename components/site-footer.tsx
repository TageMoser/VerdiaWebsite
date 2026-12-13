import { BrandMark } from '@/components/brand-mark'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3 text-white">
            <BrandMark className="h-6 w-auto" onDark />
            <span className="font-semibold">Verdan Medical</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6">
            Sensormatter for stol og seng som sparer personalet tid på forflytning og dokumentasjon. Utviklet i Norge.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Kontakt</p>
          <a href="mailto:hello@verdanmedical.com" className="mt-3 block hover:text-white">
            hello@verdanmedical.com
          </a>
          <p className="mt-6 font-semibold text-white">For brukere</p>
          <a href="/smartmat" className="mt-3 block hover:text-white">
            Last ned programvare og brukerveiledning
          </a>
        </div>
        <div className="text-sm leading-6">
          <p className="font-semibold text-white">Regulatorisk status</p>
          <p className="mt-3">
            Produktet er under utvikling. CE-merking som medisinsk utstyr etter EU MDR er under forberedelse. Løsningen stiller ikke diagnose og erstatter ikke faglig vurdering.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs lg:px-10">© {new Date().getFullYear()} Verdan Medical</p>
      </div>
    </footer>
  )
}
