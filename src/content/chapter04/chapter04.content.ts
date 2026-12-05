import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter04Content: ChapterContent = {
  kicker: 'Construindo o RAG',
  title: 'Conectando tudo: recuperação + geração',
  intro:
    'Agora que já vimos chunking e busca semântica separadamente, é hora de ver como as peças se encaixam em dois pipelines completos: um para preparar o conhecimento (ingestão) e outro para responder perguntas (consulta).',
}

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
