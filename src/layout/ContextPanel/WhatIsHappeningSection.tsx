import { Activity } from 'lucide-react'
import type { ReactNode } from 'react'
import { ContextPanelSection } from './ConceptSection'

export function WhatIsHappeningSection({ children }: { children: ReactNode }) {
  return (
    <ContextPanelSection icon={<Activity size={15} className="text-accent-blue" />} title="O que está acontecendo">
      {children}
    </ContextPanelSection>
  )
}
