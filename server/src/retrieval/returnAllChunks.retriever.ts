import type { ChunkRetriever, RetrieveChunksParams, TextChunk } from './chunkRetriever.js'

/**
 * Busca vetorial — convite para a próxima aula.
 *
 * Com três políticas curtas, devolver todos os trechos ainda produz resposta correta:
 * o modelo recebe o contexto inteiro. Quando a base crescer, troque esta classe
 * por uma que ordene por similaridade (Postgres, pgvector, etc.).
 * AnswerQuestionService não precisa mudar: ele depende da interface, não daqui (Open/Closed).
 */
export class ReturnAllChunksRetriever implements ChunkRetriever {
  retrieve(params: RetrieveChunksParams): Promise<TextChunk[]> {
    return Promise.resolve(params.chunks)
  }
}
