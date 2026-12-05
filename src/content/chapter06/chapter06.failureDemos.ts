export const badChunkingDemo = {
  chunkSize: 38,
  overlap: 0,
  sourceText:
    'As solicitações devem ser realizadas em até 10 dias úteis após o retorno da viagem. Todas as solicitações precisam conter comprovantes fiscais.',
  explanation:
    'Com um chunk de apenas 38 caracteres e nenhum overlap, a frase é cortada no meio de uma ideia — o chunk final não faz sentido sozinho, e um modelo que o recuperasse isoladamente teria dificuldade em responder corretamente.',
}

export const irrelevantRetrievalDemo = {
  question: 'Qual é a cor oficial da marca da empresa?',
  retrievedExcerpt:
    'O uso de autenticação multifator (MFA) é obrigatório em todos os sistemas corporativos, incluindo e-mail, VPN e ferramentas de gestão interna.',
  retrievedSource: 'politica-seguranca.md',
  explanation:
    'A base de conhecimento não tem nenhum documento sobre identidade visual — mas o sistema de busca, pressionado a retornar "o melhor" resultado disponível, ainda assim recupera o chunk mais próximo numericamente, mesmo sendo irrelevante para a pergunta.',
}

export const unanswerableQuestionDemo = {
  question: 'Qual é a política de reembolso para despesas com pets no escritório?',
  explanation:
    'Nenhum documento da base menciona esse tópico. Um bom sistema de RAG deve reconhecer a ausência de contexto relevante e admitir que não sabe, em vez de inventar uma resposta.',
}

export const insufficientContextDemo = {
  question: 'Quais documentos preciso anexar para o reembolso ser aprovado em uma viagem internacional?',
  retrievedExcerpt: 'Todas as solicitações precisam conter comprovantes fiscais.',
  explanation:
    'O chunk recuperado confirma que comprovantes são necessários, mas não contém nenhum detalhe específico sobre viagens internacionais — o documento original simplesmente não cobre esse caso, então a resposta ficaria incompleta mesmo com retrieval "correto".',
}

export const unfoundedAnswerDemo = {
  question: 'Posso parcelar o reembolso em várias contas bancárias?',
  retrievedExcerpt:
    'O reembolso é processado pelo departamento financeiro em até 15 dias úteis após a aprovação do gestor responsável.',
  fabricatedAnswer:
    'Sim, você pode dividir o valor do reembolso em até 3 contas bancárias diferentes, bastando informar os dados no formulário de solicitação.',
  explanation:
    'Essa resposta foi inventada: nenhum trecho recuperado menciona divisão entre contas bancárias. Isso ilustra como um LLM pode "alucinar" detalhes plausíveis que não existem na fonte, mesmo operando dentro de um pipeline de RAG.',
}
