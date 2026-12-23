import { useCallback, useEffect, useState } from 'react'
import { labNotice } from '../../content/chapter05/chapter05.content'
import type { ChatMessage, DocumentFixture } from '../../types/chatbot'
import { useResettableSimulation } from '../../shared/hooks/useResettableSimulation'
import { listDocuments, requestAnswer, resetDocuments } from './chatApi'
import { DocumentLibraryPanel } from './DocumentLibraryPanel'
import { AddDocumentModal } from './AddDocumentModal'
import { ChatMessageList } from './ChatMessageList'
import { ChatInput } from './ChatInput'
import { QuestionHistoryPanel } from './QuestionHistoryPanel'

export function ChatWindow() {
  const [documents, setDocuments] = useState<DocumentFixture[]>([])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isThinking, setIsThinking] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)

  const refreshDocuments = useCallback(async () => {
    const next = await listDocuments()
    setDocuments(next)
    setLoadError(null)
  }, [])

  useEffect(() => {
    let cancelled = false
    listDocuments()
      .then((next) => {
        if (!cancelled) {
          setDocuments(next)
          setLoadError(null)
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoadError(error instanceof Error ? error.message : 'Não foi possível carregar os documentos.')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  const handleReset = useCallback(() => {
    setMessages([])
    setIsThinking(false)
    resetDocuments()
      .then((next) => {
        setDocuments(next)
        setLoadError(null)
      })
      .catch((error: unknown) => {
        setLoadError(error instanceof Error ? error.message : 'Não foi possível reiniciar os documentos.')
      })
  }, [])
  useResettableSimulation(handleReset)

  const askQuestion = (question: string) => {
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: question,
      createdAt: Date.now(),
    }
    setMessages((prev) => [...prev, userMessage])
    setIsThinking(true)

    void requestAnswer(question)
      .then((result) => {
        const assistantMessage: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: result.answer,
          question,
          trace: {
            chunks: result.chunks,
            contextSentToLlm: result.contextSentToLlm,
            answer: result.answer,
          },
          createdAt: Date.now(),
        }
        setMessages((prev) => [...prev, assistantMessage])
      })
      .catch((error: unknown) => {
        const assistantMessage: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: error instanceof Error ? error.message : 'Não foi possível obter a resposta.',
          createdAt: Date.now(),
        }
        setMessages((prev) => [...prev, assistantMessage])
      })
      .finally(() => setIsThinking(false))
  }

  const historyEntries = messages
    .filter((message) => message.role === 'user')
    .map((message) => ({ id: message.id, question: message.text }))

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr_220px]">
      <DocumentLibraryPanel documents={documents} onAddDocument={() => setIsModalOpen(true)} />

      <div className="flex h-[560px] flex-col rounded-xl border border-border-subtle bg-bg-surface p-4">
        <div className="mb-3 rounded-md border border-accent-amber/30 bg-accent-amber/10 px-3 py-2 text-[11px] leading-relaxed text-accent-amber">
          {labNotice}
          {loadError && <span className="mt-1 block">{loadError}</span>}
        </div>
        <ChatMessageList messages={messages} isThinking={isThinking} />
        <ChatInput onSend={askQuestion} disabled={isThinking} />
      </div>

      <QuestionHistoryPanel entries={historyEntries} onSelect={askQuestion} />

      {isModalOpen && (
        <AddDocumentModal
          onClose={() => setIsModalOpen(false)}
          onAdded={() => {
            void refreshDocuments()
          }}
        />
      )}
    </div>
  )
}
