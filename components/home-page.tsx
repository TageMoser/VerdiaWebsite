import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, Bell, Moon, Sparkles, ClipboardCheck, HardDrive, Layers, Lock, Network, ShieldCheck, Users } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SeatDemo } from '@/components/seat-demo'
import { Motion } from '@/components/motion'
import { HeroStage } from '@/components/hero-stage'
import { alternates, dicts, type Lang } from '@/lib/i18n'

// The landing page, rendered at / (Norwegian) and /en (English). All text is in lib/i18n.

const stepIcons = [Layers, Bell, ClipboardCheck]
const timeIcons = [ClipboardCheck, Moon, Bell]
const privacyIcons = [HardDrive, Lock, ShieldCheck, Network]

export function homeMetadata(lang: Lang): Metadata {
  const { meta, ogLocale } = dicts[lang]
  return {
    title: meta.title,
    description: meta.description,
    alternates: alternates(lang, '/'),
    openGraph: { title: meta.title, description: meta.description, siteName: 'Verdan Medical', images: ['/images/wheelchair-hero.png'], locale: ogLocale, type: 'website' },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: ['/images/wheelchair-hero.png'] },
  }
}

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

export function HomePage({ lang }: { lang: Lang }) {
  const t = dicts[lang]
  const steps = t.how.steps.map((st, i) => ({ ...st, icon: stepIcons[i] }))
  const privacy = t.privacy.items.map((it, i) => ({ ...it, icon: privacyIcons[i] }))
  const firstWords = t.hero.title1.split(' ').length
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteHeader lang={lang} />
      <Motion />
      <main>
        {/* Hero + how it works: one scroll scene. On desktop the demo on the right stays
            in view while the left column scrolls from the hero into the three steps. */}
        <section data-scene className="relative overflow-x-clip [--hero-h:min(calc(100vh-5rem),44rem)]">
          <div className="sensor-grid-light pointer-events-none absolute inset-x-0 top-0 h-screen lg:h-[var(--hero-h)] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[var(--hero-h)] hidden border-y border-black/5 bg-white lg:block" />
          <div className="relative mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-10">
            <div>
              <div className="pb-12 pt-8 lg:h-[var(--hero-h)] lg:pb-0 lg:pt-12">
                <p className="intro text-sm font-semibold uppercase tracking-[0.2em] text-brand" style={{ '--d': '0ms' } as React.CSSProperties}>{t.hero.eyebrow}</p>
                <h1 className="mt-5 max-w-2xl text-[2.35rem] sm:text-5xl font-serif font-normal leading-[1.04] tracking-tight text-balance md:text-6xl xl:text-7xl">
                  <Words text={t.hero.title1} start={1} />{' '}
                  <span className="block sm:inline">
                    <Words text={t.hero.title2} start={1 + firstWords} />
                  </span>
                </h1>
                <div className="hidden lg:block">
                <p className="intro mt-7 max-w-xl text-lg leading-8 text-muted-foreground" style={{ '--d': '650ms' } as React.CSSProperties}>
                  {t.hero.lead}
                </p>
                <div className="intro mt-10 flex flex-wrap items-center gap-4" style={{ '--d': '800ms' } as React.CSSProperties}>
                  <a href="#kontakt" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-white transition hover:bg-brand-strong active:scale-[0.97]">
                    {t.hero.ctaPilot} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                  <a href="#slik-virker-det" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 font-medium text-foreground ring-1 ring-black/10 transition hover:bg-background active:scale-[0.97]">
                    {t.hero.ctaHow}
                  </a>
                </div>
                <dl className="intro mt-12 grid max-w-lg grid-cols-3 gap-3 border-t sm:gap-6 border-black/10 pt-6" style={{ '--d': '950ms' } as React.CSSProperties}>
                  {t.hero.facts.map(([v, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd className="whitespace-nowrap font-serif text-lg tracking-tight sm:text-2xl">{v}</dd>
                      <dd className="text-sm text-muted-foreground">{l}</dd>
                    </div>
                  ))}
                </dl>
                </div>
              </div>

              <div id="slik-virker-det" className="scroll-mt-20 pb-6 lg:pb-[42vh] lg:pt-24">
                {/* Phones, tablets and half-screen windows: the demo pins under the header
                    and the three steps cross-fade beneath it while this track scrolls past. */}
                <div data-track className="relative lg:hidden">
                  <div data-pin className="sticky top-[4.5rem] flex flex-col items-center pt-5">
                    <div data-fit className="w-full max-w-xl">
                      <HeroStage lang={lang} narrow>
                        <SeatDemo lang={lang} compact />
                      </HeroStage>
                    </div>
                    <div data-msteps className="relative mt-6 min-h-36 w-full max-w-xl">
                      {steps.map(({ title, text }, i) => (
                        <article key={title} data-mstep={i} className={`absolute inset-x-0 top-0 will-change-transform ${i ? 'opacity-0' : ''}`}>
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                            {t.how.eyebrow} <span className="ml-1 tabular-nums text-muted-foreground">0{i + 1}</span>
                          </p>
                          <h3 className="mt-2 font-serif text-4xl font-normal tracking-tight">{title}</h3>
                          <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                  {/* scroll room while the card is pinned */}
                  <div aria-hidden="true" className="h-[150vh] sm:h-[190vh]" />
                </div>
                {/* Narrow screens: the hero paragraph, buttons and key facts come after the demo,
                    so the visual follows straight after the headline. */}
                <div className="pb-10 pt-6 lg:hidden">
                <p data-reveal className="max-w-xl text-lg leading-8 text-muted-foreground">
                  {t.hero.lead}
                </p>
                <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
                  <a href="#kontakt" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-white transition hover:bg-brand-strong active:scale-[0.97]">
                    {t.hero.ctaPilot} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                  <a href="#slik-virker-det" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 font-medium text-foreground ring-1 ring-black/10 transition hover:bg-background active:scale-[0.97]">
                    {t.hero.ctaHow}
                  </a>
                </div>
                <dl data-reveal className="mt-12 grid max-w-lg grid-cols-3 gap-3 border-t sm:gap-6 border-black/10 pt-6">
                  {t.hero.facts.map(([v, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd className="whitespace-nowrap font-serif text-lg tracking-tight sm:text-2xl">{v}</dd>
                      <dd className="text-sm text-muted-foreground">{l}</dd>
                    </div>
                  ))}
                </dl>
                </div>
                <div className="hidden lg:block">
                <Eyebrow>{t.how.eyebrow}</Eyebrow>
                <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">{t.how.title}</h2>
                <p data-reveal className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                  {t.how.lead}
                </p>
                <div className="mt-12 grid gap-6 lg:mt-10 lg:block">
                  {steps.map(({ icon: Icon, title, text }, i) => (
                    <article key={title} data-step={i} className="rounded-3xl bg-white p-8 ring-1 ring-black/5 lg:rounded-none lg:py-10 lg:bg-transparent lg:p-0 lg:ring-0">
                      <div className="flex items-center gap-4">
                        <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-strong">
                          <Icon className="size-6" />
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-muted-foreground">0{i + 1}</span>
                      </div>
                      <h3 className="mt-6 text-2xl font-medium tracking-tight lg:font-serif lg:text-5xl lg:font-normal">{title}</h3>
                      <p className="mt-3 max-w-md leading-7 text-muted-foreground lg:mt-3 lg:text-lg lg:leading-8">{text}</p>
                    </article>
                  ))}
                </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-24 pb-16 pt-14">
                <div className="intro intro-scale w-full" style={{ '--d': '400ms' } as React.CSSProperties}>
                  <HeroStage lang={lang}>
                    <SeatDemo lang={lang} />
                  </HeroStage>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product */}
        <section id="produkt" className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div>
              <Eyebrow>{t.product.eyebrow}</Eyebrow>
              <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">{t.product.title}</h2>
              <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
                {t.product.lead}
              </p>
              <ol data-stagger className="mt-10 hidden divide-y divide-black/10 border-y border-black/10 sm:block">
                {t.product.layers.map(([title, d], i) => (
                  <li key={title} className="flex items-baseline gap-5 py-4">
                    <span className="w-6 text-sm font-semibold tabular-nums text-brand">{i + 1}</span>
                    <span className="flex-1 font-semibold">{title}</span>
                    <span className="text-right text-sm text-muted-foreground">{d}</span>
                  </li>
                ))}
              </ol>
              <div data-stagger className="mt-6 flex flex-wrap gap-2 text-sm sm:mt-8 sm:gap-3">
                {t.product.chips.map((t) => (
                  <span key={t} className="rounded-full bg-white px-4 py-2 font-medium ring-1 ring-black/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <Image data-reveal src="/images/layers-iso.png" alt={t.product.imageAlt} width={1650} height={1123} className="float-slow h-auto w-full" />
          </div>
        </section>

        {/* AI that reports facts */}
        <section id="ai" className="border-y border-black/5 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:px-10 lg:py-24">
            <div>
              <Eyebrow>{t.ai.eyebrow}</Eyebrow>
              <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">{t.ai.title}</h2>
              <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
                {t.ai.lead}
              </p>
            </div>
            <div data-reveal className="rounded-[2rem] bg-background p-5 ring-1 ring-black/5 sm:p-7">
              <div className="flex items-center gap-2 sm:gap-3">
                <Sparkles className="size-5 shrink-0 text-brand" />
                <p className="font-semibold">{t.ai.cardTitle}</p>
                <span className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">{t.ai.badge}</span>
              </div>
              <ul data-stagger className="mt-5 flex flex-col gap-3 text-sm leading-6">
                {t.ai.rows.map(([r, t]) => (
                  <li key={r} className="lift flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/5">
                    <span className="w-16 shrink-0 font-semibold">{r}</span>
                    <span className="text-muted-foreground">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-[11px] text-muted-foreground">{t.simulated}</p>
            </div>
          </div>
        </section>

        {/* Time saved */}
        <section id="tid" className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <Eyebrow>{t.time.eyebrow}</Eyebrow>
            <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">{t.time.title}</h2>
            <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
              {t.time.lead}
            </p>
          </div>
          <div data-stagger className="mt-8 flex snap-x snap-mandatory scroll-pl-6 gap-4 overflow-x-auto -mx-6 px-6 pt-1 pb-14 -mb-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:mb-0 md:mt-14 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:p-0">
            {t.time.cards.map(([title, d], i) => {
              const I = timeIcons[i]
              return (
                <article key={title} className="lift w-[80%] shrink-0 snap-start rounded-3xl bg-white p-6 ring-1 ring-black/5 md:w-auto md:p-8">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-strong">
                    <I className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-medium tracking-tight md:mt-8">{title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{d}</p>
                </article>
              )
            })}
          </div>
        </section>

        {/* Privacy */}
        <section id="personvern" className="relative overflow-hidden bg-ink text-white">
          <div className="sensor-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
              <div>
                <Eyebrow light>{t.privacy.eyebrow}</Eyebrow>
                <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">{t.privacy.title}</h2>
                <p data-reveal className="mt-5 text-lg leading-8 text-white/70">
                  {t.privacy.lead}
                </p>
              </div>
              <div data-stagger className="flex snap-x snap-mandatory scroll-pl-6 gap-4 overflow-x-auto -mx-6 px-6 pt-1 pb-14 -mb-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mb-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0">
                {privacy.map(({ icon: Icon, title, text }) => (
                  <article key={title} className="lift w-[80%] shrink-0 snap-start rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 sm:w-auto sm:p-7">
                    <Icon className="size-6 text-[oklch(0.78_0.09_170)]" />
                    <h3 className="mt-5 text-lg font-medium">{title}</h3>
                    <p className="mt-2 leading-7 text-white/65">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pilot */}
        <section id="pilot" className="border-y border-black/5 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
              <div>
                <Eyebrow>{t.pilot.eyebrow}</Eyebrow>
                <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">{t.pilot.title}</h2>
                <p data-reveal className="mt-5 text-lg leading-8 text-muted-foreground">
                  {t.pilot.lead}
                </p>
                <p className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                  <Users className="size-5 text-brand" /> {t.pilot.dialog}
                </p>
              </div>
              <ol data-stagger className="relative flex snap-x snap-mandatory scroll-pl-6 gap-4 overflow-x-auto -mx-6 px-6 pt-1 pb-14 -mb-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mb-0 sm:grid sm:gap-4 sm:overflow-visible sm:p-0">
                {t.pilot.steps.map(([t, d], i) => (
                  <li key={t} className="lift flex w-[80%] shrink-0 snap-start gap-4 rounded-3xl bg-background p-5 ring-1 ring-black/5 sm:w-auto sm:gap-6 sm:p-6">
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
        <section id="sporsmal" className="mx-auto max-w-4xl px-6 py-12 lg:px-10 lg:py-20">
          <div className="text-center">
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <h2 data-reveal className="mt-4 text-3xl font-serif font-normal tracking-tight md:text-5xl">{t.faq.title}</h2>
          </div>
          <div data-stagger className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {t.faq.items.map(([q, a]) => (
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
                <h2 data-reveal className="text-3xl font-serif font-normal tracking-tight text-balance md:text-5xl">{t.contact.title}</h2>
                <p data-reveal className="mt-4 text-lg text-white/80">{t.contact.lead}</p>
              </div>
              <div className="flex flex-col gap-3">
                <a href={`mailto:hello@verdanmedical.com?subject=${encodeURIComponent(t.contact.mailSubject)}`} className="group inline-flex active:scale-[0.97] items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-brand-strong transition hover:bg-white/90">
                  {t.hero.ctaPilot} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a href="mailto:hello@verdanmedical.com" className="text-center text-sm text-white/80 underline underline-offset-4 hover:text-white">
                  hello@verdanmedical.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  )
}
