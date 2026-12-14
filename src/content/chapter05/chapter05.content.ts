import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter05Content: ChapterContent = {
  kicker: 'Laboratório interativo',
  title: 'Vamos conversar com nossos próprios documentos?',
  intro:
    'Chegou a hora de ver o RAG em ação, de ponta a ponta. Faça perguntas sobre as políticas da empresa e observe exatamente quais trechos foram recuperados e como a resposta foi montada.',
}

export const labNotice =
  'A resposta vem de um modelo de verdade. A busca vetorial ainda não escolhe trechos: de propósito, todos os chunks dos documentos entram no prompt. Essa etapa fica para a próxima aula.'

export const contextPanelContent: ContextPanelContent = {
  concept:
    'O laboratório executa o pipeline no servidor: lê os documentos, fatia o texto, monta o prompt e chama um modelo. A busca vetorial é uma interface que, hoje, devolve todos os trechos.',
  whatIsHappening:
    'Ao enviar uma pergunta, o backend carrega os documentos, divide em chunks e envia todos ao modelo junto com a pergunta. A chave da API fica só no servidor, num arquivo .env.',
  whyThisStep:
    'Com poucos documentos, mandar o contexto inteiro já produz respostas corretas. Quando a base crescer, a turma troca a implementação da busca sem reescrever o resto do pipeline.',
  practicalExample:
    'Abra "Como a IA chegou a essa resposta?" para ver o prompt real e cada trecho que foi enviado ao modelo.',
}
