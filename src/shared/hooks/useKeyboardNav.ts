import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { chapterPath, chaptersMeta, getChapterByOrder } from '../../content/chapters.meta'
import { useContextPanel } from '../context/ContextPanelContext'
import { useProgress } from '../context/ProgressContext'
import { useSimulationReset } from '../context/SimulationResetContext'

const DIGIT_KEYS = new Set(['1', '2', '3', '4', '5', '6', '7', '8', '9'])

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || target.isContentEditable
}

export function useKeyboardNav(currentSlug: string | undefined) {
  const navigate = useNavigate()
  const { toggle: toggleContextPanel } = useContextPanel()
  const { toggleCompleted } = useProgress()
  const { triggerReset } = useSimulationReset()

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (isTypingTarget(event.target) || event.metaKey || event.ctrlKey || event.altKey) return

      const currentChapter = chaptersMeta.find((chapter) => chapter.slug === currentSlug)
      const currentOrder = currentChapter?.order ?? 1

      switch (event.key) {
        case 'ArrowRight':
        case 'j': {
          const next = getChapterByOrder(currentOrder + 1)
          if (next) navigate(chapterPath(next.slug))
          break
        }
        case 'ArrowLeft':
        case 'k': {
          const previous = getChapterByOrder(currentOrder - 1)
          if (previous) navigate(chapterPath(previous.slug))
          break
        }
        case 'c': {
          if (currentChapter) {
            event.preventDefault()
            toggleCompleted(currentChapter.slug)
          }
          break
        }
        case 'r': {
          event.preventDefault()
          triggerReset()
          break
        }
        case 'p': {
          event.preventDefault()
          toggleContextPanel()
          break
        }
        default: {
          if (DIGIT_KEYS.has(event.key)) {
            const digit = Number(event.key)
            if (digit <= chaptersMeta.length) {
              const target = getChapterByOrder(digit)
              if (target) navigate(chapterPath(target.slug))
            }
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlug, navigate, toggleContextPanel, toggleCompleted, triggerReset])
}
