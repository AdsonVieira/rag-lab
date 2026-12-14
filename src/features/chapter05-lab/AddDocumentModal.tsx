import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '../../shared/components/Button'
import { addDocument } from './chatApi'

interface Props {
  onClose: () => void
  onAdded: () => void
}

export function AddDocumentModal({ onClose, onAdded }: Props) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canSubmit = title.trim().length > 0 && content.trim().length > 0 && !isSaving

  const handleSubmit = () => {
    if (!canSubmit) return
    setIsSaving(true)
    setError(null)
    void addDocument({ title: title.trim(), content: content.trim() })
      .then(() => {
        onAdded()
        onClose()
      })
      .catch((caught: unknown) => {
        setError(caught instanceof Error ? caught.message : 'Não foi possível adicionar o documento.')
        setIsSaving(false)
      })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6" onClick={onClose}>
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg rounded-xl border border-border-subtle bg-bg-surface p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-text-primary">Adicionar documento</h3>
          <button onClick={onClose} className="text-text-muted hover:text-text-primary">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-text-secondary">Título do documento</label>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex.: Política de Home Office"
              className="w-full rounded-lg border border-border-subtle bg-bg-base px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-text-secondary">Conteúdo (Markdown ou texto simples)</label>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={6}
              placeholder="Cole aqui o texto do documento..."
              className="w-full resize-none rounded-lg border border-border-subtle bg-bg-base px-3 py-2 font-mono text-xs text-text-primary placeholder:text-text-muted focus:border-accent-blue focus:outline-none"
            />
          </div>
          <p className="text-xs text-text-muted">
            O texto fica na memória do servidor até você reiniciar a simulação ou o processo da API. As próximas
            perguntas já usam esse conteúdo, junto com os documentos da aula.
          </p>
          {error && <p className="text-xs text-accent-amber">{error}</p>}
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={!canSubmit}>
            {isSaving ? 'Adicionando...' : 'Adicionar'}
          </Button>
        </div>
      </div>
    </div>
  )
}
