import type { QAFixture } from '../../types/chatbot'

export const UNANSWERABLE_FALLBACK: QAFixture = {
  id: 'unanswerable',
  question: '',
  matchKeywords: [],
  retrievedChunks: [],
  contextSentToLLM: '',
  simulatedAnswer:
    'Não encontrei nenhum trecho relevante nos documentos disponíveis para responder a essa pergunta com segurança. Tente reformular a pergunta ou adicionar o documento relevante à base.',
  confidence: 'nenhuma',
}

export const qaFixtures: QAFixture[] = [
  {
    id: 'reembolso-prazo',
    question: 'Qual é o prazo para solicitar reembolso de uma viagem?',
    matchKeywords: ['prazo reembolso', 'reembolso viagem', 'solicitar reembolso', 'reembolso', 'quando reembolso'],
    retrievedChunks: [
      {
        documentId: 'politica-reembolso',
        documentTitle: 'Política de Reembolso',
        chunkIndex: 0,
        excerpt:
          'As solicitações devem ser realizadas em até 10 dias úteis após o retorno da viagem. Todas as solicitações precisam conter comprovantes fiscais.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-reembolso.md):
"As solicitações devem ser realizadas em até 10 dias úteis após o retorno da viagem. Todas as solicitações precisam conter comprovantes fiscais."

Pergunta: Qual é o prazo para solicitar reembolso de uma viagem?`,
    simulatedAnswer:
      'De acordo com a Política de Reembolso, você tem até 10 dias úteis após o retorno da viagem para solicitar o reembolso, sempre anexando os comprovantes fiscais correspondentes.',
    confidence: 'alta',
  },
  {
    id: 'reembolso-processamento',
    question: 'Quanto tempo leva para o reembolso ser processado?',
    matchKeywords: ['quanto tempo reembolso', 'processado', 'reembolso cair', 'reembolso aprovado'],
    retrievedChunks: [
      {
        documentId: 'politica-reembolso',
        documentTitle: 'Política de Reembolso',
        chunkIndex: 1,
        excerpt:
          'O reembolso é processado pelo departamento financeiro em até 15 dias úteis após a aprovação do gestor responsável.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-reembolso.md):
"O reembolso é processado pelo departamento financeiro em até 15 dias úteis após a aprovação do gestor responsável."

Pergunta: Quanto tempo leva para o reembolso ser processado?`,
    simulatedAnswer:
      'Depois que o gestor aprova a solicitação, o departamento financeiro processa o reembolso em até 15 dias úteis.',
    confidence: 'alta',
  },
  {
    id: 'reembolso-despesas-elegiveis',
    question: 'Quais despesas são reembolsáveis em uma viagem?',
    matchKeywords: ['despesas reembolsaveis', 'despesas elegiveis', 'o que e reembolsavel', 'posso reembolsar'],
    retrievedChunks: [
      {
        documentId: 'politica-reembolso',
        documentTitle: 'Política de Reembolso',
        chunkIndex: 1,
        excerpt:
          'Despesas elegíveis incluem transporte, hospedagem e alimentação durante o período da viagem a trabalho. Despesas pessoais, como lavanderia de uso particular ou entretenimento, não são reembolsáveis.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-reembolso.md):
"Despesas elegíveis incluem transporte, hospedagem e alimentação durante o período da viagem a trabalho. Despesas pessoais, como lavanderia de uso particular ou entretenimento, não são reembolsáveis pela empresa."

Pergunta: Quais despesas são reembolsáveis em uma viagem?`,
    simulatedAnswer:
      'São reembolsáveis despesas de transporte, hospedagem e alimentação durante a viagem a trabalho. Despesas pessoais, como lavanderia de uso particular ou entretenimento, não são cobertas pela empresa.',
    confidence: 'alta',
  },
  {
    id: 'reembolso-rejeicao',
    question: 'O que acontece se minha solicitação de reembolso for rejeitada?',
    matchKeywords: ['solicitacao rejeitada', 'reembolso recusado', 'reembolso negado', 'pedido rejeitado'],
    retrievedChunks: [
      {
        documentId: 'politica-reembolso',
        documentTitle: 'Política de Reembolso',
        chunkIndex: 2,
        excerpt:
          'Caso a solicitação seja rejeitada, o funcionário será notificado por e-mail com a justificativa detalhada da recusa.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-reembolso.md):
"Caso a solicitação seja rejeitada, o funcionário será notificado por e-mail com a justificativa detalhada da recusa."

Pergunta: O que acontece se minha solicitação de reembolso for rejeitada?`,
    simulatedAnswer:
      'Se a solicitação for rejeitada, você recebe uma notificação por e-mail com a justificativa detalhada da recusa.',
    confidence: 'alta',
  },
  {
    id: 'ferias-procedimento',
    question: 'Qual é o procedimento para tirar férias?',
    matchKeywords: ['procedimento ferias', 'tirar ferias', 'como solicitar ferias', 'pedir ferias'],
    retrievedChunks: [
      {
        documentId: 'politica-ferias',
        documentTitle: 'Política de Férias',
        chunkIndex: 0,
        excerpt:
          'O pedido de férias deve ser feito com pelo menos 30 dias de antecedência através do portal interno de RH, com aprovação prévia do gestor direto.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-ferias.md):
"O pedido de férias deve ser feito com pelo menos 30 dias de antecedência através do portal interno de RH, com aprovação prévia do gestor direto antes do envio ao departamento de Recursos Humanos."

Pergunta: Qual é o procedimento para tirar férias?`,
    simulatedAnswer:
      'Você deve solicitar suas férias com pelo menos 30 dias de antecedência pelo portal interno de RH. O pedido precisa ser aprovado primeiro pelo seu gestor direto antes de seguir para o RH.',
    confidence: 'alta',
  },
  {
    id: 'ferias-venda',
    question: 'Posso vender parte das minhas férias?',
    matchKeywords: ['vender ferias', 'abono pecuniario', 'vender dias de ferias'],
    retrievedChunks: [
      {
        documentId: 'politica-ferias',
        documentTitle: 'Política de Férias',
        chunkIndex: 1,
        excerpt: 'O funcionário também pode vender até 1/3 do período de férias (10 dias), mediante solicitação formal.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-ferias.md):
"O funcionário também pode vender até 1/3 do período de férias (10 dias), mediante solicitação formal no momento do pedido."

Pergunta: Posso vender parte das minhas férias?`,
    simulatedAnswer:
      'Sim. Você pode vender até 1/3 do seu período de férias, o equivalente a 10 dias, desde que faça a solicitação formal no momento do pedido.',
    confidence: 'alta',
  },
  {
    id: 'ferias-dias-por-ano',
    question: 'Quantos dias de férias eu tenho por ano?',
    matchKeywords: ['quantos dias de ferias', 'dias de ferias por ano', 'direito a ferias', 'quantos dias direito'],
    retrievedChunks: [
      {
        documentId: 'politica-ferias',
        documentTitle: 'Política de Férias',
        chunkIndex: 0,
        excerpt: 'Todo funcionário tem direito a 30 dias corridos de férias a cada período aquisitivo de 12 meses trabalhados.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-ferias.md):
"Todo funcionário tem direito a 30 dias corridos de férias a cada período aquisitivo de 12 meses trabalhados, conforme a legislação vigente."

Pergunta: Quantos dias de férias eu tenho por ano?`,
    simulatedAnswer:
      'Você tem direito a 30 dias corridos de férias a cada período aquisitivo de 12 meses trabalhados, conforme a legislação vigente.',
    confidence: 'alta',
  },
  {
    id: 'ferias-fracionamento',
    question: 'Posso dividir minhas férias em mais de um período?',
    matchKeywords: ['dividir ferias', 'fracionar ferias', 'fracionamento ferias', 'mais de um periodo'],
    retrievedChunks: [
      {
        documentId: 'politica-ferias',
        documentTitle: 'Política de Férias',
        chunkIndex: 2,
        excerpt:
          'É permitido o fracionamento das férias em até três períodos, desde que um deles não seja inferior a 14 dias corridos.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-ferias.md):
"É permitido o fracionamento das férias em até três períodos, desde que um deles não seja inferior a 14 dias corridos."

Pergunta: Posso dividir minhas férias em mais de um período?`,
    simulatedAnswer:
      'Sim. É permitido fracionar as férias em até três períodos, desde que pelo menos um deles tenha 14 dias corridos ou mais.',
    confidence: 'alta',
  },
  {
    id: 'seguranca-senha',
    question: 'Com que frequência devo trocar minha senha corporativa?',
    matchKeywords: ['trocar senha', 'frequencia senha', 'senha corporativa', 'quando trocar senha'],
    retrievedChunks: [
      {
        documentId: 'politica-seguranca',
        documentTitle: 'Política de Segurança',
        chunkIndex: 0,
        excerpt: 'Todos os funcionários devem trocar sua senha corporativa a cada 60 dias.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-seguranca.md):
"Todos os funcionários devem trocar sua senha corporativa a cada 60 dias. A nova senha não pode repetir nenhuma das últimas 5 senhas utilizadas."

Pergunta: Com que frequência devo trocar minha senha corporativa?`,
    simulatedAnswer:
      'A política de segurança exige a troca da senha corporativa a cada 60 dias, e a nova senha não pode repetir nenhuma das últimas 5 usadas.',
    confidence: 'alta',
  },
  {
    id: 'seguranca-mfa',
    question: 'A empresa exige autenticação em dois fatores?',
    matchKeywords: ['autenticacao dois fatores', 'mfa', 'autenticacao multifator', 'dois fatores'],
    retrievedChunks: [
      {
        documentId: 'politica-seguranca',
        documentTitle: 'Política de Segurança',
        chunkIndex: 1,
        excerpt: 'O uso de autenticação multifator (MFA) é obrigatório em todos os sistemas corporativos.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-seguranca.md):
"O uso de autenticação multifator (MFA) é obrigatório em todos os sistemas corporativos, incluindo e-mail, VPN e ferramentas de gestão interna."

Pergunta: A empresa exige autenticação em dois fatores?`,
    simulatedAnswer:
      'Sim, a autenticação multifator (MFA) é obrigatória em todos os sistemas corporativos, incluindo e-mail, VPN e ferramentas internas.',
    confidence: 'alta',
  },
  {
    id: 'seguranca-dispositivo-pessoal',
    question: 'Posso usar meu notebook pessoal para acessar o e-mail da empresa?',
    matchKeywords: ['notebook pessoal', 'dispositivo pessoal', 'celular pessoal', 'acessar email pessoal'],
    retrievedChunks: [
      {
        documentId: 'politica-seguranca',
        documentTitle: 'Política de Segurança',
        chunkIndex: 2,
        excerpt:
          'Dispositivos pessoais (notebooks, celulares) podem acessar e-mail corporativo apenas através do aplicativo oficial de gestão de dispositivos móveis (MDM).',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-seguranca.md):
"Dispositivos pessoais (notebooks, celulares) podem acessar e-mail corporativo apenas através do aplicativo oficial de gestão de dispositivos móveis (MDM)."

Pergunta: Posso usar meu notebook pessoal para acessar o e-mail da empresa?`,
    simulatedAnswer:
      'Sim, mas apenas através do aplicativo oficial de gestão de dispositivos móveis (MDM) da empresa — o acesso direto por fora desse aplicativo não é permitido.',
    confidence: 'alta',
  },
  {
    id: 'seguranca-perda-crache',
    question: 'O que fazer se eu perder meu crachá de acesso?',
    matchKeywords: ['perder cracha', 'perda de cracha', 'cracha perdido', 'roubo de cracha'],
    retrievedChunks: [
      {
        documentId: 'politica-seguranca',
        documentTitle: 'Política de Segurança',
        chunkIndex: 2,
        excerpt: 'Em caso de perda ou roubo do crachá de acesso, o funcionário deve comunicar o setor de segurança patrimonial imediatamente.',
      },
    ],
    contextSentToLLM: `Use o contexto abaixo para responder à pergunta do usuário.

Contexto (politica-seguranca.md):
"Em caso de perda ou roubo do crachá de acesso, o funcionário deve comunicar o setor de segurança patrimonial imediatamente."

Pergunta: O que fazer se eu perder meu crachá de acesso?`,
    simulatedAnswer:
      'Você deve comunicar imediatamente o setor de segurança patrimonial em caso de perda ou roubo do crachá de acesso.',
    confidence: 'alta',
  },
]
