import type { PipelineStepDef } from '../../types/pipeline'

const COLUMN_WIDTH = 230
const ROW_HEIGHT = 140

export function toFlowPosition(step: PipelineStepDef): { x: number; y: number } {
  return { x: step.position.x * COLUMN_WIDTH, y: step.position.y * ROW_HEIGHT }
}
