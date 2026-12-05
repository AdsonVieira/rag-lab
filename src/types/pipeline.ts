export type PipelineFlowKind = 'ingestion' | 'query'

export interface PipelineStepDef {
  id: string
  flow: PipelineFlowKind
  order: number
  name: string
  responsibility: string
  input: string
  output: string
  explanation: string
  codeExample: string
  position: { x: number; y: number }
}
