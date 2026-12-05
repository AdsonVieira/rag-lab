import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { comparisonExamples } from '../../content/chapter01/chapter01.examples'
import { Tabs } from '../../shared/components/Tabs'
import { NaiveLLMAnswerCard } from './NaiveLLMAnswerCard'
import { RAGAnswerCard } from './RAGAnswerCard'

export function LLMvsRAGComparison() {
  const [activeId, setActiveId] = useState(comparisonExamples[0].id)
  const active = comparisonExamples.find((example) => example.id === activeId) ?? comparisonExamples[0]

  return (
    <div className="space-y-5">
      <Tabs
        options={comparisonExamples.map((example) => ({ id: example.id, label: example.question.slice(0, 28) + '…' }))}
        activeId={activeId}
        onChange={setActiveId}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-overlay px-4 py-3">
            <ArrowDown size={14} className="rotate-90 text-text-muted" />
            <p className="text-sm font-medium text-text-primary">"{active.question}"</p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <NaiveLLMAnswerCard answer={active.naiveAnswer} />
            <RAGAnswerCard answer={active.ragAnswer} sources={active.ragSources} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
