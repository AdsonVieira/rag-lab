/** Tira marcação de título e junta espaços. O que sobra é o texto que o chunking vai fatiar. */
export function extractPlainText(raw: string): string {
  return raw
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim()
}
