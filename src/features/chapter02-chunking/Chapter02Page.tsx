import { getChapterBySlug } from '../../content/chapters.meta'
import { MainArea } from '../../layout/MainArea/MainArea'
import { useContextPanelContent } from '../../shared/hooks/useContextPanelContent'
import { chapter02Content, contextPanelContent, pipelineSteps } from '../../content/chapter02/chapter02.content'
import { reembolsoPolicyText } from '../../content/chapter02/chapter02.sourceDocs'
import { ChunkingPlayground } from './ChunkingPlayground'

const chapter = getChapterBySlug('02-preparando-conhecimento')!

export function Chapter02Page() {
  useContextPanelContent(contextPanelContent)

  return (
    <MainArea chapter={chapter} kicker={chapter02Content.kicker} title={chapter02Content.title} intro={chapter02Content.intro}>
      <section className="rounded-xl border border-border-subtle bg-bg-surface p-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">Documento de exemplo</p>
        <pre className="whitespace-pre-wrap font-mono text-sm text-text-secondary">{reembolsoPolicyText}</pre>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {pipelineSteps.map((step, index) => (
            <span key={step.id} className="flex items-center gap-2">
              <span className="rounded-full border border-border-subtle bg-bg-overlay px-3 py-1 text-xs text-text-secondary">
                {step.label}
              </span>
              {index < pipelineSteps.length - 1 && <span className="text-text-muted">→</span>}
            </span>
          ))}
        </div>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Simulação de chunking</h2>
        <ChunkingPlayground />
      </section>
    </MainArea>
  )
}
