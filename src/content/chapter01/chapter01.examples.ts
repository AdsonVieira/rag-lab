export interface ComparisonExample {
  id: string
  question: string
  naiveAnswer: string
  ragAnswer: string
  ragSources: string[]
}

export const comparisonExamples: ComparisonExample[] = [
  {
    id: 'reembolso-prazo',
    question: 'Qual é o prazo para solicitar reembolso de uma viagem?',
    naiveAnswer:
      'Normalmente, empresas definem prazos entre 30 e 90 dias após a despesa, mas isso varia bastante de empresa para empresa. Recomendo consultar o departamento de RH ou financeiro para confirmar a política específica da sua organização.',
    ragAnswer:
      'De acordo com a Política de Reembolso da empresa, as solicitações devem ser realizadas em até 10 dias úteis após o retorno da viagem, e precisam conter os comprovantes fiscais.',
    ragSources: ['politica-reembolso.md'],
  },
  {
    id: 'ferias-procedimento',
    question: 'Qual é o procedimento para tirar férias?',
    naiveAnswer:
      'Em geral, o procedimento envolve solicitar as férias ao gestor com antecedência e aguardar aprovação do RH, respeitando a legislação trabalhista local. Os prazos exatos dependem das regras internas de cada empresa.',
    ragAnswer:
      'Segundo a Política de Férias da empresa, o pedido deve ser feito com pelo menos 30 dias de antecedência através do portal interno, com aprovação do gestor direto antes do envio ao RH.',
    ragSources: ['politica-ferias.md'],
  },
  {
    id: 'seguranca-senha',
    question: 'Com que frequência devo trocar minha senha corporativa?',
    naiveAnswer:
      'Boas práticas de segurança costumam recomendar trocas a cada 90 dias, mas essa diretriz pode já estar desatualizada dependendo do modelo de segurança adotado pela empresa (como autenticação multifator).',
    ragAnswer:
      'A Política de Segurança da empresa exige a troca de senha a cada 60 dias e o uso obrigatório de autenticação multifator em todos os sistemas corporativos.',
    ragSources: ['politica-seguranca.md'],
  },
]
