import { getChapterBySlug } from '../../content/chapters.meta'
import { MainArea } from '../../layout/MainArea/MainArea'
import { useContextPanelContent } from '../../shared/hooks/useContextPanelContent'
import { chapter05Content, contextPanelContent } from '../../content/chapter05/chapter05.content'
import { ChatWindow } from './ChatWindow'

const chapter = getChapterBySlug('05-laboratorio')!

export function Chapter05Page() {
  useContextPanelContent(contextPanelContent)

  return (
    <MainArea chapter={chapter} kicker={chapter05Content.kicker} title={chapter05Content.title} intro={chapter05Content.intro}>
      <ChatWindow />
    </MainArea>
  )
}
