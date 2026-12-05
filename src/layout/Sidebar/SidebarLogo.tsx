import { FlaskConical } from 'lucide-react'

export function SidebarLogo() {
  return (
    <div className="flex items-center gap-2.5 px-1">
      <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-blue to-accent-violet">
        <FlaskConical size={18} className="text-white" />
      </div>
      <div className="leading-tight">
        <p className="text-sm font-bold tracking-tight text-text-primary">RAG LAB</p>
        <p className="text-[11px] text-text-muted">RAG na prática</p>
      </div>
    </div>
  )
}
