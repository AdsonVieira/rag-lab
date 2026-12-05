import { FlaskConical } from 'lucide-react'
import type { ReactNode } from 'react'
import { ContextPanelSection } from './ConceptSection'

export function PracticalExampleSection({ children }: { children: ReactNode }) {
  return (
    <ContextPanelSection icon={<FlaskConical size={15} className="text-accent-green" />} title="Exemplo prático">
      {children}
    </ContextPanelSection>
  )
}
