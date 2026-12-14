# RAG Lab — RAG na prática

Laboratório interativo para uma aula de 90 minutos sobre **RAG (Retrieval-Augmented Generation)**. A aplicação guia o aluno por 6 capítulos navegáveis, com diagramas, simulações funcionais e um painel de contexto didático — sem depender de slides ou documentação estática.

## Como executar

```bash
npm install
cp server/.env.example server/.env
```

Cole a chave do modelo em `LLM_API_KEY` dentro de `server/.env`. Esse arquivo não vai para o git, e o navegador nunca recebe a chave.

```bash
npm run dev
```

Sobe o Vite e a API Node juntos. Acesse `http://localhost:5173`. Só a interface: `npm run dev:web`. Só a API: `npm run dev:server`.

Para gerar a build de produção:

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
5. **Laboratório interativo** — chatbot sobre 3 políticas fictícias. O servidor fatia os documentos, monta o prompt e chama um modelo. A busca vetorial ainda devolve todos os trechos, de propósito.
6. **Desafios e limitações** — demonstrações de modos de falha comuns de um RAG, e uma visão breve (não implementada) de tópicos de produção.

## O que é simulado

Os capítulos 1 a 4 e 6 não chamam um modelo. O Capítulo 5 chama.

- O chunking (Capítulo 2 e 6) usa um algoritmo determinístico real (`chunkText`), mas sobre um texto de exemplo fixo.
- A visualização de embeddings (Capítulo 3) usa coordenadas 2D fixas e um matching por palavras-chave — **não** é um cálculo real de embeddings.
- Os exemplos de código Node.js (Capítulo 4) são ilustrativos. O pipeline que roda de verdade está em `server/`.
- No Capítulo 5, carregar documento, extrair texto, fatiar, montar o prompt e chamar o modelo são reais. A busca vetorial não: `ReturnAllChunksRetriever` devolve todos os chunks.

## O que precisaria de integração real (próximas fases)

- Um modelo de embeddings real (ex.: via API de um provedor de IA) para o Capítulo 3.
- Um banco de dados vetorial real para armazenamento e busca (Capítulo 4).
- A busca vetorial do Capítulo 5, no lugar de `ReturnAllChunksRetriever`: embeddings da pergunta e dos chunks, e um banco (por exemplo Postgres com pgvector) para devolver só os trechos próximos.
- Persistência dos documentos adicionados na tela. Hoje eles ficam só na memória do processo da API.

## Stack

React + TypeScript + Vite, Tailwind CSS v4, Framer Motion, React Flow, React Router, lucide-react.

## Convite: implementar a busca vetorial

O Capítulo 5 já carrega os markdown de `server/documents/`, extrai o texto, fatia em chunks, monta o prompt e chama um modelo compatível com chat completions. A chave fica em `server/.env` (`LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL`) e não chega ao navegador: o Vite só faz proxy de `/api` para `localhost:3333`.

O que ainda não existe é a busca. `ReturnAllChunksRetriever` implementa `ChunkRetriever` devolvendo todos os chunks. Com três políticas curtas, o modelo responde certo porque o contexto inteiro vai no prompt. A próxima aula troca essa classe por uma que use embeddings e um banco vetorial, sem reescrever controller, prompt ou a chamada ao modelo.

O código do servidor está em camadas (`routes`, `controllers`, `services`, `repositories`) e os comentários marcam parameter object e os pontos de SOLID usados na aula.
