import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { chaptersMeta } from '../../content/chapters.meta'

const STORAGE_KEY = 'rag-lab:progress'

function readStoredProgress(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
  } catch {
    return {}
  }
}

function writeStoredProgress(value: Record<string, boolean>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // modo anônimo ou storage indisponível — falha silenciosamente
  }
}

interface ProgressContextValue {
  completed: Record<string, boolean>
  isCompleted: (slug: string) => boolean
  toggleCompleted: (slug: string) => void
  markCompleted: (slug: string) => void
  resetAll: () => void
  completedCount: number
  totalCount: number
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => readStoredProgress())

  const isCompleted = useCallback((slug: string) => Boolean(completed[slug]), [completed])

  const toggleCompleted = useCallback((slug: string) => {
    setCompleted((prev) => {
      const next = { ...prev, [slug]: !prev[slug] }
      writeStoredProgress(next)
      return next
    })
  }, [])

  const markCompleted = useCallback((slug: string) => {
    setCompleted((prev) => {
      if (prev[slug]) return prev
      const next = { ...prev, [slug]: true }
      writeStoredProgress(next)
      return next
    })
  }, [])

  const resetAll = useCallback(() => {
    setCompleted({})
    writeStoredProgress({})
  }, [])

  const value = useMemo<ProgressContextValue>(
    () => ({
      completed,
      isCompleted,
      toggleCompleted,
      markCompleted,
      resetAll,
      completedCount: Object.values(completed).filter(Boolean).length,
      totalCount: chaptersMeta.length,
    }),
    [completed, isCompleted, toggleCompleted, markCompleted, resetAll],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress deve ser usado dentro de ProgressProvider')
  return ctx
}
