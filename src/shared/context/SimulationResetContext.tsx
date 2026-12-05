import { createContext, useCallback, useContext, useMemo, useRef, type ReactNode } from 'react'

interface SimulationResetContextValue {
  registerResetHandler: (handler: () => void) => () => void
  triggerReset: () => void
}

const SimulationResetContext = createContext<SimulationResetContextValue | null>(null)

export function SimulationResetProvider({ children }: { children: ReactNode }) {
  const handlerRef = useRef<(() => void) | null>(null)

  const registerResetHandler = useCallback((handler: () => void) => {
    handlerRef.current = handler
    return () => {
      if (handlerRef.current === handler) handlerRef.current = null
    }
  }, [])

  const triggerReset = useCallback(() => {
    handlerRef.current?.()
  }, [])

  const value = useMemo(() => ({ registerResetHandler, triggerReset }), [registerResetHandler, triggerReset])

  return <SimulationResetContext.Provider value={value}>{children}</SimulationResetContext.Provider>
}

export function useSimulationReset(): SimulationResetContextValue {
  const ctx = useContext(SimulationResetContext)
  if (!ctx) throw new Error('useSimulationReset deve ser usado dentro de SimulationResetProvider')
  return ctx
}
