import { PanelRightClose, PanelRightOpen } from 'lucide-react'
import { useContextPanel } from '../../shared/context/ContextPanelContext'

export function ContextPanelToggle() {
  const { isOpen, toggle } = useContextPanel()
  return (
    <button
      onClick={toggle}
      title="Atalho: P"
      className="flex size-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface text-text-secondary hover:text-text-primary"
    >
      {isOpen ? <PanelRightClose size={15} /> : <PanelRightOpen size={15} />}
    </button>
  )
}
