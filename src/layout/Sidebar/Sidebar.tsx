import { chaptersMeta } from '../../content/chapters.meta'
import { useProgress } from '../../shared/context/ProgressContext'
import { SidebarLogo } from './SidebarLogo'
import { ProgressBar } from './ProgressBar'
import { ChapterNavItem } from './ChapterNavItem'
import { SidebarFooter } from './SidebarFooter'

export function Sidebar() {
  const { isCompleted, completedCount, totalCount } = useProgress()

  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col gap-6 border-r border-border-subtle bg-bg-surface/60 px-4 py-6">
      <SidebarLogo />
      <ProgressBar completed={completedCount} total={totalCount} />
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {chaptersMeta.map((chapter) => (
          <ChapterNavItem key={chapter.slug} chapter={chapter} completed={isCompleted(chapter.slug)} />
        ))}
      </nav>
      <SidebarFooter />
    </aside>
  )
}
