import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter03Content: ChapterContent = {
  kicker: 'Embeddings e busca semântica',
  title: 'Como a IA consegue encontrar informações pelo significado?',
  intro:
    'Duas frases podem usar palavras completamente diferentes e ainda assim significar a mesma coisa. Embeddings são a técnica que permite a um computador perceber essa proximidade de significado — não apenas de palavras.',
}

export const retrievalFlowSteps = [
  { id: 'chunk', label: 'Chunk' },
  { id: 'chunk-embedding', label: 'Embedding do chunk' },
  { id: 'storage', label: 'Armazenamento' },
  { id: 'query-embedding', label: 'Embedding da pergunta' },
  { id: 'comparison', label: 'Comparação' },
  { id: 'retrieval', label: 'Recuperação dos trechos' },
]

export const contextPanelContent: ContextPanelContent = {
  concept:
    'Um embedding é uma representação numérica de um texto, pensada de forma que textos com significados parecidos fiquem "próximos" nesse espaço numérico. Na prática, esse espaço tem centenas ou milhares de dimensões — aqui simplificamos para apenas 2, só para fins didáticos.',
  whatIsHappening:
    'Cada frase de exemplo já está posicionada em um mapa 2D fixo, agrupada por assunto. Ao digitar uma pergunta, ela é comparada por palavras-chave com os grupos existentes e posicionada perto do grupo mais parecido.',
  whyThisStep:
    'É essa capacidade de "entender" o significado — e não só comparar palavras exatas — que permite ao RAG encontrar o trecho certo mesmo quando a pergunta do usuário é escrita de um jeito diferente do documento original.',
  practicalExample:
    'Digite "quando recebo o dinheiro da viagem de volta?" e observe o ponto se aproximar do grupo de Reembolso, mesmo sem usar a palavra "reembolso".',
}
