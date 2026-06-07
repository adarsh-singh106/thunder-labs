import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserProfile, Language, Goal } from '../data/types'

interface UserStore extends UserProfile {
  groqApiKey: string | null
  setProfile: (lang: Language, goal: Goal) => void
  setApiKey: (key: string) => void
  reset: () => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      knownLanguage: 'other',
      goal: 'understand',
      onboardingComplete: false,
      groqApiKey: null,
      setProfile: (knownLanguage, goal) =>
        set({ knownLanguage, goal, onboardingComplete: true }),
      setApiKey: (key) => set({ groqApiKey: key }),
      reset: () =>
        set({
          knownLanguage: 'other',
          goal: 'understand',
          onboardingComplete: false,
          groqApiKey: null,
        }),
    }),
    { name: 'thunderlabs-user' }
  )
)
