import { useState } from 'react'
import { Terminal } from 'lucide-react'
import { fullPipelineCodeExamples } from '../../content/chapter04/chapter04.content'
import { Tabs } from '../../shared/components/Tabs'
import { CodeBlock } from '../../shared/components/CodeBlock'

export function FullPipelineCodeExample() {
  const [activeId, setActiveId] = useState(fullPipelineCodeExamples[0].id)
  const active = fullPipelineCodeExamples.find((example) => example.id === activeId) ?? fullPipelineCodeExamples[0]

  return (
    <div className="space-y-4 rounded-xl border border-border-subtle bg-bg-surface p-5">
      <div className="flex items-center gap-2">
        <Terminal size={16} className="text-text-muted" />
        <h2 className="text-lg font-semibold text-text-primary">Juntando tudo: pipeline completo em código</h2>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">
        Os exemplos abaixo combinam, em um único script Node.js, todas as etapas do diagrama acima — da leitura do
        documento até a resposta final gerada pelo LLM.
      </p>

      <Tabs
        options={fullPipelineCodeExamples.map((example) => ({ id: example.id, label: example.label }))}
        activeId={activeId}
        onChange={setActiveId}
      />

      <p className="text-sm text-text-secondary">{active.description}</p>
      <CodeBlock code={active.code} language="javascript" title={active.title} />

      <p className="text-xs text-text-muted">
        Código ilustrativo: <code className="font-mono">embeddingClient</code>, <code className="font-mono">vectorStore</code> e{' '}
        <code className="font-mono">llmClient</code> são módulos fictícios que representariam, em uma implementação
        real, a chamada a um provedor de embeddings, a um banco de dados vetorial e a um LLM.
      </p>
    </div>
  )
}
