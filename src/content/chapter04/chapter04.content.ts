import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter04Content: ChapterContent = {
  kicker: 'Construindo o RAG',
  title: 'Conectando tudo: recuperação + geração',
  intro:
    'Agora que já vimos chunking e busca semântica separadamente, é hora de ver como as peças se encaixam em dois pipelines completos: um para preparar o conhecimento (ingestão) e outro para responder perguntas (consulta).',
}

export interface FullPipelineCodeExample {
  id: string
  label: string
  title: string
  description: string
  code: string
}

export const fullPipelineCodeExamples: FullPipelineCodeExample[] = [
  {
    id: 'ingestion-script',
    label: 'Script de ingestão',
    title: 'ingest.js — processa um documento e armazena os chunks',
    description:
      'Um script Node.js que junta as cinco etapas do pipeline de ingestão vistas no diagrama: lê o arquivo, divide em chunks, gera os embeddings e salva tudo em um banco vetorial.',
    code: `import { readFile } from 'node:fs/promises'
import { chunkText } from './chunking.js'
import { embedMany } from './embeddingClient.js'
import { vectorStore } from './vectorStore.js'

async function ingestDocument(path) {
  // 1. Documento + 2. Extração de texto
  const rawText = await readFile(path, 'utf-8')

  // 3. Chunking
  const chunks = chunkText(rawText, { chunkSize: 300, overlap: 50 })

  // 4. Embeddings
  const vectors = await embedMany(chunks)

  // 5. Armazenamento
  await vectorStore.upsert(
    chunks.map((text, i) => ({
      id: \`\${path}#\${i}\`,
      vector: vectors[i],
      metadata: { text, source: path },
    })),
  )

  console.log(\`\${path}: \${chunks.length} chunks ingeridos.\`)
}

await ingestDocument('./docs/politica-reembolso.md')`,
  },
  {
    id: 'query-script',
    label: 'Script de consulta',
    title: 'ask.js — responde uma pergunta usando RAG',
    description:
      'Um script Node.js que junta as seis etapas do pipeline de consulta: gera o embedding da pergunta, busca os trechos mais relevantes, monta o prompt e chama o LLM.',
    code: `import { embedOne } from './embeddingClient.js'
import { vectorStore } from './vectorStore.js'
import { llmClient } from './llmClient.js'

async function answerQuestion(question) {
  // 1. Pergunta + 2. Embedding da pergunta
  const questionVector = await embedOne(question)

  // 3. Busca de trechos
  const results = await vectorStore.query(questionVector, { topK: 3 })

  // 4. Construção do contexto
  const context = results.map((r) => r.metadata.text).join('\\n---\\n')
  const prompt = \`Use o contexto abaixo para responder.

Contexto:
\${context}

Pergunta: \${question}\`

  // 5. LLM
  const response = await llmClient.complete({ prompt })

  // 6. Resposta
  return {
    answer: response.text,
    sources: results.map((r) => r.metadata.source),
  }
}

const result = await answerQuestion('Qual é o prazo para solicitar reembolso?')
console.log(result.answer)
console.log('Fontes:', result.sources)`,
  },
]

export const contextPanelContent: ContextPanelContent = {
  concept:
    'Um pipeline de RAG é dividido em duas fases independentes: ingestão (acontece uma vez, ou sempre que os documentos mudam) e consulta (acontece a cada pergunta do usuário).',
  whatIsHappening:
    'Clique em qualquer etapa do diagrama para ver sua responsabilidade, entrada, saída e um exemplo de implementação em Node.js. Use os botões de navegação para percorrer o pipeline em ordem.',
  whyThisStep:
    'Separar ingestão de consulta é o que torna o RAG eficiente: documentos são processados uma única vez, mas podem responder a milhares de perguntas diferentes sem reprocessamento.',
  practicalExample:
    'Alterne entre as abas "Ingestão" e "Consulta" para comparar os dois fluxos lado a lado.',
}
