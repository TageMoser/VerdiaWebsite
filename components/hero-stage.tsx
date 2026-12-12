'use client'

import { useEffect, useRef } from 'react'
import { Bell, ClipboardCheck, Activity } from 'lucide-react'

// Scroll-linked hero visual: while the hero is pinned, scrolling down from the
// top tilts the demo card upright, brings it forward and flies in three
// callouts one after another. Progress is eased toward the scroll position
// every frame, so the motion stays smooth even with a jumpy wheel.
// Callouts are illustrative, like the simulated demo they sit on.

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
// progress within a window [start, end] of the overall progress
const seg = (p: number, start: number, end: number) => clamp((p - start) / (end - start))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

const callouts = [
  { icon: Activity, title: 'Stilling registrert', text: 'Sentrert · Rom 22', pos: 'left-[-2.5rem] top-[18%]', from: [-80, 0], win: [0.25, 0.5] },
  { icon: Bell, title: 'Påminnelse', text: 'Sendt via pasientvarslingen', pos: 'right-[-2rem] top-[42%]', from: [80, 0], win: [0.42, 0.67] },
  { icon: ClipboardCheck, title: 'Forflytning logget', text: 'Automatisk, med tidspunkt', pos: 'left-[8%] bottom-[-1.75rem]', from: [0, 70], win: [0.58, 0.83] },
] as const

export function HeroStage({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const stage = stageRef.current
    const card = cardRef.current
    if (!stage || !card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wide = window.matchMedia('(min-width: 1024px)')
    const section = stage.closest('[data-hero-pin]') as HTMLElement | null

    let target = 0
    let current = 0
    let raf = 0

    const measure = () => {
      if (!section || !wide.matches) {
        target = 1
        return
      }
      const rect = section.getBoundingClientRect()
      const travel = section.offsetHeight - window.innerHeight
      target = travel > 0 ? clamp(-rect.top / travel) : 1
    }

    const apply = (p: number) => {
      const t = easeOut(seg(p, 0, 0.55))
      card.style.transform = `perspective(1600px) translate3d(0, ${lerp(70, 0, t)}px, 0) rotateX(${lerp(22, 0, t)}deg) rotateY(${lerp(-18, 0, t)}deg) rotateZ(${lerp(3, 0, t)}deg) scale(${lerp(0.84, 1, t)})`
      card.style.boxShadow = `0 ${lerp(60, 30, t)}px ${lerp(120, 80, t)}px -30px rgb(20 40 50 / ${lerp(0.18, 0.35, t)})`
      callouts.forEach((c, i) => {
        const el = calloutRefs.current[i]
        if (!el) return
        const k = easeOut(seg(p, c.win[0], c.win[1]))
        el.style.opacity = String(k)
        el.style.transform = `translate3d(${lerp(c.from[0], 0, k)}px, ${lerp(c.from[1], 0, k)}px, 0) scale(${lerp(0.85, 1, k)})`
        el.style.filter = `blur(${lerp(10, 0, k)}px)`
      })
    }

    const tick = () => {
      current += (target - current) * 0.12
      if (Math.abs(target - current) < 0.0005) current = target
      apply(current)
      raf = current === target ? 0 : requestAnimationFrame(tick)
    }
    const kick = () => {
      measure()
      if (reduce.matches) {
        current = target = 1
        apply(1)
        return
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }

    kick()
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
    }
  }, [])

  return (
    <div ref={stageRef} className="relative">
      <div ref={cardRef} className="relative origin-center rounded-[2rem] will-change-transform [transform-style:preserve-3d]">
        {children}
      </div>
      {callouts.map(({ icon: Icon, title, text, pos }, i) => (
        <div
          key={title}
          ref={(el) => {
            calloutRefs.current[i] = el
          }}
          aria-hidden="true"
          className={`pointer-events-none absolute z-10 hidden items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 opacity-0 shadow-[0_20px_50px_-20px_rgb(32_55_46/0.35)] ring-1 ring-black/5 backdrop-blur will-change-transform lg:flex ${pos}`}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand-strong">
            <Icon className="size-4.5" />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-5">{title}</span>
            <span className="block text-xs text-muted-foreground">{text}</span>
          </span>
        </div>
      ))}
    </div>
  )
}
