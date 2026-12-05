import { motion } from 'framer-motion'

export function EmbeddingPoint({
  x,
  y,
  color,
  label,
  highlighted,
  delay = 0,
}: {
  x: number
  y: number
  color: string
  label: string
  highlighted?: boolean
  delay?: number
}) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
    >
      <circle
        cx={x}
        cy={y}
        r={highlighted ? 2.6 : 1.8}
        fill={color}
        stroke={highlighted ? 'white' : 'none'}
        strokeWidth={highlighted ? 0.4 : 0}
      >
        <title>{label}</title>
      </circle>
    </motion.g>
  )
}
