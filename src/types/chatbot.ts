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

/** O que o servidor devolveu junto com a resposta, para o painel "como a IA chegou aqui". */
export interface RagTrace {
  chunks: RetrievedChunkRef[]
  contextSentToLlm: string
  answer: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  trace?: RagTrace
  /** Para mensagens do assistente: a pergunta original do usuário que originou esta resposta. */
  question?: string
  createdAt: number
}
