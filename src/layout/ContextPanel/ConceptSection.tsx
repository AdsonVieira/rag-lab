import { Lightbulb } from 'lucide-react'
import type { ReactNode } from 'react'

export function ContextPanelSection({
  icon,
  title,
  children,
}: {
  icon: ReactNode
  title: string
  children: ReactNode
}) {
  return (
    <section className="space-y-2">
      <div className="flex items-center gap-2 text-text-primary">
        {icon}
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>
      <div className="text-[13px] leading-relaxed text-text-secondary">{children}</div>
    </section>
  )
}

export function ConceptSection({ children }: { children: ReactNode }) {
  return (
    <ContextPanelSection icon={<Lightbulb size={15} className="text-accent-amber" />} title="O conceito">
      {children}
    </ContextPanelSection>
  )
}
