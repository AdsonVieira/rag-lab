import { useState } from 'react'
import { documentFixtures } from '../../content/chapter05/chapter05.documents'
import { simulationNotice } from '../../content/chapter05/chapter05.content'
import type { ChatMessage, DocumentFixture } from '../../types/chatbot'
import { useResettableSimulation } from '../../shared/hooks/useResettableSimulation'
import { matchQuestionToFixture } from './ragSimulation.engine'
import { DocumentLibraryPanel } from './DocumentLibraryPanel'
import { AddDocumentModal } from './AddDocumentModal'
import { ChatMessageList } from './ChatMessageList'
import { ChatInput } from './ChatInput'
import { QuestionHistoryPanel } from './QuestionHistoryPanel'

const THINKING_DELAY_MS = 600

export function ChatWindow() {
  const [documents, setDocuments] = useState<DocumentFixture[]>(documentFixtures)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isThinking, setIsThinking] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleReset = () => {
    setDocuments(documentFixtures)
    setMessages([])
    setIsThinking(false)
  }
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

    window.setTimeout(() => {
      const fixture = matchQuestionToFixture(question)
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: fixture.simulatedAnswer,
        fixture,
        question,
        createdAt: Date.now(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsThinking(false)
    }, THINKING_DELAY_MS)
  }

  const historyEntries = messages
    .filter((message) => message.role === 'user')
    .map((message) => ({ id: message.id, question: message.text }))

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr_220px]">
      <DocumentLibraryPanel documents={documents} onAddDocument={() => setIsModalOpen(true)} />

      <div className="flex h-[560px] flex-col rounded-xl border border-border-subtle bg-bg-surface p-4">
        <div className="mb-3 rounded-md border border-accent-amber/30 bg-accent-amber/10 px-3 py-2 text-[11px] leading-relaxed text-accent-amber">
          {simulationNotice}
        </div>
        <ChatMessageList messages={messages} isThinking={isThinking} />
        <ChatInput onSend={askQuestion} disabled={isThinking} />
      </div>

      <QuestionHistoryPanel entries={historyEntries} onSelect={askQuestion} />

      {isModalOpen && (
        <AddDocumentModal
          onClose={() => setIsModalOpen(false)}
          onAdd={(document) => setDocuments((prev) => [...prev, document])}
        />
      )}
    </div>
  )
}
