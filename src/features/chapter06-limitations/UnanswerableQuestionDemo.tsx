import { HelpCircle } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { Badge } from '../../shared/components/Badge'
import { unanswerableQuestionDemo } from '../../content/chapter06/chapter06.failureDemos'

export function UnanswerableQuestionDemo() {
  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2 text-accent-amber">
        <HelpCircle size={16} />
        <p className="text-sm font-semibold">Pergunta sem resposta na base</p>
      </div>
      <p className="text-sm text-text-primary">"{unanswerableQuestionDemo.question}"</p>
      <div className="rounded-lg border border-border-subtle bg-bg-base p-3">
        <Badge tone="neutral">Nenhum trecho relevante encontrado</Badge>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{unanswerableQuestionDemo.explanation}</p>
    </Card>
  )
}
