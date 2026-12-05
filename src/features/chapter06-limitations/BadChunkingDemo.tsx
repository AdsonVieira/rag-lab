import { useMemo } from 'react'
import { TriangleAlert } from 'lucide-react'
import { Card } from '../../shared/components/Card'
import { badChunkingDemo } from '../../content/chapter06/chapter06.failureDemos'
import { chunkText } from '../chapter02-chunking/chunking.engine'

export function BadChunkingDemo() {
  const chunks = useMemo(
    () => chunkText(badChunkingDemo.sourceText, { chunkSize: badChunkingDemo.chunkSize, overlap: badChunkingDemo.overlap }),
    [],
  )

  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2 text-accent-red">
        <TriangleAlert size={16} />
        <p className="text-sm font-semibold">Documento dividido incorretamente</p>
      </div>
      <p className="text-xs text-text-muted">
        Chunk size: {badChunkingDemo.chunkSize} chars · Overlap: {badChunkingDemo.overlap} chars
      </p>
      <div className="flex flex-wrap gap-2">
        {chunks.map((chunk) => (
          <span
            key={chunk.index}
            className="rounded-md border border-accent-red/40 bg-accent-red/10 px-2.5 py-1.5 font-mono text-xs text-text-secondary"
          >
            {chunk.text}
          </span>
        ))}
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{badChunkingDemo.explanation}</p>
    </Card>
  )
}
