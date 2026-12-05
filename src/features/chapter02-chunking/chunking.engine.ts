import type { Chunk, ChunkConfig } from '../../types/chunking'

export function chunkText(source: string, config: ChunkConfig): Chunk[] {
  const chunkSize = Math.max(1, Math.floor(config.chunkSize))
  const overlap = Math.min(Math.max(0, Math.floor(config.overlap)), chunkSize - 1)
  const step = Math.max(1, chunkSize - overlap)

  const chunks: Chunk[] = []
  let start = 0
  let index = 0
  let previousEnd = 0

  while (start < source.length) {
    const end = Math.min(start + chunkSize, source.length)
    chunks.push({
      index,
      startChar: start,
      endChar: end,
      text: source.slice(start, end),
      charCount: end - start,
      overlapWithPrevious: index === 0 ? 0 : Math.max(0, previousEnd - start),
    })

    if (end === source.length) break
    previousEnd = end
    start += step
    index += 1
  }

  return chunks
}

export interface ChunkingStats {
  chunkCount: number
  averageCharCount: number
  totalCharCount: number
}

export function computeChunkingStats(chunks: Chunk[]): ChunkingStats {
  const totalCharCount = chunks.reduce((sum, chunk) => sum + chunk.charCount, 0)
  return {
    chunkCount: chunks.length,
    averageCharCount: chunks.length === 0 ? 0 : Math.round(totalCharCount / chunks.length),
    totalCharCount,
  }
}
