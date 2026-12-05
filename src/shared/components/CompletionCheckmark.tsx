import { Check } from 'lucide-react'
import { motion } from 'framer-motion'

export function CompletionCheckmark({ completed }: { completed: boolean }) {
  if (!completed) {
    return <span className="block size-4 rounded-full border border-border-strong" />
  }
  return (
    <motion.span
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex size-4 items-center justify-center rounded-full bg-accent-green"
    >
      <Check size={11} strokeWidth={3} className="text-bg-base" />
    </motion.span>
  )
}
