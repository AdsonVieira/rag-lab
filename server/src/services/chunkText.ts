/**
 * Parameter object: tamanho e overlap andam juntos.
 * Quem chama passa um objeto nomeado, em vez de uma lista solta de argumentos.
 */
export interface ChunkTextParams {
  text: string
  chunkSize: number
  overlap: number
}

/** Mesma regra do Capítulo 2: janela fixa, com sobreposição entre um trecho e o próximo. */
export function chunkText(params: ChunkTextParams): string[] {
  const chunkSize = Math.max(1, Math.floor(params.chunkSize))
  const overlap = Math.min(Math.max(0, Math.floor(params.overlap)), chunkSize - 1)
  const step = Math.max(1, chunkSize - overlap)

  const chunks: string[] = []
  let start = 0

  while (start < params.text.length) {
    const end = Math.min(start + chunkSize, params.text.length)
    chunks.push(params.text.slice(start, end))
    if (end === params.text.length) break
    start += step
  }

  return chunks
}
