import { Flame } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { unfoundedAnswerDemo } from '../../content/chapter06/chapter06.failureDemos'

export function UnfoundedAnswerDemo() {
  return (
    <Card className="space-y-3 border-accent-red/40">
      <div className="flex items-center gap-2 text-accent-red">
        <Flame size={16} />
        <p className="text-sm font-semibold">Resposta não fundamentada</p>
      </div>
      <p className="text-sm text-text-primary">"{unfoundedAnswerDemo.question}"</p>
      <div className="rounded-lg border border-border-subtle bg-bg-base p-3">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">Trecho recuperado</p>
        <p className="text-xs text-text-secondary">{unfoundedAnswerDemo.retrievedExcerpt}</p>
      </div>
      <div className="rounded-lg border border-accent-red/40 bg-accent-red/10 p-3">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent-red">
          Resposta gerada (inventada, sem suporte no trecho)
        </p>
        <p className="text-xs text-text-secondary">{unfoundedAnswerDemo.fabricatedAnswer}</p>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{unfoundedAnswerDemo.explanation}</p>
    </Card>
  )
}
