import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { ContextPanelContent } from '../../types/chapter'

interface ContextPanelContextValue {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
  content: ContextPanelContent | null
  setContent: (content: ContextPanelContent | null) => void
}

const ContextPanelContext = createContext<ContextPanelContextValue | null>(null)

export function ContextPanelProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(true)
  const [content, setContent] = useState<ContextPanelContent | null>(null)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

  const value = useMemo<ContextPanelContextValue>(
    () => ({ isOpen, open, close, toggle, content, setContent }),
    [isOpen, open, close, toggle, content],
  )

  return <ContextPanelContext.Provider value={value}>{children}</ContextPanelContext.Provider>
}

export function useContextPanel(): ContextPanelContextValue {
  const ctx = useContext(ContextPanelContext)
  if (!ctx) throw new Error('useContextPanel deve ser usado dentro de ContextPanelProvider')
  return ctx
}
