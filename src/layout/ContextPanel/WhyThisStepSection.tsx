import { HelpCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { ContextPanelSection } from './ConceptSection'

export function WhyThisStepSection({ children }: { children: ReactNode }) {
  return (
    <ContextPanelSection icon={<HelpCircle size={15} className="text-accent-violet" />} title="Por que essa etapa existe">
      {children}
    </ContextPanelSection>
  )
}
