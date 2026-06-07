export type Language = 'python' | 'java' | 'c++' | 'c' | 'other'
export type Goal = 'understand' | 'interview' | 'projects'

export interface UserProfile {
  knownLanguage: Language
  goal: Goal
  onboardingComplete: boolean
}

export interface MCQOption {
  id: string
  label: string
  isCorrect: boolean
}

export interface MCQ {
  question: string
  codeSnippet: string
  options: MCQOption[]
  explanation: string
  concept: string
}

export type ChallengeType = 'code' | 'fill-blanks' | 'find-bug' | 'drag-drop'

export interface CodeTask {
  starterCode: string
  expectedOutput?: string
  testCode?: string
  hints?: string[]
}

export interface FillBlanksTask {
  template: string
  answers: string[]
  options?: string[]
}

export interface FindBugTask {
  code: string
  errorLine: number
  fix: string
}

export interface DragDropTask {
  items: string[]
  correctOrder: string[]
}
export interface Challenge {
  id: string
  type: ChallengeType
  instruction: string
  codeTask?: CodeTask
  blankTask?: FillBlanksTask
  bugTask?: FindBugTask
  dragTask?: DragDropTask
  hint?: string
  explanation?: string
}

export interface Phase {
  type: 'explain' | 'try' | 'predict'
  content?: string
  animationKey?: string
  // Legacy fields (optional, to avoid breaking existing data until we migrate it all)
  starterCode?: string
  expectedOutput?: string
  // New fields
  challenges?: Challenge[]
  mcqs?: MCQ[]
}

export interface Subtopic {
  id: string
  title: string
  estimatedMinutes: number
  phases: Phase[]
}

export interface Topic {
  id: string
  title: string
  description: string
  icon: string
  subtopics: Subtopic[]
  comingSoon?: boolean
}

export interface ProgressState {
  completedSubtopics: Record<string, boolean>
  mcqResults: Record<string, boolean>
}
