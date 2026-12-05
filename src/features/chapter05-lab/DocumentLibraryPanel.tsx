import { FilePlus2, FileText } from 'lucide-react'
import type { DocumentFixture } from '../../types/chatbot'
import { Card } from '../../shared/components/Card'
import { Badge } from '../../shared/components/Badge'

const categoryTone = {
  reembolso: 'violet',
  ferias: 'blue',
  seguranca: 'green',
  personalizado: 'amber',
} as const

export function DocumentLibraryPanel({
  documents,
  onAddDocument,
}: {
  documents: DocumentFixture[]
  onAddDocument: () => void
}) {
  return (
    <Card className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-text-primary">Documentos</p>
        <span className="text-xs text-text-muted">{documents.length}</span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {documents.map((doc) => (
          <div key={doc.id} className="flex items-start gap-2.5 rounded-lg border border-border-subtle bg-bg-base p-3">
            <FileText size={15} className="mt-0.5 shrink-0 text-text-muted" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-text-primary">{doc.title}</p>
              <p className="truncate font-mono text-[11px] text-text-muted">{doc.fileName}</p>
            </div>
            <Badge tone={categoryTone[doc.category]}>{doc.category}</Badge>
          </div>
        ))}
      </div>

      <button
        onClick={onAddDocument}
        className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong py-2 text-xs font-medium text-text-secondary hover:border-accent-blue/50 hover:text-accent-blue"
      >
        <FilePlus2 size={14} />
        Adicionar documento
      </button>
    </Card>
  )
}
