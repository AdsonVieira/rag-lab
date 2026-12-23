/** Parameter object da chamada ao modelo: instrução fixa e prompt do usuário, separados. */
export interface CompleteParams {
  system: string
  user: string
}

/**
 * I — um método. O pipeline não sabe se por baixo existe OpenAI ou outro provedor
 * compatível com chat completions.
 */
export interface LanguageModel {
  complete(params: CompleteParams): Promise<string>
}
