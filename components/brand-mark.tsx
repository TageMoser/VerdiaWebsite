// Verdan Medical logo mark, matching the official logo files:
// green pulse line (#5E9C84) ending in a dot that is navy (#0E1A2B) on light
// backgrounds and white on dark backgrounds.
export function BrandMark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="-280 -140 520 290" fill="none" aria-hidden="true" className={className}>
      <polyline points="-258.72,0 -163.68,0 -102.96,126.72 -44.88,-118.8 15.84,-15.84 76.56,-118.8 116.16,0 172.12,0" stroke="#5E9C84" strokeWidth="38" strokeLinecap="butt" strokeLinejoin="round" />
      <circle cx="-258.72" cy="0" r="19" fill="#5E9C84" />
      <path d="M170.12,-19 L179.55,-19 A28,28 0 0 0 172.12,0 A28,28 0 0 0 179.55,19 L170.12,19 Z" fill="#5E9C84" />
      <circle cx="200.12" cy="0" r="19" fill={onDark ? '#FFFFFF' : '#0E1A2B'} />
    </svg>
  )
}
