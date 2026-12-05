import { Bot, TriangleAlert } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { Badge } from '../../shared/components/Badge'

export function NaiveLLMAnswerCard({ answer }: { answer: string }) {
  return (
    <Card className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-text-primary">
          <Bot size={16} className="text-text-muted" />
          <span className="text-sm font-semibold">LLM tradicional</span>
        </div>
        <Badge tone="amber">
          <TriangleAlert size={12} />
          Sem acesso aos dados
        </Badge>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{answer}</p>
      <p className="mt-auto text-xs text-text-muted">Resposta genérica, baseada apenas no conhecimento de treinamento.</p>
    </Card>
  )
}
