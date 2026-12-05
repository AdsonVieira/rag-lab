import { useState } from 'react'
import { Search } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { Badge } from '../../shared/components/Badge'
import { ResetButton } from '../../shared/components/ResetButton'
import { useResettableSimulation } from '../../shared/hooks/useResettableSimulation'
import { clusterDefinitions } from '../../content/chapter03/chapter03.embeddingPoints'
import { placeQueryPoint, type QueryPlacement } from './embeddingDemo.engine'
import { EmbeddingSpace2D } from './EmbeddingSpace2D'

export function QueryVectorDemo() {
  const [question, setQuestion] = useState('')
  const [placement, setPlacement] = useState<QueryPlacement | null>(null)

  const handleReset = () => {
    setQuestion('')
    setPlacement(null)
  }

  useResettableSimulation(handleReset)

  const clusterLabel = placement
    ? clusterDefinitions.find((c) => c.id === placement.cluster)?.label
    : undefined

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-text-primary">Digite uma pergunta</p>
        <ResetButton onClick={handleReset} />
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && question.trim()) setPlacement(placeQueryPoint(question))
            }}
            placeholder="Ex.: Quando recebo o dinheiro da viagem de volta?"
            className="w-full rounded-lg border border-border-subtle bg-bg-base py-2.5 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none"
          />
        </div>
        <button
          onClick={() => question.trim() && setPlacement(placeQueryPoint(question))}
          disabled={!question.trim()}
          className="rounded-lg bg-accent-blue px-4 text-sm font-medium text-white transition-colors hover:bg-accent-blue-dim disabled:cursor-not-allowed disabled:opacity-40"
        >
          Posicionar
        </button>
      </div>

      {placement && (
        <div className="flex items-center gap-2">
          <Badge tone="blue">Grupo mais próximo: {clusterLabel}</Badge>
          {placement.matchedKeyword && (
            <span className="text-xs text-text-muted">palavra-chave: "{placement.matchedKeyword}"</span>
          )}
        </div>
      )}

      <EmbeddingSpace2D queryPlacement={placement} />

      <p className="text-xs text-text-muted">
        Posição ilustrativa baseada em correspondência de palavras-chave — não é um embedding real calculado por um
        modelo de IA.
      </p>
    </Card>
  )
}
