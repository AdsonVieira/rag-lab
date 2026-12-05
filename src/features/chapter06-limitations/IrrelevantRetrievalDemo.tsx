import { XCircle } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { irrelevantRetrievalDemo } from '../../content/chapter06/chapter06.failureDemos'

export function IrrelevantRetrievalDemo() {
  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2 text-accent-red">
        <XCircle size={16} />
        <p className="text-sm font-semibold">Recuperação de trechos irrelevantes</p>
      </div>
      <p className="text-sm text-text-primary">"{irrelevantRetrievalDemo.question}"</p>
      <div className="rounded-lg border border-accent-red/40 bg-accent-red/10 p-3">
        <p className="mb-1 font-mono text-[11px] text-accent-red">{irrelevantRetrievalDemo.retrievedSource}</p>
        <p className="text-xs text-text-secondary">{irrelevantRetrievalDemo.retrievedExcerpt}</p>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{irrelevantRetrievalDemo.explanation}</p>
    </Card>
  )
}
