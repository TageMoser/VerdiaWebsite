import type { Metadata } from 'next'
import { ArrowDownToLine, FileText, Mail, MonitorDown, ShieldAlert, Usb } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

// Builds of the Windows app are published as GitHub Releases in a public repo that holds
// only releases (no source). The page asks GitHub for the newest one every 10 minutes,
// so a new version shows up here without touching the website.
const RELEASES_REPO = 'Verdanmedical/smartmat-releases'
const RELEASES_URL = `https://github.com/${RELEASES_REPO}/releases`

export const revalidate = 600

const title = 'Last ned SmartMat | Verdan Medical'
const description = 'Last ned SmartMat-programvaren for Windows og brukerveiledningen på norsk og engelsk.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/smartmat' },
  openGraph: { title, description, url: '/smartmat', siteName: 'Verdan Medical', images: ['/images/wheelchair-hero.png'], locale: 'nb_NO', type: 'website' },
}

type Release = { version: string; date: string; url: string; sizeMb: string; pageUrl: string }

async function latestRelease(): Promise<Release | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${RELEASES_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate },
    })
    if (!res.ok) return null
    const data = await res.json()
    const assets: { name: string; browser_download_url: string; size: number }[] = data.assets ?? []
    const asset = assets.find((a) => a.name.toLowerCase().endsWith('.zip')) ?? assets.find((a) => a.name.toLowerCase().endsWith('.exe'))
    if (!asset) return null
    return {
      version: data.tag_name,
      date: new Intl.DateTimeFormat('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(data.published_at)),
      url: asset.browser_download_url,
      sizeMb: (asset.size / 1024 / 1024).toFixed(0),
      pageUrl: data.html_url,
    }
  } catch {
    return null
  }
}

const steps = [
  ['Pakk ut', 'Høyreklikk zip-filen, velg «Pakk ut alle», og legg mappen SmartMat på skrivebordet.'],
  ['Start', 'Åpne mappen og dobbeltklikk SmartMat.exe. Programmet trenger ingen installasjon.'],
  ['Hvis Windows advarer', 'Står det «Windows beskyttet PC-en», klikk Mer info og så Kjør likevel. Programmet er ennå ikke kodesignert.'],
  ['Koble til', 'Plugg inn matten, klikk Connect, og trykk Tare mens matten er tom.'],
]

const guides = [
  { label: 'Brukerveiledning', lang: 'Norsk', href: '/smartmat/SmartMat-brukerveiledning.pdf' },
  { label: 'User guide', lang: 'English', href: '/smartmat/SmartMat-user-guide-EN.pdf' },
]

export default async function SmartMatDownloadPage() {
  const release = await latestRelease()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="px-6 pb-24 pt-12 lg:px-10 lg:pt-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">SmartMat · programvare</p>
          <h1 className="mt-5 max-w-3xl font-serif text-[2.35rem] font-normal leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
            Last ned SmartMat
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Programmet for Windows som viser trykkbildet fra matten, og brukerveiledningen på norsk og engelsk.{' '}
            <span lang="en">English user guide below.</span>
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            {/* Download card */}
            <section aria-labelledby="dl" className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white md:p-10">
              <div className="sensor-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
              <div className="relative">
                <MonitorDown className="size-8 text-[oklch(0.78_0.09_170)]" aria-hidden />
                <h2 id="dl" className="mt-5 text-2xl font-semibold tracking-tight">SmartMat for Windows</h2>
                {release ? (
                  <>
                    <p className="mt-2 text-white/70">
                      Versjon {release.version} · {release.date} · {release.sizeMb} MB
                    </p>
                    <a href={release.url} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink transition hover:bg-white/90 active:scale-[0.97]">
                      <ArrowDownToLine className="size-5" aria-hidden /> Last ned (.zip)
                    </a>
                    <p className="mt-5 text-sm text-white/60">
                      Ingen installasjon.{' '}
                      <a href={RELEASES_URL} className="underline underline-offset-4 hover:text-white">
                        Tidligere versjoner
                      </a>
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-3 max-w-md leading-7 text-white/80">
                      Nedlastingen er ikke lagt ut ennå. Fikk dere matten i en pilotkasse, ligger programmet på USB-pinnen i esken.
                    </p>
                    <p className="mt-6 flex items-center gap-2 text-sm text-white/70">
                      <Usb className="size-4" aria-hidden /> Kopier mappen SmartMat fra USB-pinnen til skrivebordet.
                    </p>
                    <a href="mailto:hello@verdanmedical.com?subject=SmartMat%20programvare" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink transition hover:bg-white/90 active:scale-[0.97]">
                      <Mail className="size-5" aria-hidden /> Be om programmet
                    </a>
                  </>
                )}
              </div>
            </section>

            {/* Guides */}
            <section aria-labelledby="guides" className="rounded-[2rem] bg-white p-8 ring-1 ring-black/5 md:p-10">
              <FileText className="size-8 text-brand" aria-hidden />
              <h2 id="guides" className="mt-5 text-2xl font-semibold tracking-tight">Brukerveiledning</h2>
              <ul className="mt-6 divide-y divide-black/5">
                {guides.map((g) => (
                  <li key={g.href}>
                    <a href={g.href} lang={g.lang === 'English' ? 'en' : undefined} className="group flex items-center justify-between gap-4 py-4 font-medium transition hover:text-brand-strong">
                      <span>
                        {g.label} <span className="text-muted-foreground">· {g.lang} · PDF</span>
                      </span>
                      <ArrowDownToLine className="size-4 shrink-0 text-muted-foreground transition group-hover:text-brand-strong" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Steps */}
          <section aria-labelledby="steps" className="mt-16">
            <h2 id="steps" className="font-serif text-3xl font-normal tracking-tight md:text-4xl">Slik kommer du i gang</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([t, text], i) => (
                <li key={t} className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
                  <span className="grid size-9 place-items-center rounded-full bg-brand-soft font-semibold text-brand-strong">{i + 1}</span>
                  <p className="mt-4 font-semibold">{t}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-3xl text-sm leading-6 text-muted-foreground">
              Dukker ikke matten opp i listen etter et minutt? Windows henter vanligvis USB-driveren (CH340) selv. Gjør den ikke det, ta kontakt så hjelper vi dere.
            </p>
          </section>

          {/* Status + contact */}
          <section className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <ShieldAlert className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
              <p className="text-sm leading-6 text-muted-foreground">
                <span className="font-semibold text-foreground">Pilotversjon.</span> Ikke CE-merket som medisinsk utstyr. CE-merking etter EU MDR er under forberedelse. Stiller ikke diagnose og erstatter ikke faglig vurdering.
              </p>
            </div>
            <div className="flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <Mail className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
              <p className="text-sm leading-6 text-muted-foreground">
                <span className="font-semibold text-foreground">Spørsmål eller problemer?</span> Skriv til{' '}
                <a href="mailto:hello@verdanmedical.com?subject=SmartMat" className="font-medium text-foreground underline underline-offset-4">
                  hello@verdanmedical.com
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
