import { useMemo, useState } from 'react'
import { SplitSquareHorizontal } from 'lucide-react'
import { defaultChunkConfig, reembolsoPolicyText } from '../../content/chapter02/chapter02.sourceDocs'
import type { ChunkConfig } from '../../types/chunking'
import { Button } from '../../shared/components/Button'
import { useResettableSimulation } from '../../shared/hooks/useResettableSimulation'
import { chunkText } from './chunking.engine'
import { ChunkSizeOverlapControls } from './ChunkSizeOverlapControls'
import { SourceTextViewer } from './SourceTextViewer'
import { ChunkList } from './ChunkList'

export function ChunkingPlayground() {
  const [config, setConfig] = useState<ChunkConfig>(defaultChunkConfig)
  const [hasDivided, setHasDivided] = useState(false)

  const chunks = useMemo(() => chunkText(reembolsoPolicyText, config), [config])

  const handleReset = () => {
    setConfig(defaultChunkConfig)
    setHasDivided(false)
  }

  useResettableSimulation(handleReset)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_1fr]">
        <ChunkSizeOverlapControls config={config} onChange={setConfig} onReset={handleReset} />
        <SourceTextViewer source={reembolsoPolicyText} chunks={hasDivided ? chunks : []} />
      </div>

      {!hasDivided ? (
        <Button variant="primary" icon={<SplitSquareHorizontal size={16} />} onClick={() => setHasDivided(true)}>
          Dividir documento
        </Button>
      ) : (
        <ChunkList chunks={chunks} />
      )}
    </div>
  )
}
