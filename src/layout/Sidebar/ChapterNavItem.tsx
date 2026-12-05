import { NavLink } from 'react-router-dom'
import type { ChapterMeta } from '../../types/chapter'
import { chapterPath } from '../../content/chapters.meta'
import { CompletionCheckmark } from '../../shared/components/CompletionCheckmark'

const accentTextClasses: Record<ChapterMeta['accent'], string> = {
  blue: 'text-accent-blue',
  violet: 'text-accent-violet',
  green: 'text-accent-green',
}

export function ChapterNavItem({ chapter, completed }: { chapter: ChapterMeta; completed: boolean }) {
  return (
    <NavLink
      to={chapterPath(chapter.slug)}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
          isActive
            ? 'bg-bg-overlay text-text-primary'
            : 'text-text-secondary hover:bg-bg-surface hover:text-text-primary'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`font-mono text-xs ${isActive ? accentTextClasses[chapter.accent] : 'text-text-muted'}`}
          >
            {String(chapter.order).padStart(2, '0')}
          </span>
          <span className="flex-1 truncate">{chapter.shortTitle}</span>
          <CompletionCheckmark completed={completed} />
        </>
      )}
    </NavLink>
  )
}
