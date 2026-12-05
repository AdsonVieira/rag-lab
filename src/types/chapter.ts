export type AccentColor = 'blue' | 'violet' | 'green'

export interface ChapterMeta {
  slug: string
  order: number
  shortTitle: string
  fullTitle: string
  accent: AccentColor
}

export interface ChapterContent {
  kicker: string
  title: string
  intro: string
}

export interface ContextPanelContent {
  concept: string
  whatIsHappening: string
  whyThisStep: string
  practicalExample: string
  relatedCode?: {
    language: string
    code: string
  }
}
