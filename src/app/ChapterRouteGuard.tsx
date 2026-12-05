import { Navigate, useParams } from 'react-router-dom'
import { chapterPath, getChapterBySlug } from '../content/chapters.meta'
import { Chapter01Page } from '../features/chapter01-problem/Chapter01Page'
import { Chapter02Page } from '../features/chapter02-chunking/Chapter02Page'
import { Chapter03Page } from '../features/chapter03-embeddings/Chapter03Page'
import { Chapter04Page } from '../features/chapter04-pipeline/Chapter04Page'
import { Chapter05Page } from '../features/chapter05-lab/Chapter05Page'
import { Chapter06Page } from '../features/chapter06-limitations/Chapter06Page'

const pagesBySlug: Record<string, () => React.JSX.Element> = {
  '01-o-problema': Chapter01Page,
  '02-preparando-conhecimento': Chapter02Page,
  '03-embeddings-busca': Chapter03Page,
  '04-construindo-rag': Chapter04Page,
  '05-laboratorio': Chapter05Page,
  '06-desafios-limitacoes': Chapter06Page,
}

export function ChapterRouteGuard() {
  const { slug } = useParams()
  const chapter = slug ? getChapterBySlug(slug) : undefined

  if (!chapter) {
    return <Navigate to={chapterPath('01-o-problema')} replace />
  }

  const PageComponent = pagesBySlug[chapter.slug]
  return <PageComponent key={chapter.slug} />
}
