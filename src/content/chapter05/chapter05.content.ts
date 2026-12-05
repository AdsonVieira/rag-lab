import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter05Content: ChapterContent = {
  kicker: 'Laboratório interativo',
  title: 'Vamos conversar com nossos próprios documentos?',
  intro:
    'Chegou a hora de ver o RAG em ação, de ponta a ponta. Faça perguntas sobre as políticas da empresa e observe exatamente quais trechos foram recuperados e como a resposta foi montada.',
}

export const simulationNotice =
  'Este laboratório é 100% simulado: as respostas vêm de um conjunto de perguntas e respostas pré-preparado, sem nenhuma chamada a uma IA real.'

export const contextPanelContent: ContextPanelContent = {
  concept:
    'Este laboratório simula o comportamento de um assistente com RAG: cada pergunta é comparada com um conjunto de respostas pré-preparadas (fixtures), que já contêm os trechos recuperados e a resposta esperada.',
  whatIsHappening:
    'Ao enviar uma pergunta, o sistema normaliza o texto e procura por palavras-chave que correspondam a alguma fixture. Se encontrar uma correspondência forte, mostra a resposta simulada; caso contrário, admite que não encontrou informação suficiente.',
  whyThisStep:
    'Simular o comportamento antes de conectar uma IA real ajuda a validar toda a experiência — desde a interface até a forma de apresentar fontes — sem o custo e a complexidade de uma integração real.',
  practicalExample:
    'Abra "Como a IA chegou a essa resposta?" depois de qualquer pergunta respondida para ver o contexto exato que seria enviado ao LLM.',
}
