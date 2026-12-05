import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { PipelineStepDef } from '../../types/pipeline'
import { Button } from '../../shared/components/Button'
import { Badge } from '../../shared/components/Badge'
import { CodeBlock } from '../../shared/components/CodeBlock'

interface Props {
  step: PipelineStepDef | null
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
  hasPrevious: boolean
  hasNext: boolean
}

export function StepDetailDrawer({ step, onClose, onPrevious, onNext, hasPrevious, hasNext }: Props) {
  return (
    <AnimatePresence>
      {step && (
        <motion.div
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="absolute right-0 top-0 h-full w-[420px] overflow-y-auto border-l border-border-subtle bg-bg-surface px-6 py-6 shadow-2xl"
        >
          <div className="mb-4 flex items-start justify-between">
            <div>
              <Badge tone="blue">Etapa {step.order + 1}</Badge>
              <h3 className="mt-2 text-xl font-bold text-text-primary">{step.name}</h3>
            </div>
            <button onClick={onClose} className="rounded-md p-1.5 text-text-muted hover:bg-bg-overlay hover:text-text-primary">
              <X size={16} />
            </button>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">Responsabilidade</p>
              <p className="leading-relaxed text-text-secondary">{step.responsibility}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border-subtle bg-bg-base p-3">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">Entrada</p>
                <p className="text-xs text-text-secondary">{step.input}</p>
              </div>
              <div className="rounded-lg border border-border-subtle bg-bg-base p-3">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">Saída</p>
                <p className="text-xs text-text-secondary">{step.output}</p>
              </div>
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">Explicação</p>
              <p className="leading-relaxed text-text-secondary">{step.explanation}</p>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">Exemplo em Node.js</p>
              <CodeBlock code={step.codeExample} language="javascript" title={`${step.name}.js`} />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
            <Button variant="ghost" icon={<ArrowLeft size={14} />} onClick={onPrevious} disabled={!hasPrevious}>
              Anterior
            </Button>
            <Button variant="ghost" icon={<ArrowRight size={14} />} onClick={onNext} disabled={!hasNext} className="flex-row-reverse">
              Próxima
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
