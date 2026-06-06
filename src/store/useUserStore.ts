import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Language, Goal } from '../data/types'

interface UserStore {
  onboardingComplete: boolean
  knownLanguage: Language | null
  goal: Goal | null
  setProfile: (lang: Language, goal: Goal) => void
  setLanguage: (lang: Language) => void
  setGoal: (goal: Goal) => void
  completeOnboarding: () => void
  reset: () => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      onboardingComplete: false,
      knownLanguage: null,
      goal: null,
      setProfile: (lang, goal) =>
        set({ knownLanguage: lang, goal, onboardingComplete: true }),
      setLanguage: (lang) => set({ knownLanguage: lang }),
      setGoal: (goal) => set({ goal }),
      completeOnboarding: () => set({ onboardingComplete: true }),
      reset: () =>
        set({ onboardingComplete: false, knownLanguage: null, goal: null }),
    }),
    { name: 'thunderlabs-user' }
  )
)
