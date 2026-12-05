/** PRNG determinístico (mulberry32) — mesma seed sempre gera a mesma sequência. */
export function mulberry32(seed: number): () => number {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Converte uma string em uma seed numérica estável. */
export function hashStringToSeed(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (Math.imul(31, hash) + value.charCodeAt(i)) | 0
  }
  return hash
}

/** Jitter determinístico de até `magnitude` a partir de um texto (ex.: pergunta digitada). */
export function deterministicJitter(text: string, magnitude: number): { dx: number; dy: number } {
  const rand = mulberry32(hashStringToSeed(text))
  return {
    dx: (rand() - 0.5) * 2 * magnitude,
    dy: (rand() - 0.5) * 2 * magnitude,
  }
}
