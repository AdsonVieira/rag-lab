import { Bot, User } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ChatMessage } from '../../types/chatbot'
import { SourceAttributionTag } from './SourceAttributionTag'
import { HowAIAnsweredPanel } from './HowAIAnsweredPanel'

export function ChatMessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      <div
        className={`flex size-7 shrink-0 items-center justify-center rounded-full ${
          isUser ? 'bg-accent-blue/20 text-accent-blue' : 'bg-accent-violet/20 text-accent-violet'
        }`}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </div>

      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1.5`}>
        <div
          className={`rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser ? 'bg-accent-blue text-white' : 'border border-border-subtle bg-bg-surface text-text-primary'
          }`}
        >
          {message.text}
        </div>

        {!isUser && message.trace && (
          <>
            <div className="flex flex-wrap items-center gap-1.5">
              {[...new Map(message.trace.chunks.map((chunk) => [chunk.documentId, chunk.documentTitle])).entries()].map(
                ([documentId, documentTitle]) => (
                  <SourceAttributionTag key={documentId} documentTitle={documentTitle} />
                ),
              )}
            </div>
            <div className="w-full">
              <HowAIAnsweredPanel trace={message.trace} question={message.question ?? ''} />
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}
