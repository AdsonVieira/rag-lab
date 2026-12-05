import { Handle, Position, type NodeProps } from 'reactflow'

export interface PipelineNodeData {
  name: string
  order: number
  isActive: boolean
}

export function PipelineStepNode({ data }: NodeProps<PipelineNodeData>) {
  return (
    <div
      className={`min-w-[170px] rounded-xl border px-4 py-3 text-center shadow-lg transition-colors ${
        data.isActive
          ? 'border-accent-blue bg-accent-blue/15 shadow-accent-blue/20'
          : 'border-border-strong bg-bg-surface hover:border-accent-blue/50'
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-border-strong" />
      <p className="font-mono text-[10px] text-text-muted">Etapa {data.order + 1}</p>
      <p className={`mt-0.5 text-sm font-semibold ${data.isActive ? 'text-accent-blue' : 'text-text-primary'}`}>
        {data.name}
      </p>
      <Handle type="source" position={Position.Right} className="!bg-border-strong" />
    </div>
  )
}
