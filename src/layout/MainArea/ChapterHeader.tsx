import { motion } from 'framer-motion'
import type { ChapterMeta } from '../../types/chapter'

const accentClasses: Record<ChapterMeta['accent'], string> = {
  blue: 'text-accent-blue',
  violet: 'text-accent-violet',
  green: 'text-accent-green',
}

export function ChapterHeader({
  chapter,
  kicker,
  title,
  intro,
}: {
  chapter: ChapterMeta
  kicker: string
  title: string
  intro: string
}) {
  return (
    <motion.header
      key={chapter.slug}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mb-8 max-w-3xl"
    >
      <p className={`mb-2 text-xs font-semibold uppercase tracking-[0.15em] ${accentClasses[chapter.accent]}`}>
        Capítulo {String(chapter.order).padStart(2, '0')} · {kicker}
      </p>
      <h1 className="text-balance text-3xl font-bold tracking-tight text-text-primary">{title}</h1>
      <p className="mt-3 text-base leading-relaxed text-text-secondary">{intro}</p>
    </motion.header>
  )
}
