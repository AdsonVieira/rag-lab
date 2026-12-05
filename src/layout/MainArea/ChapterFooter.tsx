import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { chapterPath, getChapterByOrder } from '../../content/chapters.meta'
import type { ChapterMeta } from '../../types/chapter'
import { useProgress } from '../../shared/context/ProgressContext'
import { Button } from '../../shared/components/Button'

export function ChapterFooter({ chapter }: { chapter: ChapterMeta }) {
  const { isCompleted, toggleCompleted } = useProgress()
  const previous = getChapterByOrder(chapter.order - 1)
  const next = getChapterByOrder(chapter.order + 1)
  const completed = isCompleted(chapter.slug)

  return (
    <div className="mt-12 flex items-center justify-between border-t border-border-subtle pt-6">
      {previous ? (
        <Link to={chapterPath(previous.slug)}>
          <Button variant="ghost" icon={<ArrowLeft size={15} />}>
            {previous.shortTitle}
          </Button>
        </Link>
      ) : (
        <span />
      )}

      <Button
        variant={completed ? 'secondary' : 'primary'}
        icon={<Check size={15} />}
        onClick={() => toggleCompleted(chapter.slug)}
      >
        {completed ? 'Capítulo concluído' : 'Marcar como concluído'}
      </Button>

      {next ? (
        <Link to={chapterPath(next.slug)}>
          <Button variant="ghost" icon={<ArrowRight size={15} />} className="flex-row-reverse">
            {next.shortTitle}
          </Button>
        </Link>
      ) : (
        <span />
      )}
    </div>
  )
}
