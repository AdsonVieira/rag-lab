import { useEffect, useRef } from 'react'
import type { ChatMessage } from '../../types/chatbot'
import { ChatMessageBubble } from './ChatMessageBubble'

export function ChatMessageList({ messages, isThinking }: { messages: ChatMessage[]; isThinking: boolean }) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, isThinking])

  if (messages.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-text-muted">
        <p className="text-sm">Faça uma pergunta sobre reembolso, férias ou segurança para começar.</p>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-4 overflow-y-auto px-1 py-2">
      {messages.map((message) => (
        <ChatMessageBubble key={message.id} message={message} />
      ))}
      {isThinking && (
        <div className="flex items-center gap-2 pl-10 text-xs text-text-muted">
          <span className="flex gap-1">
            <span className="size-1.5 animate-bounce rounded-full bg-text-muted [animation-delay:-0.3s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-text-muted [animation-delay:-0.15s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-text-muted" />
          </span>
          processando (simulado)...
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
