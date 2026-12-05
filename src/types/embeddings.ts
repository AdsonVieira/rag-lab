export type ClusterId = 'reembolso' | 'ferias' | 'seguranca' | 'outros'

export interface EmbeddingPointData {
  id: string
  label: string
  cluster: ClusterId
  x: number
  y: number
}

export interface ClusterDefinition {
  id: ClusterId
  label: string
  colorVar: string
}
