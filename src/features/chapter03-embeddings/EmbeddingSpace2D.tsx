import { motion } from 'framer-motion'
import { embeddingPoints, clusterDefinitions } from '../../content/chapter03/chapter03.embeddingPoints'
import type { QueryPlacement } from './embeddingDemo.engine'
import { EmbeddingPoint } from './EmbeddingPoint'

const clusterColor = (clusterId: string) => clusterDefinitions.find((c) => c.id === clusterId)?.colorVar ?? '#5f6779'

export function EmbeddingSpace2D({ queryPlacement }: { queryPlacement: QueryPlacement | null }) {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-base p-4">
      <svg viewBox="0 0 100 100" className="h-[360px] w-full">
        <rect x={0} y={0} width={100} height={100} fill="none" />
        {embeddingPoints.map((point, i) => (
          <EmbeddingPoint
            key={point.id}
            x={point.x}
            y={point.y}
            color={clusterColor(point.cluster)}
            label={point.label}
            delay={i * 0.02}
          />
        ))}

        {queryPlacement && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.circle
              initial={{ cx: 50, cy: 50 }}
              animate={{ cx: queryPlacement.x, cy: queryPlacement.y }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              r={3}
              fill="none"
              stroke="white"
              strokeWidth={0.6}
              strokeDasharray="1.5 1"
            >
              <title>Sua pergunta</title>
            </motion.circle>
            <motion.circle
              initial={{ cx: 50, cy: 50 }}
              animate={{ cx: queryPlacement.x, cy: queryPlacement.y }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              r={1.4}
              fill="white"
            />
          </motion.g>
        )}
      </svg>

      <div className="mt-3 flex flex-wrap gap-4">
        {clusterDefinitions.map((cluster) => (
          <div key={cluster.id} className="flex items-center gap-1.5 text-xs text-text-secondary">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: cluster.colorVar }} />
            {cluster.label}
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
          <span className="size-2.5 rounded-full border border-white" />
          Sua pergunta
        </div>
      </div>
    </div>
  )
}
