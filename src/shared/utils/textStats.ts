/** Estimativa aproximada de tokens — nota educativa, não corresponde a um tokenizador real. */
export function estimateTokens(charCount: number): number {
  return Math.max(1, Math.ceil(charCount / 4))
}

export function normalizeForMatch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Conta quantas das `keywords` "batem" com a pergunta. Uma keyword de várias palavras
 * (ex.: "vender ferias") bate se TODAS as suas palavras aparecem na pergunta, em qualquer
 * ordem e não necessariamente adjacentes — não exige substring exata.
 */
export function countKeywordMatches(question: string, keywords: string[]): number {
  const questionWords = new Set(normalizeForMatch(question).split(' ').filter(Boolean))
  return keywords.reduce((total, keyword) => {
    const keywordWords = normalizeForMatch(keyword).split(' ').filter(Boolean)
    if (keywordWords.length === 0) return total
    const allWordsPresent = keywordWords.every((word) => questionWords.has(word))
    return allWordsPresent ? total + 1 : total
  }, 0)
}
