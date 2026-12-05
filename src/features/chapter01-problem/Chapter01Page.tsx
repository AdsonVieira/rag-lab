import { getChapterBySlug } from '../../content/chapters.meta'
import { MainArea } from '../../layout/MainArea/MainArea'
import { useContextPanelContent } from '../../shared/hooks/useContextPanelContent'
import {
  chapter01Content,
  contextPanelContent,
  scenarioIntro,
  scenarioQuestion,
} from '../../content/chapter01/chapter01.content'
import { ConceptGlossary } from './ConceptGlossary'
import { LLMvsRAGComparison } from './LLMvsRAGComparison'

const chapter = getChapterBySlug('01-o-problema')!

export function Chapter01Page() {
  useContextPanelContent(contextPanelContent)

  return (
    <MainArea chapter={chapter} kicker={chapter01Content.kicker} title={chapter01Content.title} intro={chapter01Content.intro}>
      <section className="rounded-xl border border-border-subtle bg-bg-surface p-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">O cenário</p>
        <p className="text-sm leading-relaxed text-text-secondary">{scenarioIntro}</p>
        <p className="mt-3 text-lg font-medium text-text-primary">"{scenarioQuestion}"</p>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Duas formas de responder</h2>
        <LLMvsRAGComparison />
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Conceitos-chave</h2>
        <ConceptGlossary />
      </section>
    </MainArea>
  )
}
