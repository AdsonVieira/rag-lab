import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '../../shared/components/Button'
import type { DocumentFixture } from '../../types/chatbot'

interface Props {
  onClose: () => void
  onAdd: (document: DocumentFixture) => void
}

export function AddDocumentModal({ onClose, onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const canSubmit = title.trim().length > 0 && content.trim().length > 0

  const handleSubmit = () => {
    if (!canSubmit) return
    onAdd({
      id: `custom-${Date.now()}`,
      title: title.trim(),
      fileName: `${title.trim().toLowerCase().replace(/\s+/g, '-')}.md`,
      category: 'personalizado',
      content: content.trim(),
    })
    onClose()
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
            Perguntas sobre este documento usarão a resposta padrão de "não encontrado", já que a simulação responde
            apenas com base em fixtures pré-preparadas.
          </p>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={!canSubmit}>
            Adicionar
          </Button>
        </div>
      </div>
    </div>
  )
}
