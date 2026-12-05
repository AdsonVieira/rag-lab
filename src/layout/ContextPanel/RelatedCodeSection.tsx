import { Code2 } from 'lucide-react'
import { ContextPanelSection } from './ConceptSection'
import { CodeBlock } from '../../shared/components/CodeBlock'

export function RelatedCodeSection({ language, code }: { language: string; code: string }) {
  return (
    <ContextPanelSection icon={<Code2 size={15} className="text-text-secondary" />} title="Código relacionado">
      <CodeBlock code={code} language={language} />
    </ContextPanelSection>
  )
}
