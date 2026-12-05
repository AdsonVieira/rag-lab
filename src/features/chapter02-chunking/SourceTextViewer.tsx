import { useMemo } from 'react'
import { Card } from '../../shared/components/Card'
import type { Chunk } from '../../types/chunking'
import { computeTextSegments } from './textSegments'

const CHUNK_COLORS = [
  'bg-accent-blue/20',
  'bg-accent-violet/20',
  'bg-accent-green/20',
  'bg-accent-amber/20',
]

export function SourceTextViewer({ source, chunks }: { source: string; chunks: Chunk[] }) {
  const segments = useMemo(() => computeTextSegments(chunks), [chunks])

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-text-primary">Texto original</p>
        <p className="text-xs text-text-muted">{source.length} caracteres</p>
      </div>
      <div className="whitespace-pre-wrap rounded-lg border border-border-subtle bg-bg-base p-4 font-mono text-[13px] leading-relaxed text-text-secondary">
        {segments.length === 0
          ? source
          : segments.map((segment, i) => {
              const isOverlap = segment.chunkIndices.length > 1
              const colorClass = CHUNK_COLORS[segment.chunkIndices[0] % CHUNK_COLORS.length]
              return (
                <span
                  key={i}
                  className={`${colorClass} ${isOverlap ? 'underline decoration-accent-amber decoration-2 underline-offset-4' : ''}`}
                  title={
                    isOverlap
                      ? `Overlap entre chunks ${segment.chunkIndices.join(' e ')}`
                      : `Chunk ${segment.chunkIndices[0]}`
                  }
                >
                  {source.slice(segment.start, segment.end)}
                </span>
              )
            })}
      </div>
      <p className="mt-2 text-xs text-text-muted">
        {segments.length === 0
          ? 'Clique em "Dividir documento" para visualizar os chunks.'
          : (
            <>
              Trechos sublinhados em âmbar indicam zonas de <strong>overlap</strong>, cobertas por mais de um chunk.
            </>
          )}
      </p>
    </Card>
  )
}
