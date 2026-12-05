import { AlertCircle } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { insufficientContextDemo } from '../../content/chapter06/chapter06.failureDemos'

export function InsufficientContextDemo() {
  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2 text-accent-amber">
        <AlertCircle size={16} />
        <p className="text-sm font-semibold">Contexto insuficiente</p>
      </div>
      <p className="text-sm text-text-primary">"{insufficientContextDemo.question}"</p>
      <div className="rounded-lg border border-accent-amber/40 bg-accent-amber/10 p-3">
        <p className="text-xs text-text-secondary">{insufficientContextDemo.retrievedExcerpt}</p>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{insufficientContextDemo.explanation}</p>
    </Card>
  )
}
