export interface AppEnv {
  port: number
  llmApiKey: string
  llmBaseUrl: string
  llmModel: string
}

/** Lê a chave só do ambiente do servidor. Ela não pode aparecer no código do React. */
export function readEnv(): AppEnv {
  const llmApiKey = process.env.LLM_API_KEY?.trim() ?? ''
  if (!llmApiKey) {
    throw new Error('Defina LLM_API_KEY em server/.env antes de subir a API.')
  }

  const port = Number(process.env.PORT ?? '3333')

  return {
    port: Number.isFinite(port) && port > 0 ? port : 3333,
    llmApiKey,
    llmBaseUrl: process.env.LLM_BASE_URL?.trim() || 'https://api.openai.com/v1',
    llmModel: process.env.LLM_MODEL?.trim() || 'gpt-4o-mini',
  }
}
