import type { Request, Response } from 'express'
import { RequestValidationError } from '../errors.js'
import type { AddDocumentParams, DocumentRepository } from '../repositories/document.repository.js'
import type { AnswerQuestionService } from '../services/answerQuestion.service.js'

/**
 * S — traduz HTTP em chamada de serviço (ou de repositório, no caso dos documentos)
 * e devolve status. Não fatia texto e não chama o modelo.
 */
export class ChatController {
  private readonly answerQuestion: AnswerQuestionService
  private readonly documents: DocumentRepository

  constructor(answerQuestion: AnswerQuestionService, documents: DocumentRepository) {
    this.answerQuestion = answerQuestion
    this.documents = documents
  }

  async ask(req: Request, res: Response): Promise<void> {
    try {
      const question = typeof req.body?.question === 'string' ? req.body.question : ''
      const result = await this.answerQuestion.execute({ question })
      res.json(result)
    } catch (error) {
      this.respondWithError(res, error)
    }
  }

  async listDocuments(_req: Request, res: Response): Promise<void> {
    try {
      res.json(await this.documents.list())
    } catch (error) {
      this.respondWithError(res, error)
    }
  }

  async addDocument(req: Request, res: Response): Promise<void> {
    try {
      const body = req.body as Partial<AddDocumentParams> | undefined
      const document = this.documents.add({
        title: typeof body?.title === 'string' ? body.title : '',
        content: typeof body?.content === 'string' ? body.content : '',
      })
      res.status(201).json(document)
    } catch (error) {
      this.respondWithError(res, error)
    }
  }

  async resetDocuments(_req: Request, res: Response): Promise<void> {
    try {
      this.documents.reset()
      res.json(await this.documents.list())
    } catch (error) {
      this.respondWithError(res, error)
    }
  }

  private respondWithError(res: Response, error: unknown): void {
    if (error instanceof RequestValidationError) {
      res.status(400).json({ error: error.message })
      return
    }

    const message = error instanceof Error ? error.message : 'Erro inesperado no servidor.'
    const status = message.startsWith('Falha ao chamar o modelo') ? 502 : 500
    res.status(status).json({ error: message })
  }
}
