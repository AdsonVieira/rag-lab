import type { ChapterMeta } from '../types/chapter'

export const chaptersMeta: ChapterMeta[] = [
  {
    slug: '01-o-problema',
    order: 1,
    shortTitle: 'O problema',
    fullTitle: 'Por que precisamos ensinar a IA a conhecer nossos dados?',
    accent: 'blue',
  },
  {
    slug: '02-preparando-conhecimento',
    order: 2,
    shortTitle: 'Preparando o conhecimento',
    fullTitle: 'Como transformar documentos em conhecimento consultável?',
    accent: 'blue',
  },
  {
    slug: '03-embeddings-busca',
    order: 3,
    shortTitle: 'Embeddings e busca',
    fullTitle: 'Como a IA consegue encontrar informações pelo significado?',
    accent: 'violet',
  },
  {
    slug: '04-construindo-rag',
    order: 4,
    shortTitle: 'Construindo o RAG',
    fullTitle: 'Conectando tudo: recuperação + geração',
    accent: 'violet',
  },
  {
    slug: '05-laboratorio',
    order: 5,
    shortTitle: 'Laboratório interativo',
    fullTitle: 'Vamos conversar com nossos próprios documentos?',
    accent: 'green',
  },
  {
    slug: '06-desafios-limitacoes',
    order: 6,
    shortTitle: 'Desafios e limitações',
    fullTitle: 'Um RAG pode falhar?',
    accent: 'green',
  },
]

export function getChapterBySlug(slug: string): ChapterMeta | undefined {
  return chaptersMeta.find((chapter) => chapter.slug === slug)
}

export function getChapterByOrder(order: number): ChapterMeta | undefined {
  return chaptersMeta.find((chapter) => chapter.order === order)
}

export const chapterPath = (slug: string): string => `/capitulo/${slug}`
