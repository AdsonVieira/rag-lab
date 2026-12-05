import { motion } from 'framer-motion'
import type { Chunk } from '../../types/chunking'
import { estimateTokens } from '../../shared/utils/textStats'

export function ChunkCard({ chunk }: { chunk: Chunk }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: chunk.index * 0.03 }}
      className="rounded-lg border border-border-subtle bg-bg-surface p-4"
    >
      <div className="mb-2 flex items-center justify-between text-xs text-text-muted">
        <span className="font-mono font-semibold text-accent-blue">Chunk {chunk.index}</span>
        <span>
          {chunk.charCount} chars · ~{estimateTokens(chunk.charCount)} tokens (estimado)
        </span>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">{chunk.text}</p>
      {chunk.overlapWithPrevious > 0 && (
        <p className="mt-2 text-xs text-accent-amber">↑ {chunk.overlapWithPrevious} chars de overlap com o chunk anterior</p>
      )}
    </motion.div>
  )
}
