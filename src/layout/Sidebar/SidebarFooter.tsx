import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { useProgress } from '../../shared/context/ProgressContext'
import { KeyboardShortcutHint } from '../../shared/components/KeyboardShortcutHint'

export function SidebarFooter() {
  const { resetAll } = useProgress()
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="space-y-4 border-t border-border-subtle pt-4">
      <KeyboardShortcutHint />
      {confirming ? (
        <div className="flex items-center gap-2 px-1">
          <button
            onClick={() => {
              resetAll()
              setConfirming(false)
            }}
            className="flex-1 rounded-md bg-accent-red/15 px-2 py-1.5 text-xs font-medium text-accent-red hover:bg-accent-red/25"
          >
            Confirmar
          </button>
          <button
            onClick={() => setConfirming(false)}
            className="flex-1 rounded-md bg-bg-overlay px-2 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            Cancelar
          </button>
        </div>
      ) : (
        <button
          onClick={() => setConfirming(true)}
          className="flex w-full items-center gap-2 rounded-md px-1 py-1 text-xs text-text-muted hover:text-accent-red"
        >
          <RotateCcw size={13} />
          Resetar progresso da aula
        </button>
      )}
    </div>
  )
}
