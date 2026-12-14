import { RequestValidationError } from '../errors.js'
import type { LanguageModel } from '../llm/languageModel.js'
import type { DocumentRepository } from '../repositories/document.repository.js'
import type { ChunkRetriever, TextChunk } from '../retrieval/chunkRetriever.js'
import { buildPrompt } from './buildPrompt.js'
import { chunkText } from './chunkText.js'
import { extractPlainText } from './extractPlainText.js'

/** Parameter object da pergunta que chega do controller. */
export interface AskQuestionParams {
  question: string
}

export interface AnswerChunk {
  documentId: string
  documentTitle: string
  chunkIndex: number
  excerpt: string
}

export interface AnswerQuestionResult {
  answer: string
  chunks: AnswerChunk[]
  contextSentToLlm: string
}

const SYSTEM_PROMPT = `Você responde perguntas sobre políticas internas da empresa.
Use somente o contexto fornecido pelo usuário.
Se o contexto não tiver a informação, diga claramente que não encontrou essa informação nos documentos.
Responda em português, de forma direta.`

/** Mesmos papéis do Capítulo 2: trechos curtos, com um pouco de overlap. */
const CHUNK_SIZE = 280
const CHUNK_OVERLAP = 40

/**
 * S — orquestra o pipeline e nada de HTTP.
 * D / Open/Closed — recebe a busca e o modelo pelo construtor.
 * Trocar a busca vetorial ou o provedor não edita esta classe.
 * Quem escolhe as classes concretas é só server.ts.
 */
export class AnswerQuestionService {
  private readonly documents: DocumentRepository
  private readonly retriever: ChunkRetriever
  private readonly languageModel: LanguageModel

  constructor(documents: DocumentRepository, retriever: ChunkRetriever, languageModel: LanguageModel) {
    this.documents = documents
    this.retriever = retriever
    this.languageModel = languageModel
  }

  async execute(params: AskQuestionParams): Promise<AnswerQuestionResult> {
    const question = params.question.trim()
    if (!question) throw new RequestValidationError('Digite uma pergunta.')

    const documents = await this.documents.list()
    const allChunks = documents.flatMap((document) => this.chunkDocument(document))
    const retrieved = await this.retriever.retrieve({ question, chunks: allChunks })
    const userPrompt = buildPrompt({ question, chunks: retrieved })
    const answer = await this.languageModel.complete({ system: SYSTEM_PROMPT, user: userPrompt })

    return {
      answer,
      chunks: retrieved.map((chunk) => ({
        documentId: chunk.documentId,
        documentTitle: chunk.documentTitle,
        chunkIndex: chunk.chunkIndex,
        excerpt: chunk.text,
      })),
      contextSentToLlm: `Sistema:\n${SYSTEM_PROMPT}\n\nUsuário:\n${userPrompt}`,
    }
  }

  private chunkDocument(document: { id: string; title: string; content: string }): TextChunk[] {
    const plain = extractPlainText(document.content)
    return chunkText({ text: plain, chunkSize: CHUNK_SIZE, overlap: CHUNK_OVERLAP }).map((text, chunkIndex) => ({
      documentId: document.id,
      documentTitle: document.title,
      chunkIndex,
      text,
    }))
  }
}
