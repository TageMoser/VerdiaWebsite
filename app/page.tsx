import Image from 'next/image'
import { ArrowRight, Bell, Moon, Sparkles, ClipboardCheck, Feather, HardDrive, Layers, Lock, Network, Plug, ShieldCheck, Timer, Users } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SeatDemo } from '@/components/seat-demo'
import { StaffOverview } from '@/components/staff-overview'
import { Motion } from '@/components/motion'
import { HeroStage } from '@/components/hero-stage'

const steps = [
  {
    icon: Layers,
    title: 'Måle',
    text: 'Matten registrerer trykket i setet kontinuerlig, med 400 målepunkter. Personalet ser trykkbildet og tiden siden siste forflytning.',
  },
  {
    icon: Bell,
    title: 'Varsle',
    text: 'Matten minner personalet om forflytning etter planen sykepleieren har satt for hver bruker, gjennom pasientvarslingen dere allerede har.',
  },
  {
    icon: ClipboardCheck,
    title: 'Logge',
    text: 'Forflytninger registreres automatisk. Dokumentasjonen skal inn i systemene dere allerede bruker, ikke i et nytt system.',
  },
]

const layers = [
  ['Toppstoff', 'Pustende tekstil, RoHS'],
  ['Y-elektroder', '20 ledende baner'],
  ['Sensorfilm', '0,8–200 kPa'],
  ['X-elektroder', '400 målepunkter'],
  ['Bunnstoff', 'Limt eller sydd'],
]

const privacy = [
  {
    icon: HardDrive,
    title: 'Data blir på deres nettverk',
    text: 'I pilotoppsettet lagres målingene lokalt. Ingenting sendes til skytjenester.',
  },
  {
    icon: Lock,
    title: 'Minst mulig personopplysninger',
    text: 'Vi samler bare det som trengs for formålet, og går gjennom hvert datafelt sammen med dere.',
  },
  {
    icon: ShieldCheck,
    title: 'DPIA og databehandleravtale',
    text: 'Vi utarbeider vurdering av personvernkonsekvenser og databehandleravtale sammen med hver kommune, i dialog med IT-ansvarlig og personvernombud.',
  },
  {
    icon: Network,
    title: 'Tre oppkoblingsvalg',
    text: 'Kabel direkte til PC, trådløs tilkobling i rommet, eller én lokal hub for hele avdelingen.',
  },
]

const pilot = [
  ['Oppstartsdag', 'Montering, oppkobling, avtaler og gjennomgang av datasikkerhet sammen med dere.'],
  ['Rutinene først', 'De første ukene lærer vi avdelingens rutiner. Personalet jobber som før.'],
  ['Omtrent en time i uka', 'Kort oppfølging med fagsykepleier. Piloten skal ikke ta ekstra tid i daglig drift.'],
  ['Felles evaluering', 'Vi måler tidsbruk, dokumentasjon, varsler, komfort og personalets erfaringer sammen.'],
]

const faq = [
  [
    'Merker brukeren matten?',
    'Målet er at den ikke skal merkes. Matten er under 5 mm og legges oppå puten eller madrassen brukeren allerede har. Hvordan matten påvirker komfort og trykkavlastende puter, måler vi nå og følger opp systematisk i hver pilot.',
  ],
  [
    'Er dette medisinsk utstyr?',
    'Verdan Medical forbereder CE-merking etter EU MDR. Produktet er under utvikling og brukes foreløpig i pilotprosjekter. Løsningen stiller ikke diagnose, og den erstatter ikke faglig vurdering. Det er sykepleieren som setter forflytningsplanen, og personalet som bestemmer når brukeren skal flyttes.',
  ],
  [
    'Må vi ta i bruk et nytt system?',
    'Nei, målet er det motsatte. Varsler og logg skal inn i systemene dere har fra før, for eksempel pasientvarsling via velferdsteknologisk knutepunkt. Hvordan dette gjøres hos dere, avklarer vi i piloten.',
  ],
  [
    'Hvor lagres dataene?',
    'Lokalt på kommunens eget nettverk. I pilotoppsettet sendes ingenting til skyen. Vi går gjennom oppsettet med IT-ansvarlig og personvernombud før oppstart.',
  ],
  [
    'Fungerer den i både stol og seng?',
    'Matten er laget for standard rullestoler og komfortstoler. En egen versjon for seng er under utvikling, og begge vises i samme oversikt. Matten monteres på utstyret dere allerede har.',
  ],
  [
    'Bruker løsningen AI?',
    'Ja, til å rapportere fakta. Programvaren kjenner igjen stillingsendringer og forflytninger og oppsummerer vakten. Den beregner ikke risiko, stiller ikke diagnose og tar ingen beslutninger for personalet.',
  ],
]

function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i} className="word" style={{ '--i': start + i } as React.CSSProperties}>
          {w}
          {i < text.split(' ').length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  )
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p data-reveal className={`text-sm font-semibold uppercase tracking-[0.2em] ${light ? 'text-[oklch(0.78_0.09_170)]' : 'text-brand'}`}>{children}</p>
}

export default function Page() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Motion />
      <main>
        {/* Hero + how it works: one scroll scene. On desktop the demo on the right stays
            in view while the left column scrolls from the hero into the three steps. */}
        <section data-scene className="relative overflow-x-clip">
          <div className="sensor-grid-light pointer-events-none absolute inset-x-0 top-0 h-screen [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[100vh] hidden border-y border-black/5 bg-white lg:block" />
          <div className="relative mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-10">
            <div>
              <div className="pb-14 pt-16 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pb-0 lg:pt-16">
                <p className="intro text-sm font-semibold uppercase tracking-[0.2em] text-brand" style={{ '--d': '0ms' } as React.CSSProperties}>SmartMat · sensormatte for rullestol og seng</p>
                <h1 className="mt-5 max-w-2xl text-5xl font-serif font-normal leading-[1.04] tracking-tight text-balance md:text-6xl xl:text-7xl">
                  <Words text="Mindre tid på dokumentasjon." start={1} />{' '}
                  <span className="text-muted-foreground">
                    <Words text="Mer tid til brukerne." start={5} />
                  </span>
                </h1>
                <p className="intro mt-7 max-w-xl text-lg leading-8 text-muted-foreground" style={{ '--d': '650ms' } as React.CSSProperties}>
                  SmartMat er en trykksensor tynnere enn 5 mm som legges oppå puten i rullestolen eller madrassen i sengen. Den logger hver forflytning automatisk og viser tiden siden siste forflytning. Påminnelser følger planen sykepleieren har satt, og går gjennom pasientvarslingen dere allerede har.
                </p>
                <div className="intro mt-10 flex flex-wrap items-center gap-4" style={{ '--d': '800ms' } as React.CSSProperties}>
                  <a href="#kontakt" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-white transition hover:bg-brand-strong active:scale-[0.97]">
                    Bli med i en pilot <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                  <a href="#slik-virker-det" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 font-medium text-foreground ring-1 ring-black/10 transition hover:bg-background active:scale-[0.97]">
                    Slik virker det
                  </a>
                </div>
                <dl className="intro mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-black/10 pt-6" style={{ '--d': '950ms' } as React.CSSProperties}>
                  {[
                    ['< 5 mm', 'tynn matte'],
                    ['Stol og seng', 'én oversikt'],
                    ['Lokalt', 'ingen sky'],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd className="font-serif text-2xl tracking-tight">{v}</dd>
                      <dd className="text-sm text-muted-foreground">{l}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Phones and tablets: the demo sits between the hero and the steps */}
              <div className="intro intro-scale pb-16 lg:hidden" style={{ '--d': '400ms' } as React.CSSProperties}>
                <SeatDemo />
              </div>

              <div id="slik-virker-det" className="pb-20 lg:pb-[22vh] lg:pt-28">
                <Eyebrow>Slik virker det</Eyebrow>
                <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">Tre oppgaver, gjort i bakgrunnen</h2>
                <p data-reveal className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                  Matten støtter rutinene for forflytning. Personalet har ansvaret og følger planen sykepleieren har satt, matten gjør det lettere å holde oversikt og sparer tid på dokumentasjon.
                </p>
                <div className="mt-12 grid gap-6 lg:mt-0 lg:block">
                  {steps.map(({ icon: Icon, title, text }, i) => (
                    <article key={title} data-step={i} className="rounded-3xl bg-white p-8 ring-1 ring-black/5 lg:flex lg:min-h-[72vh] lg:flex-col lg:justify-center lg:rounded-none lg:bg-transparent lg:p-0 lg:ring-0">
                      <div className="flex items-center gap-4">
                        <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-strong">
                          <Icon className="size-6" />
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-muted-foreground">0{i + 1}</span>
                      </div>
                      <h3 className="mt-6 text-2xl font-medium tracking-tight lg:font-serif lg:text-6xl lg:font-normal">{title}</h3>
                      <p className="mt-3 max-w-md leading-7 text-muted-foreground lg:mt-5 lg:text-lg lg:leading-8">{text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-0 flex h-screen items-center pt-10">
                <div className="intro intro-scale w-full" style={{ '--d': '400ms' } as React.CSSProperties}>
                  <HeroStage>
                    <SeatDemo />
                  </HeroStage>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product */}
        <section id="produkt" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <Eyebrow>Produktet</Eyebrow>
              <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">En tekstilsensor i fem lag, i stolen og i sengen</h2>
              <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
                Matten legges oppå eksisterende rullestolpute, komfortstol eller madrass. Den er laget for å ikke merkes, og for å fungere sammen med trykkavlastende puter.
              </p>
              <ol data-stagger className="mt-10 divide-y divide-black/10 border-y border-black/10">
                {layers.map(([title, d], i) => (
                  <li key={title} className="flex items-baseline gap-5 py-4">
                    <span className="w-6 text-sm font-semibold tabular-nums text-brand">{i + 1}</span>
                    <span className="flex-1 font-semibold">{title}</span>
                    <span className="text-right text-sm text-muted-foreground">{d}</span>
                  </li>
                ))}
              </ol>
              <div data-stagger className="mt-8 flex flex-wrap gap-3 text-sm">
                {['Montert høyde under 5 mm', 'Rullestol, komfortstol og seng', 'Selvtest varsler ved sensorfeil'].map((t) => (
                  <span key={t} className="rounded-full bg-white px-4 py-2 font-medium ring-1 ring-black/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <Image data-reveal src="/images/layers-iso.png" alt="Eksplodert visning av sensormattens fem lag ved siden av en rullestol" width={1650} height={1123} className="float-slow h-auto w-full" />
          </div>
        </section>

        {/* AI that reports facts */}
        <section id="ai" className="border-y border-black/5 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[1fr_1fr] lg:px-10">
            <div>
              <Eyebrow>AI som rapporterer fakta</Eyebrow>
              <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">Programvaren gjør registreringen, personalet tar beslutningene</h2>
              <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
                Algoritmer kjenner automatisk igjen stillingsendringer og forflytninger fra trykkbildet, og lager en kort oppsummering av vakten. Løsningen beregner ikke risiko og stiller ingen diagnose.
              </p>
            </div>
            <div data-reveal className="rounded-[2rem] bg-background p-7 ring-1 ring-black/5">
              <div className="flex items-center gap-3">
                <Sparkles className="size-5 text-brand" />
                <p className="font-semibold">Vaktoppsummering, natt</p>
              </div>
              <ul data-stagger className="mt-5 flex flex-col gap-3 text-sm leading-6">
                {[
                  ['Rom 14', '3 forflytninger registrert. Lengste tid i samme stilling: 2 t 10 min.'],
                  ['Rom 09', 'Endret stilling selv 4 ganger mellom 23:00 og 05:00.'],
                  ['Rom 22', 'Ingen bruker i sengen mellom 02:40 og 03:05.'],
                ].map(([r, t]) => (
                  <li key={r} className="lift flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/5">
                    <span className="w-16 shrink-0 font-semibold">{r}</span>
                    <span className="text-muted-foreground">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-[11px] text-muted-foreground">Illustrasjon med simulerte data</p>
            </div>
          </div>
        </section>

        {/* Time saved */}
        <section id="tid" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-2xl">
            <Eyebrow>Hva dere sparer</Eyebrow>
            <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">Bygget for å gi personalet tid tilbake</h2>
            <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
              Snuskjema på papir, runder for å sjekke og varsler fra enda et system tar tid. Matten tar seg av registreringen, så personalet kan bruke tiden på brukerne. Hvor mye tid det sparer, måler vi i pilotene.
            </p>
          </div>
          <div data-stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              [ClipboardCheck, 'Dokumentasjon uten ekstra klikk', 'Hver forflytning registreres automatisk med tidspunkt. Ingen snuskjema å fylle ut i etterkant.'],
              [Moon, 'Bedre grunnlag om natten', 'Med sengeversjonen ser nattevakten om brukeren har endret stilling på egen hånd siden forrige runde. Personalet vurderer selv om det trengs en ny forflytning.'],
              [Bell, 'Ett system å følge med på', 'Påminnelser kommer i pasientvarslingen dere allerede bruker, ikke i en ny app.'],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Bell
              return (
                <article key={t as string} className="lift rounded-3xl bg-white p-8 ring-1 ring-black/5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-strong">
                    <I className="size-6" />
                  </span>
                  <h3 className="mt-8 text-xl font-medium tracking-tight">{t as string}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{d as string}</p>
                </article>
              )
            })}
          </div>
        </section>

        {/* Staff overview */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[1.15fr_1fr] lg:px-10">
            <div data-reveal className="order-2 lg:order-1">
              <StaffOverview />
            </div>
            <div className="order-1 lg:order-2">
              <Eyebrow>For personalet</Eyebrow>
              <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">Én oversikt over hvem som snart skal flyttes</h2>
              <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
                Se trykkfordeling og tid i samme stilling for alle brukerne på avdelingen samtidig. Sykepleieren setter forflytningsplanen for hver bruker.
              </p>
              <ul data-stagger className="mt-8 flex flex-col gap-5">
                {[
                  [Timer, 'Tid og stilling i sanntid', 'Hvor lenge hver bruker har sittet, og i hvilken stilling.'],
                  [Bell, 'Påminnelse etter planen', 'På skjerm eller telefon, eller gjennom pasientvarslingen dere har.'],
                  [ClipboardCheck, 'Logg uten ekstra klikk', 'Hver forflytning registreres med tidspunkt, med sporbarhet på endringer.'],
                ].map(([Icon, t, d]) => {
                  const I = Icon as typeof Timer
                  return (
                    <li key={t as string} className="flex gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                        <I className="size-5" />
                      </span>
                      <span>
                        <span className="block font-semibold">{t as string}</span>
                        <span className="text-muted-foreground">{d as string}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section id="personvern" className="relative overflow-hidden bg-ink text-white">
          <div className="sensor-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
              <div>
                <Eyebrow light>Personvern og datasikkerhet</Eyebrow>
                <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">Dataene forlater ikke deres nettverk</h2>
                <p data-reveal className="mt-5 text-lg leading-8 text-white/70">
                  Vi vet at en ny løsning i helsetjenesten må godkjennes av IT-ansvarlig og personvernombud før den tas i bruk. Derfor er personvern en del av designet, ikke et tillegg.
                </p>
              </div>
              <div data-stagger className="grid gap-5 sm:grid-cols-2">
                {privacy.map(({ icon: Icon, title, text }) => (
                  <article key={title} className="lift rounded-3xl bg-white/[0.04] p-7 ring-1 ring-white/10">
                    <Icon className="size-6 text-[oklch(0.78_0.09_170)]" />
                    <h3 className="mt-5 text-lg font-medium">{title}</h3>
                    <p className="mt-2 leading-7 text-white/65">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integration + comfort */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div data-stagger className="grid gap-6 md:grid-cols-2">
            <article className="lift rounded-[2rem] bg-white p-9 ring-1 ring-black/5 md:p-12">
              <Plug className="size-7 text-brand" />
              <h2 data-reveal className="mt-6 text-2xl font-serif font-normal tracking-tight md:text-3xl">Varsler gjennom alarmsystemet dere har</h2>
              <p data-reveal className="mt-4 leading-7 text-muted-foreground">
                Påminnelser sendes gjennom pasientvarslingen avdelingen allerede bruker, for eksempel via velferdsteknologisk knutepunkt (VKP), så personalet slipper en ny app å følge med på. Loggen skal inn i journalsystemet der kommunen åpner for det.
              </p>
            </article>
            <article className="lift rounded-[2rem] bg-white p-9 ring-1 ring-black/5 md:p-12">
              <Feather className="size-7 text-brand" />
              <h2 data-reveal className="mt-6 text-2xl font-serif font-normal tracking-tight md:text-3xl">Laget for å ikke merkes</h2>
              <p data-reveal className="mt-4 leading-7 text-muted-foreground">
                Under 5 mm og med pustende toppstoff. Hvordan matten påvirker komfort og trykkavlastende puter, måler vi systematisk i pilotene.
              </p>
            </article>
          </div>
        </section>

        {/* Pilot */}
        <section id="pilot" className="border-y border-black/5 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <Eyebrow>Pilot</Eyebrow>
                <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">Liten innsats for avdelingen</h2>
                <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
                  Vi starter med noen få brukere som sitter mange timer i rullestol eller komfortstol. Fagsykepleier og pleiere er med fra første dag.
                </p>
                <p className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                  <Users className="size-5 text-brand" /> I dialog med kommuner og sykehus i Midt-Norge og Innlandet
                </p>
              </div>
              <ol data-stagger className="relative grid gap-4">
                {pilot.map(([t, d], i) => (
                  <li key={t} className="lift flex gap-6 rounded-3xl bg-background p-6 ring-1 ring-black/5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-white">{i + 1}</span>
                    <div>
                      <h3 className="font-medium">{t}</h3>
                      <p className="mt-1 leading-7 text-muted-foreground">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="sporsmal" className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
          <div className="text-center">
            <Eyebrow>Spørsmål</Eyebrow>
            <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight md:text-5xl">Det vi ofte blir spurt om</h2>
          </div>
          <div data-stagger className="mt-12 divide-y divide-black/10 border-y border-black/10">
            {faq.map(([q, a]) => (
              <details key={q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full ring-1 ring-black/10 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="kontakt" className="px-6 pb-24 lg:px-10">
          <div data-reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-brand px-8 py-16 text-white md:px-16 md:py-20">
            <div className="sensor-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_right,black,transparent_70%)]" />
            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 data-reveal className="text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">Vil dere teste det på egen avdeling?</h2>
                <p data-reveal className="mt-4 text-lg text-white/80">Ta kontakt, så sender vi konseptet og setter opp et møte med dere, IT-ansvarlig og personvernombud.</p>
              </div>
              <div className="flex flex-col gap-3">
                <a href="mailto:hello@verdanmedical.com?subject=Pilot%20med%20Verdan%20Medical" className="group inline-flex active:scale-[0.97] items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-brand-strong transition hover:bg-white/90">
                  Bli med i en pilot <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a href="mailto:hello@verdanmedical.com" className="text-center text-sm text-white/80 underline underline-offset-4 hover:text-white">
                  hello@verdanmedical.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
