import { conceptDefinitions } from '../../content/chapter01/chapter01.content'
import { Card } from '../../shared/components/Card'

export function ConceptGlossary() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {conceptDefinitions.map((item) => (
        <Card key={item.term}>
          <p className="mb-1.5 text-sm font-semibold text-accent-blue">{item.term}</p>
          <p className="text-sm leading-relaxed text-text-secondary">{item.definition}</p>
        </Card>
      ))}
    </div>
  )
}
