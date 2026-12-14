import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'
import express from 'express'
import { readEnv } from './config/env.js'
import { ChatController } from './controllers/chat.controller.js'
import { OpenAiCompatibleLanguageModel } from './llm/openAiCompatibleLanguageModel.js'
import { DocumentRepository } from './repositories/document.repository.js'
import { ReturnAllChunksRetriever } from './retrieval/returnAllChunks.retriever.js'
import { createChatRouter } from './routes/chat.routes.js'
import { AnswerQuestionService } from './services/answerQuestion.service.js'

dotenv.config({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env'),
  quiet: true,
})

function main(): void {
  let env: ReturnType<typeof readEnv>
  try {
    env = readEnv()
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  }

  /**
   * Composição: único lugar que conhece as classes concretas.
   * A mesma instância do repositório vai para o serviço e para o controller,
   * senão um documento adicionado na tela não entra no prompt.
   */
  const documents = new DocumentRepository()
  const answerQuestion = new AnswerQuestionService(
    documents,
    new ReturnAllChunksRetriever(),
    new OpenAiCompatibleLanguageModel(env),
  )
  const controller = new ChatController(answerQuestion, documents)

  const app = express()
  app.use(express.json({ limit: '1mb' }))
  app.use('/api', createChatRouter(controller))

  app.listen(env.port, () => {
    console.log(`API do laboratório em http://localhost:${env.port}`)
  })
}

main()
