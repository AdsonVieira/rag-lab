import { useState } from 'react'
import { Send } from 'lucide-react'

export function ChatInput({ onSend, disabled }: { onSend: (question: string) => void; disabled: boolean }) {
  const [value, setValue] = useState('')

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
  }

  return (
    <div className="flex gap-2 border-t border-border-subtle pt-3">
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => event.key === 'Enter' && handleSend()}
        placeholder="Pergunte sobre reembolso, férias ou segurança..."
        className="flex-1 rounded-lg border border-border-subtle bg-bg-base px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none"
      />
      <button
        onClick={handleSend}
        disabled={disabled || !value.trim()}
        className="flex items-center justify-center rounded-lg bg-accent-blue px-4 text-white transition-colors hover:bg-accent-blue-dim disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Send size={16} />
      </button>
    </div>
  )
}
