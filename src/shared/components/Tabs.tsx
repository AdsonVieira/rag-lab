interface TabOption {
  id: string
  label: string
}

interface TabsProps {
  options: TabOption[]
  activeId: string
  onChange: (id: string) => void
}

export function Tabs({ options, activeId, onChange }: TabsProps) {
  return (
    <div className="inline-flex gap-1 rounded-lg border border-border-subtle bg-bg-surface p-1">
      {options.map((option) => {
        const isActive = option.id === activeId
        return (
          <button
            key={option.id}
            onClick={() => onChange(option.id)}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isActive ? 'bg-accent-blue text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
