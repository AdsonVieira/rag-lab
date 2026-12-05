import type { RetrievedChunkRef } from '../../types/chatbot'

export function RetrievedChunksView({ chunks }: { chunks: RetrievedChunkRef[] }) {
  if (chunks.length === 0) {
    return <p className="text-xs text-text-muted">Nenhum trecho foi recuperado para esta pergunta.</p>
  }

  return (
    <div className="space-y-2">
      {chunks.map((chunk) => (
        <div key={`${chunk.documentId}-${chunk.chunkIndex}`} className="rounded-lg border border-border-subtle bg-bg-base p-3">
          <p className="mb-1 font-mono text-[11px] text-accent-blue">
            {chunk.documentTitle} · chunk {chunk.chunkIndex}
          </p>
          <p className="text-xs leading-relaxed text-text-secondary">{chunk.excerpt}</p>
        </div>
      ))}
    </div>
  )
}
