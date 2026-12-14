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
