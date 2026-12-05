import { Card } from '../../shared/components/Card'
import type { Chunk } from '../../types/chunking'
import { computeChunkingStats } from './chunking.engine'
import { ChunkCard } from './ChunkCard'

export function ChunkList({ chunks }: { chunks: Chunk[] }) {
  const stats = computeChunkingStats(chunks)

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-around text-center">
        <div>
          <p className="text-2xl font-bold text-accent-blue">{stats.chunkCount}</p>
          <p className="text-xs text-text-muted">chunks gerados</p>
        </div>
        <div className="h-8 w-px bg-border-subtle" />
        <div>
          <p className="text-2xl font-bold text-text-primary">{stats.averageCharCount}</p>
          <p className="text-xs text-text-muted">chars em média</p>
        </div>
        <div className="h-8 w-px bg-border-subtle" />
        <div>
          <p className="text-2xl font-bold text-text-primary">{stats.totalCharCount}</p>
          <p className="text-xs text-text-muted">chars no total</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {chunks.map((chunk) => (
          <ChunkCard key={chunk.index} chunk={chunk} />
        ))}
      </div>
    </div>
  )
}
