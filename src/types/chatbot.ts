export type DocumentCategory = 'reembolso' | 'ferias' | 'seguranca' | 'personalizado'

export interface DocumentFixture {
  id: string
  title: string
  fileName: string
  category: DocumentCategory
  content: string
}

export interface RetrievedChunkRef {
  documentId: string
  documentTitle: string
  chunkIndex: number
  excerpt: string
}

export type AnswerConfidence = 'alta' | 'media' | 'baixa' | 'nenhuma'

export interface QAFixture {
  id: string
  question: string
  matchKeywords: string[]
  retrievedChunks: RetrievedChunkRef[]
  contextSentToLLM: string
  simulatedAnswer: string
  confidence: AnswerConfidence
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  fixture?: QAFixture
  /** Para mensagens do assistente: a pergunta original do usuário que originou esta resposta. */
  question?: string
  createdAt: number
}
