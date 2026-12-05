import type { ChapterContent, ContextPanelContent } from '../../types/chapter'

export const chapter06Content: ChapterContent = {
  kicker: 'Desafios e limitações',
  title: 'Um RAG pode falhar?',
  intro:
    'Sim — e entender como e por que um RAG falha é tão importante quanto entender como ele funciona. Esta seção mostra os cinco modos de falha mais comuns, antes de uma breve visão do que existe para mitigá-los em produção.',
}

export const productionTopics = [
  {
    id: 'vector-db',
    title: 'Bancos de dados vetoriais',
    description:
      'Sistemas especializados em armazenar e buscar embeddings em grande escala (ex.: Pinecone, Weaviate, pgvector). Não implementado nesta simulação.',
  },
  {
    id: 'hybrid-search',
    title: 'Hybrid Search',
    description:
      'Combina busca semântica (por embeddings) com busca por palavras-chave tradicional, reduzindo falhas quando o significado sozinho não basta. Não implementado nesta simulação.',
  },
  {
    id: 'reranking',
    title: 'Reranking',
    description:
      'Uma segunda etapa que reordena os chunks recuperados usando um modelo mais preciso (e mais caro), aplicado só aos candidatos iniciais. Não implementado nesta simulação.',
  },
  {
    id: 'evaluation',
    title: 'Avaliação de qualidade',
    description:
      'Métricas e processos para medir se as respostas do RAG são precisas e bem fundamentadas, geralmente usando conjuntos de teste com respostas de referência. Não implementado nesta simulação.',
  },
  {
    id: 'production',
    title: 'RAG em produção',
    description:
      'Monitoramento, versionamento de documentos, controle de acesso por fonte e custo de infraestrutura são preocupações reais ao colocar um RAG em produção. Não implementado nesta simulação.',
  },
]

export const contextPanelContent: ContextPanelContent = {
  concept:
    'Um sistema de RAG tem vários pontos possíveis de falha: a divisão dos documentos, a qualidade da busca, a cobertura da base de conhecimento e a fidelidade da geração final.',
  whatIsHappening:
    'Cada demonstração nesta tela reproduz, de forma controlada, um desses modos de falha — para que fique claro o que exatamente deu errado e por quê.',
  whyThisStep:
    'Conhecer as limitações evita que a equipe trate o RAG como uma solução mágica: ele é tão bom quanto a qualidade dos dados, do chunking e da busca por trás dele.',
  practicalExample:
    'Compare a demonstração de "contexto insuficiente" com a de "recuperação irrelevante" — são causas diferentes para sintomas parecidos (uma resposta ruim).',
}
