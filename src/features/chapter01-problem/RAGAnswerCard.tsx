import { FileText, Sparkles } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { Badge } from '../../shared/components/Badge'

export function RAGAnswerCard({ answer, sources }: { answer: string; sources: string[] }) {
  return (
    <Card className="flex h-full flex-col gap-3 border-accent-blue/30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-text-primary">
          <Sparkles size={16} className="text-accent-blue" />
          <span className="text-sm font-semibold">LLM com RAG</span>
        </div>
        <Badge tone="blue">Fundamentado em documentos</Badge>
      </div>
      <p className="text-sm leading-relaxed text-text-primary">{answer}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        {sources.map((source) => (
          <span
            key={source}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-overlay px-2 py-1 text-xs text-text-secondary"
          >
            <FileText size={12} className="text-accent-blue" />
            {source}
          </span>
        ))}
      </div>
    </Card>
  )
}
