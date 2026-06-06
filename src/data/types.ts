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

export interface Phase {
  type: 'explain' | 'try' | 'predict'
  content?: string
  animationKey?: string
  starterCode?: string
  expectedOutput?: string
  mcq?: MCQ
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
