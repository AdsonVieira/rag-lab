import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter02Content: ChapterContent = {
  kicker: 'Preparando o conhecimento',
  title: 'Como transformar documentos em conhecimento consultável?',
  intro:
    'Antes de qualquer busca acontecer, o documento precisa ser quebrado em pedaços menores — os chunks. Essa divisão é o que permite recuperar apenas o trecho relevante para uma pergunta, em vez do documento inteiro.',
}

export const pipelineSteps = [
  { id: 'original', label: 'Documento original' },
  { id: 'extraction', label: 'Extração do texto' },
  { id: 'chunking', label: 'Divisão em chunks' },
  { id: 'prepared', label: 'Fragmentos preparados' },
]

export const contextPanelContent: ContextPanelContent = {
  concept:
    'Chunking é o processo de dividir um documento longo em trechos menores (chunks), de forma que cada um possa ser buscado e recuperado de forma independente.',
  whatIsHappening:
    'O texto da Política de Reembolso é dividido em pedaços de tamanho fixo (em caracteres). O overlap garante que uma frase cortada no limite de um chunk ainda apareça completa no chunk seguinte.',
  whyThisStep:
    'Se enviássemos o documento inteiro para o modelo em toda pergunta, gastaríamos contexto e dinheiro à toa — e muitas vezes passaríamos do limite de tokens do modelo. Chunks pequenos e bem recortados tornam a busca precisa e barata.',
  practicalExample:
    'Reduza o tamanho do chunk para um valor muito pequeno e observe frases sendo cortadas ao meio — esse é exatamente o problema explorado no Capítulo 6.',
  relatedCode: {
    language: 'javascript',
    code: `function chunkText(source, { chunkSize, overlap }) {
  const step = Math.max(1, chunkSize - overlap)
  const chunks = []
  let start = 0

  while (start < source.length) {
    const end = Math.min(start + chunkSize, source.length)
    chunks.push(source.slice(start, end))
    if (end === source.length) break
    start += step
  }

  return chunks
}`,
  },
}
