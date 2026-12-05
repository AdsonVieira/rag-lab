import type { ReactNode } from 'react'

type BadgeTone = 'blue' | 'violet' | 'green' | 'red' | 'amber' | 'neutral'

const toneClasses: Record<BadgeTone, string> = {
  blue: 'bg-accent-blue/15 text-accent-blue border-accent-blue/30',
  violet: 'bg-accent-violet/15 text-accent-violet border-accent-violet/30',
  green: 'bg-accent-green/15 text-accent-green border-accent-green/30',
  red: 'bg-accent-red/15 text-accent-red border-accent-red/30',
  amber: 'bg-accent-amber/15 text-accent-amber border-accent-amber/30',
  neutral: 'bg-bg-overlay text-text-secondary border-border-subtle',
}

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide ${toneClasses[tone]}`}
    >
      {children}
    </span>
  )
}
