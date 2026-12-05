# RAG Lab — RAG na prática

Laboratório interativo para uma aula de 90 minutos sobre **RAG (Retrieval-Augmented Generation)**. A aplicação guia o aluno por 6 capítulos navegáveis, com diagramas, simulações funcionais e um painel de contexto didático — sem depender de slides ou documentação estática.

## Como executar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`. Para gerar a build de produção:

```bash
npm run build
npm run preview
```

## Navegação

- Use a sidebar para navegar entre os 6 capítulos, ou os atalhos de teclado:
  - `→` / `←` (ou `j` / `k`): próximo / capítulo anterior
  - `1`–`6`: ir direto para o capítulo N
  - `c`: marcar o capítulo atual como concluído
  - `r`: reiniciar a simulação do capítulo atual
  - `p`: abrir/fechar o painel de contexto
- O progresso da aula é salvo no `localStorage` do navegador.

## Capítulos

1. **O problema** — por que um LLM tradicional não conhece os dados da empresa, e como o RAG resolve isso.
2. **Preparando o conhecimento** — simulação interativa de chunking (tamanho de chunk e overlap ajustáveis).
3. **Embeddings e busca semântica** — visualização 2D ilustrativa de proximidade semântica.
4. **Construindo o RAG** — diagrama interativo (React Flow) dos pipelines de ingestão e consulta, com código Node.js de exemplo por etapa.
5. **Laboratório interativo** — chatbot simulado sobre 3 documentos fictícios, com histórico, fontes e o painel "Como a IA chegou a essa resposta?".
6. **Desafios e limitações** — demonstrações de modos de falha comuns de um RAG, e uma visão breve (não implementada) de tópicos de produção.

## O que é simulado nesta fase (Fase 1)

Todas as "respostas de IA" desta aplicação são **simuladas com dados locais pré-preparados** — não há nenhuma chamada de rede ou integração com um provedor de LLM real:

- O chunking (Capítulo 2 e 6) usa um algoritmo determinístico real (`chunkText`), mas sobre um texto de exemplo fixo.
- A visualização de embeddings (Capítulo 3) usa coordenadas 2D fixas e um matching por palavras-chave — **não** é um cálculo real de embeddings.
- O chatbot do Laboratório (Capítulo 5) responde a partir de um conjunto fixo de perguntas e respostas (`chapter05.qaFixtures.ts`), identificado por correspondência de palavras-chave. Perguntas fora desse conjunto recebem uma resposta padrão de "não encontrado".
- Os exemplos de código Node.js (Capítulo 4) são ilustrativos e não são executados pela aplicação.

## O que precisaria de integração real (próximas fases)

- Um modelo de embeddings real (ex.: via API de um provedor de IA) para o Capítulo 3.
- Um banco de dados vetorial real para armazenamento e busca (Capítulo 4).
- Uma chamada real a um LLM para gerar respostas no Laboratório (Capítulo 5), substituindo as fixtures.
- Upload e processamento real de documentos no Capítulo 5 (hoje, documentos adicionados pelo usuário não são indexados — apenas listados).

## Stack

React + TypeScript + Vite, Tailwind CSS v4, Framer Motion, React Flow, React Router, lucide-react.

## 🤝 Participe: vamos tornar o Laboratório interativo (Capítulo 5) de verdade

O Capítulo 5 hoje é **100% simulado**: o chatbot responde com base em um conjunto fixo de perguntas e respostas pré-escritas (`chapter05.qaFixtures.ts`), identificado por correspondência de palavras-chave — não há chunking real, embeddings reais, busca semântica real, nem chamada a um LLM de verdade. Documentos adicionados pelo aluno são só listados na tela, mas nenhuma pergunta sobre eles é realmente respondida.

O convite é esse: transformar esse capítulo em um **RAG de verdade**, em conjunto, através de [issues pequenas e independentes](https://github.com/AdsonVieira/rag-lab/issues?q=is%3Aissue+is%3Aopen+label%3Alaboratorio-interativo) (label `laboratorio-interativo`). Cada issue cobre uma parte isolada — upload de documentos, busca semântica, geração de resposta pelo LLM, histórico persistente, estados de erro — então vários alunos podem colaborar ao mesmo tempo, em partes diferentes, sem pisar no trabalho um do outro.

**Decisão de arquitetura já tomada** (vale para todas as issues): cada aluno usa a **própria chave de API da OpenAI**, colada em um campo de configurações e guardada só no `localStorage` do navegador — a chamada à API é feita direto do navegador, sem backend novo. Isso mantém o projeto como uma SPA Vite pura e é adequado para um laboratório didático como este (⚠️ não é um padrão recomendado para produção — lá a chave ficaria em um servidor).

Quer ajudar? Veja a lista de issues abertas, escolha uma que ainda não tenha ninguém atribuído, e comente para avisar que está começando.
