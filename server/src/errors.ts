/** Erro de entrada do usuário. O controller traduz isto em HTTP 400. */
export class RequestValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'RequestValidationError'
  }
}
