export interface ChunkConfig {
  chunkSize: number
  overlap: number
}

export interface Chunk {
  index: number
  startChar: number
  endChar: number
  text: string
  charCount: number
  overlapWithPrevious: number
}
