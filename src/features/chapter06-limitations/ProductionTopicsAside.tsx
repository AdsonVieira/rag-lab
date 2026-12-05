import { Construction } from 'lucide-react'
import { productionTopics } from '../../content/chapter06/chapter06.content'
import { Card } from '../../shared/components/Card'
import { Badge } from '../../shared/components/Badge'

export function ProductionTopicsAside() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Construction size={16} className="text-text-muted" />
        <h2 className="text-lg font-semibold text-text-primary">Caminhos para mitigar essas falhas em produção</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {productionTopics.map((topic) => (
          <Card key={topic.id}>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-text-primary">{topic.title}</p>
              <Badge tone="neutral">Não implementado</Badge>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary">{topic.description}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
