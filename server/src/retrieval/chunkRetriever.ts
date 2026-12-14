export interface TextChunk {
  documentId: string
  documentTitle: string
  chunkIndex: number
  text: string
}

/**
 * Parameter object da busca. A pergunta já viaja aqui, mesmo enquanto
 * a implementação de hoje ainda não a usa: a versão vetorial vai precisar dela
 * (e dos embeddings) sem mudar esta assinatura.
 */
export interface RetrieveChunksParams {
  question: string
  chunks: TextChunk[]
}

/**
 * I — interface pequena, um método só.
 * Liskov: qualquer implementação devolve chunks que já estão em `params.chunks`.
 * Não inventa texto. Embeddings e banco vetorial entram numa classe nova que
 * implementa esta interface, não neste arquivo.
 */
export interface ChunkRetriever {
  retrieve(params: RetrieveChunksParams): Promise<TextChunk[]>
}
