import type { PipelineStepDef } from '../../types/pipeline'

export const pipelineSteps: PipelineStepDef[] = [
  // Pipeline de ingestão
  {
    id: 'ing-document',
    flow: 'ingestion',
    order: 0,
    name: 'Documento',
    responsibility: 'Fonte original de conhecimento: um arquivo de política, manual ou FAQ da empresa.',
    input: 'Arquivo bruto (PDF, Markdown, DOCX, etc.)',
    output: 'Arquivo carregado em memória',
    explanation:
      'Tudo começa com o conteúdo que você quer que a IA conheça. Pode ser um único arquivo ou uma base inteira de documentos internos.',
    codeExample: `import { readFile } from 'node:fs/promises'

async function loadDocument(path) {
  const raw = await readFile(path, 'utf-8')
  return { path, raw }
}`,
    position: { x: 0, y: 0 },
  },
  {
    id: 'ing-extraction',
    flow: 'ingestion',
    order: 1,
    name: 'Extração de texto',
    responsibility: 'Converter o arquivo bruto em texto plano, removendo formatação irrelevante.',
    input: 'Arquivo carregado em memória',
    output: 'Texto plano (string)',
    explanation:
      'PDFs, DOCX e HTML carregam muita formatação que não ajuda o modelo. Extraímos apenas o texto que importa para a leitura.',
    codeExample: `function extractPlainText(document) {
  return document.raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\s+/g, ' ')
    .trim()
}`,
    position: { x: 1, y: 0 },
  },
  {
    id: 'ing-chunking',
    flow: 'ingestion',
    order: 2,
    name: 'Chunking',
    responsibility: 'Dividir o texto em trechos menores e gerenciáveis para a busca.',
    input: 'Texto plano (string)',
    output: 'Lista de chunks de texto',
    explanation:
      'Vimos essa etapa em detalhe no Capítulo 02 — o tamanho e o overlap do chunk afetam diretamente a qualidade da recuperação.',
    codeExample: `function chunkText(text, chunkSize = 300, overlap = 50) {
  const chunks = []
  let start = 0
  while (start < text.length) {
    chunks.push(text.slice(start, start + chunkSize))
    start += chunkSize - overlap
  }
  return chunks
}`,
    position: { x: 2, y: 0 },
  },
  {
    id: 'ing-embeddings',
    flow: 'ingestion',
    order: 3,
    name: 'Embeddings',
    responsibility: 'Converter cada chunk em um vetor numérico que representa seu significado.',
    input: 'Lista de chunks de texto',
    output: 'Lista de vetores (embeddings)',
    explanation:
      'Um modelo de embeddings transforma texto em números, de forma que textos parecidos gerem vetores próximos entre si.',
    codeExample: `import { embedMany } from './embeddingClient'

async function embedChunks(chunks) {
  const vectors = await embedMany(chunks)
  return chunks.map((text, i) => ({ text, vector: vectors[i] }))
}`,
    position: { x: 3, y: 0 },
  },
  {
    id: 'ing-storage',
    flow: 'ingestion',
    order: 4,
    name: 'Armazenamento',
    responsibility: 'Guardar os chunks e seus vetores em um banco de dados vetorial para consulta futura.',
    input: 'Lista de vetores (embeddings)',
    output: 'Base vetorial indexada',
    explanation:
      'Esse armazenamento permite, mais tarde, comparar a pergunta do usuário com milhares de chunks rapidamente.',
    codeExample: `async function storeChunks(vectorStore, embeddedChunks) {
  await vectorStore.upsert(
    embeddedChunks.map((chunk, i) => ({
      id: \`chunk-\${i}\`,
      vector: chunk.vector,
      metadata: { text: chunk.text },
    })),
  )
}`,
    position: { x: 4, y: 0 },
  },

  // Pipeline de consulta
  {
    id: 'qry-question',
    flow: 'query',
    order: 0,
    name: 'Pergunta',
    responsibility: 'Pergunta em linguagem natural feita pelo usuário.',
    input: 'Texto digitado pelo usuário',
    output: 'Pergunta normalizada',
    explanation: 'O ponto de entrada de toda consulta: uma pergunta que o usuário faz ao assistente.',
    codeExample: `function receiveQuestion(rawInput) {
  return rawInput.trim()
}`,
    position: { x: 0, y: 0 },
  },
  {
    id: 'qry-embedding',
    flow: 'query',
    order: 1,
    name: 'Embedding da pergunta',
    responsibility: 'Converter a pergunta em um vetor, usando o mesmo modelo de embeddings da ingestão.',
    input: 'Pergunta normalizada',
    output: 'Vetor da pergunta',
    explanation: 'Para comparar pergunta e chunks, ambos precisam estar representados no mesmo espaço vetorial.',
    codeExample: `import { embedOne } from './embeddingClient'

async function embedQuestion(question) {
  return embedOne(question)
}`,
    position: { x: 1, y: 0 },
  },
  {
    id: 'qry-search',
    flow: 'query',
    order: 2,
    name: 'Busca de trechos',
    responsibility: 'Encontrar os chunks mais próximos do vetor da pergunta na base vetorial.',
    input: 'Vetor da pergunta + base vetorial',
    output: 'Lista dos chunks mais relevantes (top-k)',
    explanation:
      'Essa é a etapa de "Retrieval" do RAG: buscar, entre todos os chunks armazenados, os mais relevantes para a pergunta.',
    codeExample: `async function searchRelevantChunks(vectorStore, questionVector, topK = 3) {
  return vectorStore.query(questionVector, { topK })
}`,
    position: { x: 2, y: 0 },
  },
  {
    id: 'qry-context',
    flow: 'query',
    order: 3,
    name: 'Construção do contexto',
    responsibility: 'Montar o texto que será enviado ao LLM, combinando a pergunta e os chunks recuperados.',
    input: 'Lista dos chunks mais relevantes',
    output: 'Prompt final (pergunta + contexto)',
    explanation:
      'Essa é a etapa de "Augmentation": o contexto recuperado é inserido no prompt antes de chamar o modelo de linguagem.',
    codeExample: `function buildPrompt(question, chunks) {
  const context = chunks.map((c) => c.metadata.text).join('\\n---\\n')
  return \`Use o contexto abaixo para responder.

Contexto:
\${context}

Pergunta: \${question}\`
}`,
    position: { x: 3, y: 0 },
  },
  {
    id: 'qry-llm',
    flow: 'query',
    order: 4,
    name: 'LLM',
    responsibility: 'Gerar uma resposta em linguagem natural a partir do prompt construído.',
    input: 'Prompt final (pergunta + contexto)',
    output: 'Resposta gerada (texto bruto)',
    explanation:
      'O modelo de linguagem usa sua capacidade de geração de texto, mas agora fundamentado no contexto fornecido.',
    codeExample: `async function generateAnswer(llmClient, prompt) {
  const response = await llmClient.complete({ prompt })
  return response.text
}`,
    position: { x: 4, y: 0 },
  },
  {
    id: 'qry-answer',
    flow: 'query',
    order: 5,
    name: 'Resposta',
    responsibility: 'Entregar a resposta final ao usuário, idealmente com as fontes citadas.',
    input: 'Resposta gerada (texto bruto)',
    output: 'Resposta exibida na interface, com fontes',
    explanation: 'O ciclo se fecha: o usuário recebe uma resposta fundamentada nos documentos reais da empresa.',
    codeExample: `function formatAnswer(rawAnswer, chunks) {
  return {
    answer: rawAnswer,
    sources: chunks.map((c) => c.metadata.source),
  }
}`,
    position: { x: 5, y: 0 },
  },
]
