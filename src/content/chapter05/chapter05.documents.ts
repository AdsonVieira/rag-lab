import type { DocumentFixture } from '../../types/chatbot'

export const documentFixtures: DocumentFixture[] = [
  {
    id: 'politica-reembolso',
    title: 'Política de Reembolso',
    fileName: 'politica-reembolso.md',
    category: 'reembolso',
    content: `# Política de Reembolso

Os funcionários podem solicitar reembolso de despesas relacionadas a viagens corporativas. As solicitações devem ser realizadas em até 10 dias úteis após o retorno da viagem. Todas as solicitações precisam conter comprovantes fiscais.

Despesas elegíveis incluem transporte, hospedagem e alimentação durante o período da viagem a trabalho. Despesas pessoais, como lavanderia de uso particular ou entretenimento, não são reembolsáveis pela empresa.

O reembolso é processado pelo departamento financeiro em até 15 dias úteis após a aprovação do gestor responsável. Caso a solicitação seja rejeitada, o funcionário será notificado por e-mail com a justificativa detalhada da recusa.`,
  },
  {
    id: 'politica-ferias',
    title: 'Política de Férias',
    fileName: 'politica-ferias.md',
    category: 'ferias',
    content: `# Política de Férias

Todo funcionário tem direito a 30 dias corridos de férias a cada período aquisitivo de 12 meses trabalhados, conforme a legislação vigente.

O pedido de férias deve ser feito com pelo menos 30 dias de antecedência através do portal interno de RH, com aprovação prévia do gestor direto antes do envio ao departamento de Recursos Humanos.

É permitido o fracionamento das férias em até três períodos, desde que um deles não seja inferior a 14 dias corridos. O funcionário também pode vender até 1/3 do período de férias (10 dias), mediante solicitação formal no momento do pedido.`,
  },
  {
    id: 'politica-seguranca',
    title: 'Política de Segurança',
    fileName: 'politica-seguranca.md',
    category: 'seguranca',
    content: `# Política de Segurança da Informação

Todos os funcionários devem trocar sua senha corporativa a cada 60 dias. A nova senha não pode repetir nenhuma das últimas 5 senhas utilizadas.

O uso de autenticação multifator (MFA) é obrigatório em todos os sistemas corporativos, incluindo e-mail, VPN e ferramentas de gestão interna.

Dispositivos pessoais (notebooks, celulares) podem acessar e-mail corporativo apenas através do aplicativo oficial de gestão de dispositivos móveis (MDM). Em caso de perda ou roubo do crachá de acesso, o funcionário deve comunicar o setor de segurança patrimonial imediatamente.`,
  },
]
