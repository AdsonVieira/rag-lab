import { getChapterBySlug } from '../../content/chapters.meta'
import { MainArea } from '../../layout/MainArea/MainArea'
import { useContextPanelContent } from '../../shared/hooks/useContextPanelContent'
import { chapter03Content, contextPanelContent, retrievalFlowSteps } from '../../content/chapter03/chapter03.content'
import { QueryVectorDemo } from './QueryVectorDemo'
import { SimilarityExplainer } from './SimilarityExplainer'

const chapter = getChapterBySlug('03-embeddings-busca')!

export function Chapter03Page() {
  useContextPanelContent(contextPanelContent)

  return (
    <MainArea chapter={chapter} kicker={chapter03Content.kicker} title={chapter03Content.title} intro={chapter03Content.intro}>
      <section className="rounded-lg border border-accent-amber/30 bg-accent-amber/10 px-4 py-3">
        <p className="text-xs leading-relaxed text-accent-amber">
          A visualização abaixo é didática: as coordenadas são fixas e não representam embeddings reais calculados
          por um modelo de IA.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Busque pelo significado, não pela palavra</h2>
        <QueryVectorDemo />
      </section>

      <section>
        <SimilarityExplainer />
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">O fluxo completo de recuperação</h2>
        <div className="flex flex-wrap items-center gap-2">
          {retrievalFlowSteps.map((step, index) => (
            <span key={step.id} className="flex items-center gap-2">
              <span className="rounded-full border border-border-subtle bg-bg-overlay px-3 py-1.5 text-xs text-text-secondary">
                {step.label}
              </span>
              {index < retrievalFlowSteps.length - 1 && <span className="text-text-muted">→</span>}
            </span>
          ))}
        </div>
      </section>
    </MainArea>
  )
}
