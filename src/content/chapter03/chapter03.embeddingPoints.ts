import type { ClusterDefinition, EmbeddingPointData } from '../../types/embeddings'

/**
 * Coordenadas ILUSTRATIVAS, fixas manualmente — não são geradas por um modelo de
 * embeddings real. Servem apenas para ensinar o conceito de proximidade semântica
 * entre frases: frases com significado parecido ficam visualmente próximas.
 */
export const embeddingPoints: EmbeddingPointData[] = [
  { id: 'p1', label: 'Como faço para solicitar férias?', cluster: 'ferias', x: 22, y: 28 },
  { id: 'p2', label: 'Qual é o procedimento para tirar férias?', cluster: 'ferias', x: 28, y: 22 },
  { id: 'p3', label: 'Posso vender parte das minhas férias?', cluster: 'ferias', x: 18, y: 36 },
  { id: 'p4', label: 'Quantos dias de férias eu tenho por ano?', cluster: 'ferias', x: 32, y: 32 },

  { id: 'p5', label: 'Qual é o prazo para pedir reembolso?', cluster: 'reembolso', x: 72, y: 24 },
  { id: 'p6', label: 'Como envio a nota fiscal da viagem?', cluster: 'reembolso', x: 78, y: 30 },
  { id: 'p7', label: 'Despesas de alimentação são reembolsáveis?', cluster: 'reembolso', x: 68, y: 34 },
  { id: 'p8', label: 'Quanto tempo leva para o reembolso cair?', cluster: 'reembolso', x: 80, y: 20 },

  { id: 'p9', label: 'Com que frequência troco minha senha?', cluster: 'seguranca', x: 48, y: 72 },
  { id: 'p10', label: 'A empresa exige autenticação em dois fatores?', cluster: 'seguranca', x: 54, y: 78 },
  { id: 'p11', label: 'Posso usar meu notebook pessoal no trabalho?', cluster: 'seguranca', x: 42, y: 80 },
  { id: 'p12', label: 'O que fazer se eu perder o crachá?', cluster: 'seguranca', x: 56, y: 68 },

  { id: 'p13', label: 'Qual é a previsão do tempo amanhã?', cluster: 'outros', x: 50, y: 48 },
]

export const clusterDefinitions: ClusterDefinition[] = [
  { id: 'ferias', label: 'Férias', colorVar: 'var(--color-accent-blue)' },
  { id: 'reembolso', label: 'Reembolso', colorVar: 'var(--color-accent-violet)' },
  { id: 'seguranca', label: 'Segurança', colorVar: 'var(--color-accent-green)' },
  { id: 'outros', label: 'Fora do escopo', colorVar: 'var(--color-text-muted)' },
]
