interface ShortcutEntry {
  keys: string
  description: string
}

const SHORTCUTS: ShortcutEntry[] = [
  { keys: '← →', description: 'Navegar entre capítulos' },
  { keys: '1–6', description: 'Ir direto ao capítulo' },
  { keys: 'C', description: 'Marcar como concluído' },
  { keys: 'R', description: 'Reiniciar simulação' },
  { keys: 'P', description: 'Abrir/fechar painel' },
]

export function KeyboardShortcutHint() {
  return (
    <div className="space-y-1.5 px-1">
      {SHORTCUTS.map((shortcut) => (
        <div key={shortcut.keys} className="flex items-center justify-between text-xs">
          <span className="text-text-muted">{shortcut.description}</span>
          <kbd className="rounded border border-border-strong bg-bg-overlay px-1.5 py-0.5 font-mono text-[11px] text-text-secondary">
            {shortcut.keys}
          </kbd>
        </div>
      ))}
    </div>
  )
}
