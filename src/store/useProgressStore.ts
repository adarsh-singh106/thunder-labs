import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ProgressStore {
  completedSubtopics: Record<string, boolean>
  mcqResults: Record<string, boolean>
  markComplete: (subtopicId: string) => void
  markMCQResult: (subtopicId: string, passed: boolean) => void
  getTopicProgress: (subtopicIds: string[]) => number
  getTotalCompleted: () => number
  reset: () => void
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      completedSubtopics: {},
      mcqResults: {},
      markComplete: (id) =>
        set((s) => ({
          completedSubtopics: { ...s.completedSubtopics, [id]: true },
        })),
      markMCQResult: (id, passed) =>
        set((s) => ({
          mcqResults: { ...s.mcqResults, [id]: passed },
        })),
      getTopicProgress: (ids) => {
        const completed = get().completedSubtopics
        const done = ids.filter((id) => completed[id]).length
        return ids.length === 0 ? 0 : Math.round((done / ids.length) * 100)
      },
      getTotalCompleted: () => {
        return Object.values(get().completedSubtopics).filter(Boolean).length
      },
      reset: () => set({ completedSubtopics: {}, mcqResults: {} }),
    }),
    { name: 'thunderlabs-progress' }
  )
)
