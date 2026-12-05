import type { Chunk } from '../../types/chunking'

export interface TextSegment {
  start: number
  end: number
  chunkIndices: number[]
}

/** Divide o texto-fonte em segmentos mínimos, marcando quais chunks cobrem cada trecho. */
export function computeTextSegments(chunks: Chunk[]): TextSegment[] {
  if (chunks.length === 0) return []

  const boundaries = new Set<number>()
  chunks.forEach((chunk) => {
    boundaries.add(chunk.startChar)
    boundaries.add(chunk.endChar)
  })
  const sorted = Array.from(boundaries).sort((a, b) => a - b)

  const segments: TextSegment[] = []
  for (let i = 0; i < sorted.length - 1; i += 1) {
    const start = sorted[i]
    const end = sorted[i + 1]
    const chunkIndices = chunks
      .filter((chunk) => chunk.startChar <= start && chunk.endChar >= end)
      .map((chunk) => chunk.index)
    if (chunkIndices.length > 0) segments.push({ start, end, chunkIndices })
  }
  return segments
}
