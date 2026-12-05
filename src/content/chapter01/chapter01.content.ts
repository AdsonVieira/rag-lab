import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter01Content: ChapterContent = {
  kicker: 'O ponto de partida',
  title: 'Por que precisamos ensinar a IA a conhecer nossos dados?',
  intro:
    'Modelos de linguagem são treinados em uma enorme quantidade de texto público, mas nunca viram as políticas internas da sua empresa. Isso cria um problema prático no dia a dia: como fazer a IA responder com precisão sobre documentos que ela nunca leu?',
}

export const scenarioIntro =
  'Uma empresa fictícia mantém três documentos internos: Política de Férias, Política de Reembolso e Política de Segurança. Um funcionário abre o chat da empresa e pergunta:'

export const scenarioQuestion = 'Qual é o prazo para solicitar reembolso de uma viagem?'

export const conceptDefinitions = [
  {
    term: 'LLM (Large Language Model)',
    definition:
      'Um modelo de linguagem treinado em grandes volumes de texto para prever e gerar linguagem natural. Ele "sabe" o que aprendeu durante o treinamento — e nada que aconteceu ou foi escrito depois disso, nem documentos privados.',
  },
  {
    term: 'RAG (Retrieval-Augmented Generation)',
    definition:
      'Uma técnica que busca trechos relevantes em uma base de conhecimento externa e os entrega ao LLM junto da pergunta, para que a resposta seja fundamentada em dados reais — não apenas no que o modelo "lembra".',
  },
  {
    term: 'Retrieval',
    definition:
      'A etapa de busca: encontrar, entre muitos documentos, os trechos mais relevantes para a pergunta feita.',
  },
  {
    term: 'Augmented Generation',
    definition:
      'A etapa de geração: o LLM escreve a resposta final usando sua capacidade de linguagem, mas agora "aumentado" com o contexto recuperado.',
  },
]

export const contextPanelContent: ContextPanelContent = {
  concept:
    'RAG (Retrieval-Augmented Generation) combina um sistema de busca (Retrieval) com um modelo de linguagem (Generation). Em vez de depender só do que o modelo aprendeu no treinamento, a aplicação busca informações atualizadas e as injeta no prompt.',
  whatIsHappening:
    'Nesta tela, a mesma pergunta é enviada para dois cenários: um LLM tradicional, sem acesso aos documentos da empresa, e um LLM com RAG, que recebe o trecho exato da política de reembolso antes de responder.',
  whyThisStep:
    'Entender esse problema é o que justifica toda a arquitetura que construiremos nos próximos capítulos: sem uma forma de buscar e injetar conhecimento externo, o LLM só pode "chutar" ou recusar responder.',
  practicalExample:
    'Troque a pergunta no seletor e observe como a resposta genérica do LLM tradicional varia pouco, enquanto a resposta com RAG sempre cita o trecho exato do documento usado como fonte.',
}
