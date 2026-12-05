import { qaFixtures, UNANSWERABLE_FALLBACK } from '../../content/chapter05/chapter05.qaFixtures'
import { countKeywordMatches } from '../../shared/utils/textStats'
import type { QAFixture } from '../../types/chatbot'

const MATCH_THRESHOLD = 1

export function matchQuestionToFixture(question: string): QAFixture {
  let bestFixture: QAFixture | null = null
  let bestScore = 0

  for (const fixture of qaFixtures) {
    const score = countKeywordMatches(question, fixture.matchKeywords)
    if (score > bestScore) {
      bestScore = score
      bestFixture = fixture
    }
  }

  if (bestFixture && bestScore >= MATCH_THRESHOLD) return bestFixture
  return { ...UNANSWERABLE_FALLBACK, id: `unanswerable-${Date.now()}`, question }
}
