'use client'

import { useEffect, useRef, useState } from 'react'
import { Bell, ClipboardCheck, Layers, Sparkles } from 'lucide-react'

// Scroll scene for the hero visual (desktop). The demo card stays in view while
// the page scrolls from the hero into "Slik virker det":
// 1. Leaving the hero, the coloured panels behind the card slide apart at
//    different speeds and fade, and the card settles slightly smaller.
// 2. Each step on the left (Måle, Varsle, Logge) lights up its part of the card
//    with a ring and a label, and the step text itself fades in and out.
// Values are eased toward the scroll position every frame so it stays smooth.
//
// `narrow` is the phone / tablet / half-screen version (below 1024 px). There the
// card is pinned under the header inside a tall [data-track], the three step texts
// ([data-mstep]) cross-fade beneath it as the track scrolls past, and the card is
// scaled down if needed so card and text always fit the screen together.

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const ease = (t: number) => t * t * (3 - 2 * t)

// One highlight per step. Rings are measured from the [data-focus] elements inside the demo.
const focus = [
  { icon: Layers, title: '400 målepunkter', text: 'Trykkbildet i setet', label: 'left-2 lg:left-[-3.5rem]', from: [-60, 0] },
  { icon: Bell, title: 'Påminnelse', text: 'Etter planen sykepleieren har satt', label: 'right-2 lg:right-[-3rem]', from: [60, 0] },
  { icon: ClipboardCheck, title: 'Forflytning logget', text: 'Automatisk, med tidspunkt', label: 'right-[-2.5rem]', from: [0, 60] },
] as const

export function HeroStage({ children, narrow = false }: { children: React.ReactNode; narrow?: boolean }) {
  const [writing, setWriting] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])
  const ringRefs = useRef<(HTMLDivElement | null)[]>([])
  const labelRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const stage = stageRef.current
    const card = cardRef.current
    const scene = stage?.closest('[data-scene]') as HTMLElement | null
    if (!stage || !card || !scene) return
    const track = stage.closest('[data-track]') as HTMLElement | null
    const pin = stage.closest('[data-pin]') as HTMLElement | null
    const fit = stage.closest('[data-fit]') as HTMLElement | null
    const texts = track?.querySelector<HTMLElement>('[data-msteps]') ?? null
    if (narrow && (!track || !pin || !fit)) return
    const stepEls = Array.from(narrow ? track!.querySelectorAll<HTMLElement>('[data-mstep]') : scene.querySelectorAll<HTMLElement>('[data-step]'))
    const wide = window.matchMedia('(min-width: 1024px)')

    // targets and eased values: [hero progress, step 0, step 1, step 2]
    const target = [0, 0, 0, 0]
    const cur = [0, 0, 0, 0]
    let raf = 0
    let writing = false

    // Place each ring on its [data-focus] element, and its label just below it.
    const layout = () => {
      if (narrow) {
        // shrink the card so it and the tallest step text fit under the header together
        const textH = Math.max(...stepEls.map((el) => el.offsetHeight), 0)
        const pinTop = parseFloat(getComputedStyle(pin!).top) || 0
        const avail = window.innerHeight - pinTop - textH - 60
        if (texts) texts.style.height = `${textH}px`
        const k = clamp(avail / stage.offsetHeight, 0.5, 1)
        stage.style.transformOrigin = 'top center'
        stage.style.transform = `scale(${k})`
        fit!.style.height = `${stage.offsetHeight * k}px`
      }
      const cr = card.getBoundingClientRect()
      const s = cr.width / card.offsetWidth || 1
      focus.forEach((_, i) => {
        const el = card.querySelector<HTMLElement>(`[data-focus="${i}"]`)
        const ring = ringRefs.current[i]
        const label = labelRefs.current[i]
        if (!el || !ring) return
        const r = el.getBoundingClientRect()
        const pad = 6
        const top = (r.top - cr.top) / s - pad
        const height = r.height / s + pad * 2
        ring.style.left = `${(r.left - cr.left) / s - pad}px`
        ring.style.top = `${top}px`
        ring.style.width = `${r.width / s + pad * 2}px`
        ring.style.height = `${height}px`
        if (label && i < 2) label.style.top = `${top + height + 12}px`
        // on narrow screens the summary sits just above the log box it is written from
        if (label && i === 2 && narrow) label.style.bottom = `${card.offsetHeight - top + 10}px`
      })
    }

    const measure = () => {
      const vh = window.innerHeight
      if (narrow) {
        const tr = track!.getBoundingClientRect()
        const pinTop = parseFloat(getComputedStyle(pin!).top) || 0
        // panels slide apart while the card travels up to where it pins
        target[0] = clamp(1 - (tr.top - pinTop) / (vh * 0.5))
        // then the pinned stretch is split between the steps, with extra room for the last
        const s = clamp((pinTop - tr.top) / Math.max(1, tr.height - pin!.offsetHeight)) * 3.5
        stepEls.forEach((_, i) => {
          let t = 1 - clamp((Math.abs(s - (i + 0.5)) - 0.38) / 0.14)
          if (i === 0 && s < 0.5) t = clamp((target[0] - 0.55) / 0.45)
          if (i === stepEls.length - 1 && s > i + 0.5) t = 1
          target[i + 1] = t
        })
        return
      }
      target[0] = clamp(-scene.getBoundingClientRect().top / (vh * 0.85))
      stepEls.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        const d = Math.abs(r.top + r.height / 2 - vh / 2)
        // a step is fully lit near the middle of the viewport and fades over about its own height
        target[i + 1] = 1 - clamp((d - r.height * 0.2) / (r.height * 0.6))
        // the last step stays lit once it has passed the middle, so its summary can finish typing
        if (i === stepEls.length - 1 && r.top + r.height / 2 < vh / 2) target[i + 1] = 1
      })
    }

    // Panels behind the card: [x, y] travel in px and rotation as the hero scrolls away.
    const panelMove = [
      [-90, 260, -8],
      [120, -300, 10],
      [60, 340, 6],
    ]

    const apply = () => {
      const p = ease(cur[0])
      const m = narrow ? 0.5 : 1
      card.style.transform = `translate3d(0, ${lerp(0, -10, p) * m}px, 0) scale(${lerp(1, narrow ? 0.96 : 0.9, p)})`
      panelRefs.current.forEach((el, i) => {
        if (!el) return
        const [x, y, r] = panelMove[i]
        el.style.transform = `translate3d(${x * p * m}px, ${y * p * m}px, 0) rotate(${r * p}deg) scale(${lerp(1, 0.8, p)})`
        el.style.opacity = String(1 - clamp((cur[0] - 0.35) / 0.55))
      })
      focus.forEach((f, i) => {
        const k = ease(cur[i + 1])
        const ring = ringRefs.current[i]
        const label = labelRefs.current[i]
        if (ring) {
          ring.style.opacity = String(k)
          ring.style.transform = `scale(${lerp(1.12, 1, k)})`
        }
        if (label) {
          label.style.opacity = String(k)
          label.style.transform = `translate3d(${lerp(f.from[0] * m, 0, k)}px, ${lerp(f.from[1] * m, 0, k)}px, 0) scale(${lerp(0.9, 1, k)})`
        }
        if (i === 2) {
          if (cur[3] > 0.6 && !writing) setWriting((writing = true))
          else if (cur[3] < 0.12 && writing) setWriting((writing = false))
        }
        const step = stepEls[i]
        if (step) {
          step.style.opacity = String(narrow ? k : lerp(0.22, 1, k))
          step.style.transform = `translate3d(0, ${lerp(narrow ? 18 : 24, 0, k)}px, 0)`
        }
      })
    }

    const reset = () => {
      stepEls.forEach((el) => {
        el.style.opacity = ''
        el.style.transform = ''
      })
    }

    const tick = () => {
      let moving = false
      for (let i = 0; i < cur.length; i++) {
        cur[i] += (target[i] - cur[i]) * 0.11
        if (Math.abs(target[i] - cur[i]) < 0.0008) cur[i] = target[i]
        else moving = true
      }
      apply()
      raf = moving ? requestAnimationFrame(tick) : 0
    }
    const kick = () => {
      if (wide.matches === narrow) {
        if (!narrow) reset()
        return
      }
      measure()
      layout()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    kick()
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      reset()
    }
  }, [narrow])

  // Photos from care settings behind the card (Unsplash License, served from Unsplash's image CDN),
  // each under a tint from the site palette so they sit in the same colour family.
  const photo = (id: string) => `url(https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70)`
  const panels = [
    { cls: 'left-[-7%] top-[14%] h-[78%] w-[46%] bg-brand', img: photo('1765896387387-0538bc9f997e'), tint: 'rgb(62 157 98 / 0.22)' },
    { cls: 'right-[-9%] top-[-9%] h-[84%] w-[62%] bg-ink', img: photo('1762955911431-4c44c7c3f408'), tint: 'rgb(31 58 46 / 0.35)' },
    { cls: 'right-[-5%] bottom-[-12%] h-[40%] w-[58%] bg-brand-soft', img: photo('1773227054058-afd18b554e8f'), tint: 'rgb(224 238 229 / 0.2)' },
  ]

  return (
    <div ref={stageRef} className="relative">
      {panels.map(({ cls, img, tint }, i) => (
        <div
          key={i}
          ref={(el) => {
            panelRefs.current[i] = el
          }}
          aria-hidden="true"
          style={{ backgroundImage: `linear-gradient(${tint}, ${tint}), ${img}` }}
          className={`pointer-events-none absolute rounded-[1.75rem] bg-cover bg-center will-change-transform ${cls}`}
        />
      ))}
      <div ref={cardRef} className="relative origin-center will-change-transform">
        {children}
        {focus.map((f, i) => (
          <div
            key={f.title}
            ref={(el) => {
              ringRefs.current[i] = el
            }}
            aria-hidden="true"
            className={`pointer-events-none absolute rounded-2xl opacity-0 shadow-[0_0_0_3px_var(--brand),0_0_0_10px_rgb(62_157_98/0.18)] will-change-transform`}
          />
        ))}
        {focus.map(({ icon: Icon, title, text, label }, i) =>
          i === 2 ? (
            <div
              key={title}
              ref={(el) => {
                labelRefs.current[i] = el
              }}
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 rounded-2xl bg-white opacity-0 ${narrow ? 'inset-x-2 p-4' : 'bottom-[-2.5rem] left-[-3.5rem] w-[21rem] p-5'} shadow-[0_24px_60px_-18px_rgb(32_55_46/0.45)] ring-1 ring-black/5 will-change-transform`}
            >
              <ShiftSummary active={writing} compact={narrow} />
            </div>
          ) : (
          <div
            key={title}
            ref={(el) => {
              labelRefs.current[i] = el
            }}
            aria-hidden="true"
            className={`pointer-events-none absolute z-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 opacity-0 shadow-[0_20px_50px_-18px_rgb(32_55_46/0.4)] ring-1 ring-black/5 will-change-transform ${label}`}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand-strong">
              <Icon className="size-[18px]" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-5">{title}</span>
              <span className="block text-xs text-muted-foreground">{text}</span>
            </span>
          </div>
          ),
        )}
      </div>
    </div>
  )
}

// The write-up the software produces from the automatic log, typed out while the
// "Logge" step is in view. Simulated data, like the demo it sits on.
const SUMMARY = [
  '4 forflytninger registrert: 05:12, 07:04, 09:10 og 11:15.',
  'Lengste tid i samme stilling: 2 t 05 min.',
  'Påminnelse sendt 1 gang, etter planen.',
]
const SUMMARY_TEXT = SUMMARY.join('\n')

function ShiftSummary({ active, compact = false }: { active: boolean; compact?: boolean }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) {
      setN(0)
      return
    }
    const id = window.setInterval(() => {
      setN((v) => {
        if (v >= SUMMARY_TEXT.length) {
          window.clearInterval(id)
          return v
        }
        return v + 1
      })
    }, 28)
    return () => window.clearInterval(id)
  }, [active])
  const done = n >= SUMMARY_TEXT.length
  return (
    <>
      <div className="flex items-center gap-2">
        <Sparkles className="size-4 text-brand" />
        <span className="text-sm font-semibold">Vaktoppsummering</span>
        <span className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">Skrevet av AI</span>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">{done ? 'AI har oppsummert vakten fra loggen' : 'AI skriver fra loggen …'}</p>
      <p className={`whitespace-pre-line ${compact ? 'mt-2 min-h-[5rem] text-[13px] leading-5 sm:min-h-[3.75rem]' : 'mt-3 min-h-[7.5rem] text-sm leading-6'}`}>
        {SUMMARY_TEXT.slice(0, n)}
        {!done && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] animate-pulse bg-brand" />}
      </p>
      <p className="mt-2 text-[10px] text-muted-foreground">Illustrasjon med simulerte data</p>
    </>
  )
}
