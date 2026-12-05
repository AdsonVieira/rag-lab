import { FileText } from 'lucide-react'

export function SourceAttributionTag({ documentTitle }: { documentTitle: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-overlay px-2 py-1 text-xs text-text-secondary">
      <FileText size={12} className="text-accent-blue" />
      Fonte: {documentTitle}
    </span>
  )
}
