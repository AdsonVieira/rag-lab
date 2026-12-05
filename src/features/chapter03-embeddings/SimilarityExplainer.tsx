import { Card } from '../../shared/components/Card'

export function SimilarityExplainer() {
  return (
    <Card className="space-y-3">
      <p className="text-sm font-semibold text-text-primary">Por que a distância no mapa importa?</p>
      <div className="flex items-center gap-6">
        <svg viewBox="0 0 120 70" className="h-20 w-36">
          <line x1={20} y1={50} x2={70} y2={20} stroke="var(--color-border-strong)" strokeWidth={1} strokeDasharray="3 2" />
          <circle cx={20} cy={50} r={4} fill="var(--color-accent-blue)" />
          <circle cx={70} cy={20} r={4} fill="var(--color-accent-violet)" />
          <text x={10} y={64} fontSize={8} fill="var(--color-text-muted)">
            "tirar férias"
          </text>
          <text x={62} y={14} fontSize={8} fill="var(--color-text-muted)">
            "pedir reembolso"
          </text>
        </svg>
        <p className="flex-1 text-sm leading-relaxed text-text-secondary">
          Quanto menor a distância entre dois pontos no espaço de embeddings, mais parecido é o significado dos
          textos que eles representam. O RAG usa essa distância para decidir quais chunks recuperar — sem precisar de
          nenhuma palavra em comum entre a pergunta e o documento.
        </p>
      </div>
    </Card>
  )
}
