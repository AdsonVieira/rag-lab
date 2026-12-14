import { Router } from 'express'
import type { ChatController } from '../controllers/chat.controller.js'

/** Camada de request: só encaminha o HTTP. A decisão fica no controller. */
export function createChatRouter(controller: ChatController): Router {
  const router = Router()

  router.post('/chat', (req, res) => {
    void controller.ask(req, res)
  })
  router.get('/documents', (req, res) => {
    void controller.listDocuments(req, res)
  })
  router.post('/documents', (req, res) => {
    void controller.addDocument(req, res)
  })
  router.post('/documents/reset', (req, res) => {
    void controller.resetDocuments(req, res)
  })

  return router
}
