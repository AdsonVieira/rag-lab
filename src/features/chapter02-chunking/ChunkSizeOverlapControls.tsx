import { Slider } from '../../shared/components/Slider'
import { Card } from '../../shared/components/Card'
import { ResetButton } from '../../shared/components/ResetButton'
import type { ChunkConfig } from '../../types/chunking'

interface Props {
  config: ChunkConfig
  onChange: (config: ChunkConfig) => void
  onReset: () => void
}

export function ChunkSizeOverlapControls({ config, onChange, onReset }: Props) {
  const maxOverlap = Math.max(0, config.chunkSize - 10)

  return (
    <Card className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-text-primary">Parâmetros de chunking</p>
        <ResetButton onClick={onReset} />
      </div>
      <Slider
        label="Tamanho do chunk"
        value={config.chunkSize}
        min={50}
        max={500}
        step={10}
        unit=" chars"
        onChange={(chunkSize) =>
          onChange({ chunkSize, overlap: Math.min(config.overlap, Math.max(0, chunkSize - 10)) })
        }
      />
      <Slider
        label="Overlap entre chunks"
        value={config.overlap}
        min={0}
        max={maxOverlap}
        step={5}
        unit=" chars"
        onChange={(overlap) => onChange({ ...config, overlap })}
      />
    </Card>
  )
}
