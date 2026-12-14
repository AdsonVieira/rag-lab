import type { AppEnv } from '../config/env.js'
import type { CompleteParams, LanguageModel } from './languageModel.js'

interface ChatCompletionBody {
  choices?: Array<{ message?: { content?: string | null } }>
}

/** S — esta classe só fala HTTP com um endpoint de chat completions. Não fatia texto nem lê arquivo. */
export class OpenAiCompatibleLanguageModel implements LanguageModel {
  private readonly apiKey: string
  private readonly baseUrl: string
  private readonly model: string

  constructor(env: Pick<AppEnv, 'llmApiKey' | 'llmBaseUrl' | 'llmModel'>) {
    this.apiKey = env.llmApiKey
    this.baseUrl = env.llmBaseUrl.replace(/\/$/, '')
    this.model = env.llmModel
  }

  async complete(params: CompleteParams): Promise<string> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.model,
        temperature: 0.2,
        messages: [
          { role: 'system', content: params.system },
          { role: 'user', content: params.user },
        ],
      }),
    })

    if (!response.ok) {
      throw new Error(`Falha ao chamar o modelo (${response.status}). ${await summarizeError(response)}`)
    }

    const body = (await response.json()) as ChatCompletionBody
    const text = body.choices?.[0]?.message?.content?.trim()
    if (!text) throw new Error('O modelo não devolveu texto.')
    return text
  }
}

async function summarizeError(response: Response): Promise<string> {
  const detail = await response.text()
  try {
    const parsed = JSON.parse(detail) as { error?: { message?: string } }
    if (parsed.error?.message) return parsed.error.message
  } catch {
    // o provedor respondeu texto puro
  }
  return detail.slice(0, 180)
}
