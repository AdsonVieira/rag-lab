import { useState } from 'react'
import { getChapterBySlug } from '../../content/chapters.meta'
import { MainArea } from '../../layout/MainArea/MainArea'
import { useContextPanelContent } from '../../shared/hooks/useContextPanelContent'
import { chapter04Content, contextPanelContent } from '../../content/chapter04/chapter04.content'
import { Tabs } from '../../shared/components/Tabs'
import { IngestionFlowTab } from './IngestionFlowTab'
import { QueryFlowTab } from './QueryFlowTab'
import { FullPipelineCodeExample } from './FullPipelineCodeExample'

const chapter = getChapterBySlug('04-construindo-rag')!

const FLOW_TABS = [
  { id: 'ingestion', label: 'Pipeline de ingestão' },
  { id: 'query', label: 'Pipeline de consulta' },
]

export function Chapter04Page() {
  useContextPanelContent(contextPanelContent)
  const [activeFlow, setActiveFlow] = useState('ingestion')

  return (
    <MainArea chapter={chapter} kicker={chapter04Content.kicker} title={chapter04Content.title} intro={chapter04Content.intro}>
      <section className="space-y-4">
        <Tabs options={FLOW_TABS} activeId={activeFlow} onChange={setActiveFlow} />
        <p className="text-sm text-text-muted">Clique em uma etapa do diagrama para ver os detalhes.</p>
        {activeFlow === 'ingestion' ? <IngestionFlowTab /> : <QueryFlowTab />}
      </section>

      <section>
        <FullPipelineCodeExample />
      </section>
    </MainArea>
  )
}
