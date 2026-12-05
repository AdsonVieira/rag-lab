import { useState } from 'react'
import { Tabs } from '../../shared/components/Tabs'
import { BadChunkingDemo } from './BadChunkingDemo'
import { IrrelevantRetrievalDemo } from './IrrelevantRetrievalDemo'
import { UnanswerableQuestionDemo } from './UnanswerableQuestionDemo'
import { InsufficientContextDemo } from './InsufficientContextDemo'
import { UnfoundedAnswerDemo } from './UnfoundedAnswerDemo'

const FAILURE_TABS = [
  { id: 'chunking', label: 'Chunking ruim' },
  { id: 'irrelevant', label: 'Recuperação irrelevante' },
  { id: 'unanswerable', label: 'Sem resposta na base' },
  { id: 'insufficient', label: 'Contexto insuficiente' },
  { id: 'unfounded', label: 'Resposta não fundamentada' },
]

export function FailureModeTabs() {
  const [activeId, setActiveId] = useState(FAILURE_TABS[0].id)

  return (
    <div className="space-y-4">
      <Tabs options={FAILURE_TABS} activeId={activeId} onChange={setActiveId} />
      {activeId === 'chunking' && <BadChunkingDemo />}
      {activeId === 'irrelevant' && <IrrelevantRetrievalDemo />}
      {activeId === 'unanswerable' && <UnanswerableQuestionDemo />}
      {activeId === 'insufficient' && <InsufficientContextDemo />}
      {activeId === 'unfounded' && <UnfoundedAnswerDemo />}
    </div>
  )
}
