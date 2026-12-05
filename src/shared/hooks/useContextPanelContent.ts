import { useEffect } from 'react'
import { useContextPanel } from '../context/ContextPanelContext'
import type { ContextPanelContent } from '../../types/chapter'

/** Empurra o conteúdo do painel de contexto enquanto o componente estiver montado. */
export function useContextPanelContent(content: ContextPanelContent) {
  const { setContent } = useContextPanel()

  useEffect(() => {
    setContent(content)
    return () => setContent(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content])
}
