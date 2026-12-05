import { AnimatePresence, motion } from 'framer-motion'
import { useContextPanel } from '../../shared/context/ContextPanelContext'
import { ConceptSection } from './ConceptSection'
import { WhatIsHappeningSection } from './WhatIsHappeningSection'
import { WhyThisStepSection } from './WhyThisStepSection'
import { PracticalExampleSection } from './PracticalExampleSection'
import { RelatedCodeSection } from './RelatedCodeSection'
import { ContextPanelToggle } from './ContextPanelToggle'

export function ContextPanel() {
  const { isOpen, content } = useContextPanel()

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          key="context-panel"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 360, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="h-full shrink-0 overflow-hidden border-l border-border-subtle bg-bg-surface/60"
        >
          <div className="h-full w-[360px] overflow-y-auto px-5 py-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-text-muted">Painel de contexto</p>
              <ContextPanelToggle />
            </div>

            {content ? (
              <div className="space-y-6">
                <ConceptSection>{content.concept}</ConceptSection>
                <WhatIsHappeningSection>{content.whatIsHappening}</WhatIsHappeningSection>
                <WhyThisStepSection>{content.whyThisStep}</WhyThisStepSection>
                <PracticalExampleSection>{content.practicalExample}</PracticalExampleSection>
                {content.relatedCode && (
                  <RelatedCodeSection language={content.relatedCode.language} code={content.relatedCode.code} />
                )}
              </div>
            ) : (
              <p className="text-sm text-text-muted">Selecione um elemento na área principal para ver detalhes aqui.</p>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
