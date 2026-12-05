import { useState } from 'react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { QAFixture } from '../../types/chatbot'
import { Badge } from '../../shared/components/Badge'
import { RetrievedChunksView } from './RetrievedChunksView'

export function HowAIAnsweredPanel({ fixture, question }: { fixture: QAFixture; question: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mt-2 rounded-lg border border-border-subtle bg-bg-surface">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-4 py-2.5 text-left"
      >
        <span className="flex items-center gap-2 text-xs font-medium text-text-secondary">
          <Sparkles size={13} className="text-accent-violet" />
          Como a IA chegou a essa resposta?
        </span>
        <ChevronDown size={14} className={`text-text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border-subtle"
          >
            <div className="space-y-4 px-4 py-4">
              <Badge tone="amber">SIMULADO — nenhuma IA real foi usada</Badge>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">1. Pergunta original</p>
                <p className="text-sm text-text-primary">"{question}"</p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
                  2. Trechos recuperados e documento de origem
                </p>
                <RetrievedChunksView chunks={fixture.retrievedChunks} />
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">
                  3. Contexto enviado ao LLM
                </p>
                <pre className="whitespace-pre-wrap rounded-lg border border-border-subtle bg-bg-base p-3 font-mono text-[11px] leading-relaxed text-text-secondary">
                  {fixture.contextSentToLLM || '(nenhum contexto — nenhum trecho relevante foi encontrado)'}
                </pre>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">4. Resposta simulada</p>
                <p className="text-sm text-text-primary">{fixture.simulatedAnswer}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
