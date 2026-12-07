// Static, illustrative mock of the staff overview. Simulated data.

const rows = [
  { room: 'Rom 14', chair: 'Stol A', min: 131, posture: 'Lent mot venstre' },
  { room: 'Rom 09', chair: 'Stol B', min: 102, posture: 'Sentrert' },
  { room: 'Rom 22', chair: 'Stol A', min: 38, posture: 'Sentrert' },
  { room: 'Rom 03', chair: 'Stol C', min: 12, posture: 'Lent mot høyre' },
  { room: 'Rom 07', chair: 'Stol B', min: null, posture: null },
]

const INTERVAL = 120

function fmt(min: number) {
  const h = Math.floor(min / 60)
  const m = min % 60
  return h ? `${h} t ${String(m).padStart(2, '0')} min` : `${m} min`
}

function state(min: number | null) {
  if (min === null) return { label: 'Ingen bruker', pill: 'bg-black/5 text-muted-foreground', bar: 'bg-black/10' }
  if (min >= INTERVAL) return { label: 'Tid for forflytning', pill: 'bg-[#FBE9E5] text-[#B4412F]', bar: 'bg-[#D64E3F]' }
  if (min >= INTERVAL * 0.75) return { label: 'Nærmer seg', pill: 'bg-[#FDF3DC] text-[#93650F]', bar: 'bg-[#E7BB52]' }
  return { label: 'Innenfor', pill: 'bg-brand-soft text-brand-strong', bar: 'bg-brand' }
}

export function StaffOverview() {
  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-[0_30px_80px_-30px_rgb(20_40_50/0.3)] ring-1 ring-black/5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Avdeling 2</p>
          <p className="mt-1 font-semibold">Oversikt for personalet</p>
        </div>
        <p className="text-xs text-muted-foreground">Sortert etter tid siden forflytning</p>
      </div>
      <ul className="divide-y divide-border">
        {rows.map((r) => {
          const s = state(r.min)
          return (
            <li key={r.room} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[7rem_1fr_9rem_10rem]">
              <div>
                <p className="font-semibold">{r.room}</p>
                <p className="text-xs text-muted-foreground">{r.chair}</p>
              </div>
              <div className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
                <div className="h-1.5 overflow-hidden rounded-full bg-black/5">
                  <div className={`h-full rounded-full ${s.bar}`} style={{ width: r.min === null ? '0%' : `${Math.min(100, (r.min / INTERVAL) * 100)}%` }} />
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">{r.posture ?? '—'}</p>
              </div>
              <p className="hidden text-right text-sm font-semibold tabular-nums sm:block">{r.min === null ? '—' : fmt(r.min)}</p>
              <span className={`justify-self-end rounded-full px-3 py-1 text-xs font-semibold ${s.pill}`}>{s.label}</span>
            </li>
          )
        })}
      </ul>
      <p className="pt-2 text-center text-[11px] text-muted-foreground">Illustrasjon med simulerte data · Plan satt av sykepleier: hver 2. time</p>
    </div>
  )
}
