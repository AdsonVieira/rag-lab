import { useMemo, useState } from 'react'
import ReactFlow, { Background, BackgroundVariant, type Edge, type Node } from 'reactflow'
import 'reactflow/dist/style.css'
import { pipelineSteps } from '../../content/chapter04/chapter04.pipelineSteps'
import type { PipelineFlowKind, PipelineStepDef } from '../../types/pipeline'
import { PipelineStepNode, type PipelineNodeData } from './PipelineStepNode'
import { StepDetailDrawer } from './StepDetailDrawer'
import { toFlowPosition } from './pipelineLayout'

const nodeTypes = { pipelineStep: PipelineStepNode }

export function PipelineFlow({ flow }: { flow: PipelineFlowKind }) {
  const steps = useMemo(
    () => pipelineSteps.filter((step) => step.flow === flow).sort((a, b) => a.order - b.order),
    [flow],
  )
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const selectedStep: PipelineStepDef | null = selectedIndex === null ? null : steps[selectedIndex]

  const nodes: Node<PipelineNodeData>[] = useMemo(
    () =>
      steps.map((step, index) => ({
        id: step.id,
        type: 'pipelineStep',
        position: toFlowPosition(step),
        data: { name: step.name, order: step.order, isActive: index === selectedIndex },
        draggable: false,
      })),
    [steps, selectedIndex],
  )

  const edges: Edge[] = useMemo(
    () =>
      steps.slice(1).map((step, i) => ({
        id: `${steps[i].id}-${step.id}`,
        source: steps[i].id,
        target: step.id,
        animated: true,
        style: { stroke: 'var(--color-accent-blue)', strokeWidth: 1.5 },
      })),
    [steps],
  )

  return (
    <div className="relative h-[420px] overflow-hidden rounded-xl border border-border-subtle bg-bg-base">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={(_, node) => setSelectedIndex(steps.findIndex((s) => s.id === node.id))}
        nodesDraggable={false}
        nodesConnectable={false}
        zoomOnScroll={false}
        panOnScroll
        fitView
        fitViewOptions={{ padding: 0.3 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={18} size={1} color="var(--color-border-subtle)" />
      </ReactFlow>

      <StepDetailDrawer
        step={selectedStep}
        onClose={() => setSelectedIndex(null)}
        onPrevious={() => setSelectedIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
        onNext={() => setSelectedIndex((i) => (i !== null && i < steps.length - 1 ? i + 1 : i))}
        hasPrevious={selectedIndex !== null && selectedIndex > 0}
        hasNext={selectedIndex !== null && selectedIndex < steps.length - 1}
      />
    </div>
  )
}
