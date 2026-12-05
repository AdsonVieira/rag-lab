import type { ReactNode } from 'react'
import type { ChapterMeta } from '../../types/chapter'
import { ChapterHeader } from './ChapterHeader'
import { ChapterFooter } from './ChapterFooter'

interface MainAreaProps {
  chapter: ChapterMeta
  kicker: string
  title: string
  intro: string
  children: ReactNode
}

export function MainArea({ chapter, kicker, title, intro, children }: MainAreaProps) {
  return (
    <main className="h-full flex-1 overflow-y-auto px-10 py-8">
      <ChapterHeader chapter={chapter} kicker={kicker} title={title} intro={intro} />
      <div className="max-w-5xl space-y-8">{children}</div>
      <div className="max-w-5xl">
        <ChapterFooter chapter={chapter} />
      </div>
    </main>
  )
}
