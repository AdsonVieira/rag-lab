import { History } from 'lucide-react'
import { Card } from '../../shared/components/Card'

interface HistoryEntry {
  id: string
  question: string
}

export function QuestionHistoryPanel({
  entries,
  onSelect,
}: {
  entries: HistoryEntry[]
  onSelect: (question: string) => void
}) {
  return (
    <Card className="flex h-full flex-col gap-3">
      <div className="flex items-center gap-2">
        <History size={15} className="text-text-muted" />
        <p className="text-sm font-semibold text-text-primary">Histórico</p>
      </div>

      {entries.length === 0 ? (
        <p className="text-xs text-text-muted">Suas perguntas aparecerão aqui.</p>
      ) : (
        <div className="flex-1 space-y-1.5 overflow-y-auto">
          {entries.map((entry) => (
            <button
              key={entry.id}
              onClick={() => onSelect(entry.question)}
              className="w-full truncate rounded-md px-2.5 py-1.5 text-left text-xs text-text-secondary hover:bg-bg-overlay hover:text-text-primary"
              title={entry.question}
            >
              {entry.question}
            </button>
          ))}
        </div>
      )}
    </Card>
  )
}
