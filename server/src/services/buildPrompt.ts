import type { TextChunk } from '../retrieval/chunkRetriever.js'

/** Parameter object: a pergunta e os trechos escolhidos formam um único argumento. */
export interface BuildPromptParams {
  question: string
  chunks: TextChunk[]
}

export function buildPrompt(params: BuildPromptParams): string {
  const context =
    params.chunks.length === 0
      ? '(nenhum trecho disponível)'
      : params.chunks
          .map((chunk) => `[${chunk.documentTitle} · chunk ${chunk.chunkIndex}]\n${chunk.text}`)
          .join('\n---\n')

  return `Use somente o contexto abaixo para responder. Se a resposta não estiver no contexto, diga que não encontrou a informação nos documentos.

Contexto:
${context}

Pergunta: ${params.question}`
}
