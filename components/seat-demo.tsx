'use client'

import { useEffect, useRef, useState } from 'react'

// Illustrative, simulated seat-pressure demo. No real user data.
// A 20 x 20 grid matches the mat's 400 measuring points.

const COLS = 20
const ROWS = 20
const INTERVAL_MIN = 120 // example repositioning interval, set by staff
const MIN_PER_TICK = 2 // simulated minutes per real tick
const TICK_MS = 900

type Spot = { x: number; y: number; v: number; r: number }

// Seen from above, front of the seat at the top.
const POSTURES: { label: string; spots: Spot[] }[] = [
  {
    label: 'Sentrert',
    spots: [
      { x: 0.34, y: 0.66, v: 0.95, r: 0.085 },
      { x: 0.66, y: 0.66, v: 0.95, r: 0.085 },
      { x: 0.3, y: 0.36, v: 0.55, r: 0.11 },
      { x: 0.7, y: 0.36, v: 0.55, r: 0.11 },
      { x: 0.5, y: 0.82, v: 0.35, r: 0.085 },
    ],
  },
  {
    label: 'Lent mot venstre',
    spots: [
      { x: 0.3, y: 0.66, v: 1.05, r: 0.085 },
      { x: 0.62, y: 0.68, v: 0.6, r: 0.075 },
      { x: 0.26, y: 0.38, v: 0.62, r: 0.11 },
      { x: 0.66, y: 0.38, v: 0.4, r: 0.11 },
    ],
  },
  {
    label: 'Lent mot høyre',
    spots: [
      { x: 0.7, y: 0.66, v: 1.05, r: 0.085 },
      { x: 0.38, y: 0.68, v: 0.6, r: 0.075 },
      { x: 0.74, y: 0.38, v: 0.62, r: 0.11 },
      { x: 0.34, y: 0.38, v: 0.4, r: 0.11 },
    ],
  },
  {
    label: 'Fremoverlent',
    spots: [
      { x: 0.36, y: 0.5, v: 0.85, r: 0.085 },
      { x: 0.64, y: 0.5, v: 0.85, r: 0.085 },
      { x: 0.3, y: 0.26, v: 0.7, r: 0.11 },
      { x: 0.7, y: 0.26, v: 0.7, r: 0.11 },
    ],
  },
]

const RAMP: [number, [number, number, number]][] = [
  [0.0, [233, 238, 236]],
  [0.18, [200, 230, 216]],
  [0.4, [96, 186, 148]],
  [0.62, [231, 187, 82]],
  [0.8, [229, 138, 58]],
  [1.0, [214, 78, 63]],
]

function color(v: number) {
  const t = Math.max(0, Math.min(1, v))
  for (let i = 0; i < RAMP.length - 1; i++) {
    const [s0, c0] = RAMP[i]
    const [s1, c1] = RAMP[i + 1]
    if (t <= s1) {
      const f = (t - s0) / (s1 - s0)
      return `rgb(${c0.map((c, k) => Math.round(c + (c1[k] - c) * f)).join(' ')})`
    }
  }
  return 'rgb(214 78 63)'
}

function field(spots: Spot[], px: number, py: number) {
  let v = 0
  for (const s of spots) {
    const d2 = (px - s.x) ** 2 + (py - s.y) ** 2
    v += s.v * Math.exp(-d2 / (2 * s.r * s.r))
  }
  return Math.min(1, v)
}

function fmtDuration(min: number) {
  const h = Math.floor(min / 60)
  const m = min % 60
  return h > 0 ? `${h} t ${String(m).padStart(2, '0')} min` : `${m} min`
}

function fmtClock(min: number) {
  const h = Math.floor(min / 60) % 24
  const m = min % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

// `compact` keeps the two-column layout on phones so the whole card fits in a pinned scroll scene.
export function SeatDemo({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [clock, setClock] = useState(8 * 60 + 40) // simulated time of day, minutes
  const [since, setSince] = useState(96) // minutes since last repositioning
  const [posture, setPosture] = useState(0)
  const [alertTicks, setAlertTicks] = useState(0)
  const [log, setLog] = useState<{ time: string; text: string }[]>([
    { time: '07:04', text: 'Forflytning registrert' },
    { time: '05:12', text: 'Forflytning registrert' },
  ])
  const fromRef = useRef(POSTURES[0].spots)
  const blendRef = useRef(1)

  // Simulation clock
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => {
      setClock((c) => c + MIN_PER_TICK)
      setSince((s) => s + MIN_PER_TICK)
    }, TICK_MS)
    return () => clearInterval(id)
  }, [])

  // After the interval is exceeded for a few ticks, simulate a repositioning
  const overdue = since >= INTERVAL_MIN
  useEffect(() => {
    if (!overdue) return
    if (alertTicks < 4) {
      const t = setTimeout(() => setAlertTicks((a) => a + 1), TICK_MS)
      return () => clearTimeout(t)
    }
    fromRef.current = POSTURES[posture].spots
    blendRef.current = 0
    const next = (posture + 1 + Math.floor(Math.random() * (POSTURES.length - 1))) % POSTURES.length
    setPosture(next)
    setSince(0)
    setAlertTicks(0)
    setLog((l) => [{ time: fmtClock(clock), text: 'Forflytning registrert' }, ...l].slice(0, 3))
  }, [overdue, alertTicks, posture, clock])

  // Draw the pressure map, easing between postures
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0
    let t0 = performance.now()
    const draw = (now: number) => {
      const dpr = window.devicePixelRatio || 1
      const size = canvas.clientWidth
      if (canvas.width !== size * dpr) {
        canvas.width = size * dpr
        canvas.height = size * dpr
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      blendRef.current = Math.min(1, blendRef.current + (now - t0) / 900)
      t0 = now
      const b = blendRef.current
      const ease = b < 0.5 ? 2 * b * b : 1 - (-2 * b + 2) ** 2 / 2
      const to = POSTURES[posture].spots
      const from = fromRef.current
      const gap = size * 0.012
      const cell = (size - gap * (COLS + 1)) / COLS
      const wobble = Math.sin(now / 1400) * 0.015
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const px = (c + 0.5) / COLS
          const py = (r + 0.5) / ROWS
          const v = field(from, px, py) * (1 - ease) + field(to, px, py) * ease + wobble
          ctx.fillStyle = color(v)
          const x = gap + c * (cell + gap)
          const y = gap + r * (cell + gap)
          ctx.beginPath()
          ctx.roundRect(x, y, cell, cell, cell * 0.28)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [posture])

  const pct = Math.min(100, (since / INTERVAL_MIN) * 100)
  const status = overdue
    ? { text: 'Tid for forflytning', cls: 'bg-[#FBE9E5] text-[#B4412F]', bar: 'bg-[#D64E3F]' }
    : since >= INTERVAL_MIN * 0.75
      ? { text: 'Nærmer seg planlagt tid', cls: 'bg-[#FDF3DC] text-[#93650F]', bar: 'bg-[#E7BB52]' }
      : { text: 'Innenfor planen', cls: 'bg-brand-soft text-brand-strong', bar: 'bg-brand' }

  return (
    <div className={`relative rounded-[2rem] bg-white shadow-[0_30px_80px_-30px_rgb(20_40_50/0.35)] ring-1 ring-black/5 sm:p-6 ${compact ? 'p-4' : 'p-5'}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Rom 22 · Stol A</p>
          <p className="mt-1 font-semibold">Trykkbilde i setet</p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="pulse-dot size-2 rounded-full bg-brand" />
          {fmtClock(clock)}
        </span>
      </div>

      <div className={compact ? 'mt-4 grid grid-cols-[1fr_0.95fr] gap-3 sm:mt-5 sm:grid-cols-[1fr_0.9fr] sm:gap-5' : 'mt-5 grid gap-5 sm:grid-cols-[1fr_0.9fr]'}>
        <div>
          <div className="relative mt-5">
            <canvas ref={canvasRef} data-focus="0" className="aspect-square w-full rounded-2xl bg-background" aria-label={`Simulert trykkbilde, stilling: ${POSTURES[posture].label}`} role="img" />
            <span className="absolute left-1/2 -top-5 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/40">Front</span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
            <span>Lavt</span>
            <span className="h-1.5 flex-1 rounded-full bg-[linear-gradient(90deg,#C8E6D8,#60BA94,#E7BB52,#E58A3A,#D64E3F)]" />
            <span>Høyt</span>
          </div>
        </div>

        <div className={`flex flex-col ${compact ? 'gap-2 sm:gap-3' : 'gap-3'}`}>
          <div className={`rounded-2xl bg-background ${compact ? 'p-3 sm:p-4' : 'p-4'}`}>
            <p className="text-xs text-muted-foreground">Tid siden forflytning</p>
            <p className={`mt-1 font-semibold tabular-nums tracking-tight ${compact ? 'text-xl sm:text-3xl' : 'text-3xl'}`}>{fmtDuration(since)}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/5">
              <div className={`h-full rounded-full transition-all duration-700 ${status.bar}`} style={{ width: `${pct}%` }} />
            </div>
            <p className={`mt-2 text-[11px] text-muted-foreground ${compact ? 'hidden sm:block' : ''}`}>Plan satt av sykepleier: hver 2. time</p>
          </div>
          <div data-focus="1" className={`rounded-2xl font-semibold transition-colors ${compact ? 'px-3 py-2.5 text-xs sm:px-4 sm:py-3 sm:text-sm' : 'px-4 py-3 text-sm'} ${status.cls}`}>{status.text}</div>
          <div className={`rounded-2xl bg-background p-4 ${compact ? 'hidden sm:block' : ''}`}>
            <p className="text-xs text-muted-foreground">Stilling nå</p>
            <p className="mt-1 font-semibold">{POSTURES[posture].label}</p>
          </div>
          <div data-focus="2" className={`rounded-2xl border border-dashed border-border ${compact ? 'p-3 sm:p-4' : 'p-4'}`}>
            <p className="text-xs text-muted-foreground">Logg (automatisk)</p>
            <ul className={`mt-2 flex flex-col gap-1.5 ${compact ? 'text-xs sm:text-sm' : 'text-sm'}`}>
              {log.map((e, i) => (
                <li key={`${e.time}-${i}`} className={`justify-between gap-3 ${compact && i > 1 ? 'hidden sm:flex' : 'flex'}`}>
                  <span className="tabular-nums text-muted-foreground">{e.time}</span>
                  {compact ? (
                    <>
                      <span className="sm:hidden">{e.text.split(' ')[0]}</span>
                      <span className="hidden sm:inline">{e.text}</span>
                    </>
                  ) : (
                    <span>{e.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-[11px] text-muted-foreground">Illustrasjon med simulerte data</p>
    </div>
  )
}
