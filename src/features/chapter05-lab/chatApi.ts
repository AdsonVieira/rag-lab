import type { DocumentFixture, RetrievedChunkRef } from '../../types/chatbot'

export interface ChatAnswer {
  answer: string
  chunks: RetrievedChunkRef[]
  contextSentToLlm: string
}

export interface NewDocumentInput {
  title: string
  content: string
}

async function readError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string }
    if (body.error) return body.error
  } catch {
    // corpo vazio ou não-JSON
  }
  return `A API respondeu com status ${response.status}. Confira se o servidor está no ar.`
}

export async function listDocuments(): Promise<DocumentFixture[]> {
  const response = await fetch('/api/documents')
  if (!response.ok) throw new Error(await readError(response))
  return (await response.json()) as DocumentFixture[]
}

export async function addDocument(input: NewDocumentInput): Promise<DocumentFixture> {
  const response = await fetch('/api/documents', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!response.ok) throw new Error(await readError(response))
  return (await response.json()) as DocumentFixture
}

export async function resetDocuments(): Promise<DocumentFixture[]> {
  const response = await fetch('/api/documents/reset', { method: 'POST' })
  if (!response.ok) throw new Error(await readError(response))
  return (await response.json()) as DocumentFixture[]
}

export async function requestAnswer(question: string): Promise<ChatAnswer> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  })
  if (!response.ok) throw new Error(await readError(response))
  return (await response.json()) as ChatAnswer
}
