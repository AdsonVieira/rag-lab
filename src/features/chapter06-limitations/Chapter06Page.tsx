import { getChapterBySlug } from '../../content/chapters.meta'
import { MainArea } from '../../layout/MainArea/MainArea'
import { useContextPanelContent } from '../../shared/hooks/useContextPanelContent'
import { chapter06Content, contextPanelContent } from '../../content/chapter06/chapter06.content'
import { FailureModeTabs } from './FailureModeTabs'
import { ProductionTopicsAside } from './ProductionTopicsAside'

const chapter = getChapterBySlug('06-desafios-limitacoes')!

export function Chapter06Page() {
  useContextPanelContent(contextPanelContent)

  return (
    <MainArea chapter={chapter} kicker={chapter06Content.kicker} title={chapter06Content.title} intro={chapter06Content.intro}>
      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Cinco formas de um RAG falhar</h2>
        <FailureModeTabs />
      </section>

      <section>
        <ProductionTopicsAside />
      </section>
    </MainArea>
  )
}
