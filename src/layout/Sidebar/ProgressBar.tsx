export function ProgressBar({ completed, total }: { completed: number; total: number }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)
  return (
    <div className="px-1">
      <div className="mb-1.5 flex items-center justify-between text-xs text-text-muted">
        <span>Progresso da aula</span>
        <span className="font-mono text-text-secondary">
          {completed}/{total}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-overlay">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-green transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
