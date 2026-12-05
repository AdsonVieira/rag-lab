import type { ClusterId } from '../../types/embeddings'
import { deterministicJitter } from '../../shared/utils/seededRandom'
import { normalizeForMatch } from '../../shared/utils/textStats'
import { embeddingPoints } from '../../content/chapter03/chapter03.embeddingPoints'

/**
 * Matching por palavras-chave — NÃO é um cálculo real de embeddings.
 * Serve apenas para posicionar ilustrativamente a pergunta do usuário perto
 * do cluster temático mais provável.
 */
const CLUSTER_KEYWORDS: Record<ClusterId, string[]> = {
  ferias: ['feria', 'descanso', 'folga', 'ferias'],
  reembolso: ['reembolso', 'reembolsar', 'viagem', 'nota fiscal', 'despesa', 'dinheiro de volta', 'comprovante'],
  seguranca: ['senha', 'seguranca', 'autenticacao', 'crachá', 'crache', 'acesso', 'notebook', 'dispositivo'],
  outros: [],
}

const CLUSTER_CENTERS: Record<ClusterId, { x: number; y: number }> = {
  ferias: { x: 25, y: 29 },
  reembolso: { x: 75, y: 27 },
  seguranca: { x: 50, y: 75 },
  outros: { x: 50, y: 48 },
}

export interface QueryPlacement {
  cluster: ClusterId
  x: number
  y: number
  matchedKeyword: string | null
}

function questionMatchesKeyword(normalizedQuestion: string, keyword: string): boolean {
  const keywordWords = normalizeForMatch(keyword).split(' ').filter(Boolean)
  if (keywordWords.length <= 1) {
    // Palavra única: aceita correspondência por substring (pega variações como "feria"/"ferias").
    return normalizedQuestion.includes(keywordWords[0] ?? '')
  }
  // Frase-chave: todas as palavras precisam aparecer na pergunta, em qualquer ordem.
  return keywordWords.every((word) => normalizedQuestion.includes(word))
}

export function placeQueryPoint(question: string): QueryPlacement {
  const normalized = normalizeForMatch(question)

  let bestCluster: ClusterId = 'outros'
  let matchedKeyword: string | null = null

  for (const [cluster, keywords] of Object.entries(CLUSTER_KEYWORDS) as [ClusterId, string[]][]) {
    const found = keywords.find((keyword) => questionMatchesKeyword(normalized, keyword))
    if (found) {
      bestCluster = cluster
      matchedKeyword = found
      break
    }
  }

  const center = CLUSTER_CENTERS[bestCluster]
  const jitter = deterministicJitter(question || 'vazio', 9)

  return {
    cluster: bestCluster,
    x: Math.min(96, Math.max(4, center.x + jitter.dx)),
    y: Math.min(96, Math.max(4, center.y + jitter.dy)),
    matchedKeyword,
  }
}

export function getPointsByCluster(cluster: ClusterId) {
  return embeddingPoints.filter((point) => point.cluster === cluster)
}
